'use client';

import { useEffect, useRef, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  startX: number;
  startY: number;
  opacity: number;
  size: number;
}

interface ParticleTextProps {
  title: string;
  description: string;
  isVisible: boolean;
  sectionKey: string;
}

export function ParticleText({ title, description, isVisible, sectionKey }: ParticleTextProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationFrameRef = useRef<number | undefined>(undefined);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showText, setShowText] = useState(false);
  const previousKeyRef = useRef<string>('');
  const previousTitleRef = useRef<string>('');
  const previousDescriptionRef = useRef<string>('');
  const displayedTitleRef = useRef<string>('');
  const displayedDescriptionRef = useRef<string>('');
  const isDisintegratingRef = useRef(false);
  const animationStartTimeRef = useRef<number>(0);
  const transitionTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isCancelledRef = useRef(false);

  // Initialize particles from text
  const initializeParticles = (targetTitle: string, targetDescription: string, isDisintegrating: boolean) => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size - use device pixel ratio for crisp rendering
    const rect = container.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;
    
    // Reset transform and scale for high DPI
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);

    // Create offscreen canvas to get text pixels
    const offscreenCanvas = document.createElement('canvas');
    const offscreenCtx = offscreenCanvas.getContext('2d', { willReadFrequently: true });
    if (!offscreenCtx) return;

    offscreenCanvas.width = rect.width;
    offscreenCanvas.height = rect.height;

    // Match the text styling from scrollContent
    offscreenCtx.fillStyle = 'white';
    offscreenCtx.textAlign = 'center';
    offscreenCtx.textBaseline = 'middle';

    // Draw title - text-5xl is 3rem (48px)
    offscreenCtx.font = 'bold 3rem system-ui, -apple-system, sans-serif';
    const titleY = offscreenCanvas.height / 2 - 50;
    offscreenCtx.fillText(targetTitle, offscreenCanvas.width / 2, titleY);

    // Draw description - text-xl is 1.25rem (20px)
    offscreenCtx.font = 'bold 1.25rem system-ui, -apple-system, sans-serif';
    const descY = offscreenCanvas.height / 2 + 30;
    const maxWidth = offscreenCanvas.width * 0.8;
    const words = targetDescription.split(' ');
    let line = '';
    let y = descY;
    
    words.forEach((word) => {
      const testLine = line + word + ' ';
      const metrics = offscreenCtx.measureText(testLine);
      if (metrics.width > maxWidth && line !== '') {
        offscreenCtx.fillText(line, offscreenCanvas.width / 2, y);
        line = word + ' ';
        y += 25;
      } else {
        line = testLine;
      }
    });
    if (line) {
      offscreenCtx.fillText(line, offscreenCanvas.width / 2, y);
    }

    // Get image data
    const imageData = offscreenCtx.getImageData(0, 0, offscreenCanvas.width, offscreenCanvas.height);
    const data = imageData.data;

    // Create particles from text pixels
    const particles: Particle[] = [];
    const particleDensity = 2; // Sample every Nth pixel (lower = more particles)
    const particleSize = 1.5;

    for (let y = 0; y < offscreenCanvas.height; y += particleDensity) {
      for (let x = 0; x < offscreenCanvas.width; x += particleDensity) {
        const index = (y * offscreenCanvas.width + x) * 4;
        const alpha = data[index + 3];

        if (alpha > 100) {
          const targetX = x;
          const targetY = y;

          // Random starting position (from background) - spread wider
          const angle = Math.random() * Math.PI * 2;
          const distance = 300 + Math.random() * 500;
          const startX = rect.width / 2 + Math.cos(angle) * distance;
          const startY = rect.height / 2 + Math.sin(angle) * distance;

          particles.push({
            x: isDisintegrating ? targetX : startX,
            y: isDisintegrating ? targetY : startY,
            targetX: isDisintegrating ? startX : targetX,
            targetY: isDisintegrating ? startY : targetY,
            startX: isDisintegrating ? targetX : startX,
            startY: isDisintegrating ? targetY : startY,
            opacity: isDisintegrating ? 1 : 0,
            size: particleSize + Math.random() * 0.5,
          });
        }
      }
    }

    particlesRef.current = particles;
    setIsAnimating(true);
    animationStartTimeRef.current = Date.now();
  };

  // Animation loop
  useEffect(() => {
    if (!isAnimating || particlesRef.current.length === 0) return;

    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set up context scaling for high DPI
    const rect = container.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);

    // Adaptive duration based on whether we're transitioning quickly
    // Shorter duration for faster, more responsive feel
    const duration = 600; // 0.6 seconds - faster transitions for better responsiveness

    const animate = () => {
      // Check if animation was cancelled
      if (isCancelledRef.current) {
        setIsAnimating(false);
        return;
      }

      const elapsed = Date.now() - animationStartTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);

      // Clear canvas
      ctx.clearRect(0, 0, rect.width, rect.height);

      const particles = particlesRef.current;
      let allComplete = true;

      particles.forEach((particle) => {
        // Ease function for smooth animation
        const easeProgress = isDisintegratingRef.current
          ? 1 - Math.pow(1 - progress, 3) // Ease out for disintegration
          : Math.pow(progress, 2.5); // Ease in for integration

        // Update position
        particle.x = particle.startX + (particle.targetX - particle.startX) * easeProgress;
        particle.y = particle.startY + (particle.targetY - particle.startY) * easeProgress;

        // Update opacity
        if (isDisintegratingRef.current) {
          particle.opacity = 1 - easeProgress;
        } else {
          particle.opacity = easeProgress;
        }

        // Draw particle with glow effect
        if (particle.opacity > 0.01) {
          ctx.save();
          ctx.globalAlpha = particle.opacity;
          ctx.fillStyle = 'rgba(255, 255, 255, 1)';
          ctx.shadowBlur = 4;
          ctx.shadowColor = 'rgba(255, 255, 255, 0.9)';
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        if (progress < 1) {
          allComplete = false;
        }
      });

      if (progress < 1 && !isCancelledRef.current) {
        animationFrameRef.current = requestAnimationFrame(animate);
      } else {
        setIsAnimating(false);
        if (isCancelledRef.current) {
          // Animation was cancelled - clear everything
          particlesRef.current = [];
          setShowText(false);
          isCancelledRef.current = false;
        } else if (isDisintegratingRef.current) {
          // Disintegration complete - clear particles and hide text
          particlesRef.current = [];
          setShowText(false);
        } else {
          // Integration complete - show regular text and hide canvas
          setShowText(true);
          // Store the text that's now being displayed
          displayedTitleRef.current = title;
          displayedDescriptionRef.current = description;
          // Update previous refs to ensure they're current for next disintegration
          previousTitleRef.current = title;
          previousDescriptionRef.current = description;
        }
      }
    };

    animate();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isAnimating]);

  // Handle section changes
  useEffect(() => {
    // Cancel any pending timeouts
    if (transitionTimeoutRef.current) {
      clearTimeout(transitionTimeoutRef.current);
      transitionTimeoutRef.current = null;
    }

    // Cancel current animation if section changes rapidly
    if (sectionKey !== previousKeyRef.current && isAnimating) {
      isCancelledRef.current = true;
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    }

    if (sectionKey !== previousKeyRef.current) {
      // Capture the new section key to check against in timeouts
      const newSectionKey = sectionKey;
      
      // Section changed - need to disintegrate old text first
      if (previousKeyRef.current && (showText || particlesRef.current.length > 0)) {
        // Store whether we were showing regular text BEFORE we change it
        const wasShowingText = showText;
        
        // When showing regular text, use the displayed text refs which contain
        // the text that's actually being shown on screen
        const textToDisintegrate = wasShowingText
          ? { 
              title: displayedTitleRef.current || previousTitleRef.current, 
              description: displayedDescriptionRef.current || previousDescriptionRef.current 
            }
          : { 
              title: previousTitleRef.current || title, 
              description: previousDescriptionRef.current || description 
            };
        
        // Hide regular text immediately
        setShowText(false);
        isCancelledRef.current = false;
        
        // If we have particles already, just start disintegrating them
        if (particlesRef.current.length > 0 && !wasShowingText) {
          isDisintegratingRef.current = true;
          setIsAnimating(true);
          animationStartTimeRef.current = Date.now();
        } else if (wasShowingText) {
          // If we were showing regular text, create particles from the text that was showing
          // Use displayed refs which contain the text actually on screen
          isDisintegratingRef.current = true;
          setIsAnimating(false);
          
          // Ensure we have valid text to disintegrate
          const disintegrateTitle = displayedTitleRef.current || previousTitleRef.current;
          const disintegrateDesc = displayedDescriptionRef.current || previousDescriptionRef.current;
          
          if (disintegrateTitle && disintegrateDesc) {
            // Small delay to ensure canvas is visible and state has updated
            setTimeout(() => {
              // Check if section changed again (compare with captured value)
              if (sectionKey !== newSectionKey) return; // Section changed again, skip
              initializeParticles(disintegrateTitle, disintegrateDesc, true);
            }, 5);
          } else {
            // Fallback: if refs aren't set, skip disintegration and go straight to integration
            isDisintegratingRef.current = false;
            if (isVisible) {
              initializeParticles(title, description, false);
            }
            previousKeyRef.current = sectionKey;
            previousTitleRef.current = title;
            previousDescriptionRef.current = description;
            return;
          }
        }
        
        // Wait for disintegration, then integrate new text (shorter timeout for faster transitions)
        transitionTimeoutRef.current = setTimeout(() => {
          // Check if section changed again (compare with captured value)
          if (sectionKey !== newSectionKey) return; // Section changed again, skip
          isDisintegratingRef.current = false;
          isCancelledRef.current = false;
          if (isVisible) {
            // Small delay to ensure clean transition
            setTimeout(() => {
              // Check if section changed again (compare with captured value)
              if (sectionKey !== newSectionKey) return; // Section changed again, skip
              initializeParticles(title, description, false);
            }, 30);
          }
          previousKeyRef.current = sectionKey;
          previousTitleRef.current = title;
          previousDescriptionRef.current = description;
          displayedTitleRef.current = title;
          displayedDescriptionRef.current = description;
        }, 600); // Reduced from 800ms to 600ms for faster transitions
      } else {
        // No previous content - just initialize new text
        if (isVisible) {
          isDisintegratingRef.current = false;
          isCancelledRef.current = false;
          setShowText(false);
          initializeParticles(title, description, false);
          previousKeyRef.current = sectionKey;
          previousTitleRef.current = title;
          previousDescriptionRef.current = description;
          displayedTitleRef.current = title;
          displayedDescriptionRef.current = description;
        }
      }
    } else if (isVisible && !isAnimating && particlesRef.current.length === 0 && !showText) {
      // First time showing this section
      isDisintegratingRef.current = false;
      isCancelledRef.current = false;
      setShowText(false);
      initializeParticles(title, description, false);
      previousKeyRef.current = sectionKey;
      previousTitleRef.current = title;
      previousDescriptionRef.current = description;
      displayedTitleRef.current = title;
      displayedDescriptionRef.current = description;
    } else if (!isVisible && (showText || particlesRef.current.length > 0)) {
      // Becoming invisible - disintegrate
      setShowText(false);
      isCancelledRef.current = false;
      
      // Determine which text to disintegrate
      const textToDisintegrate = showText
        ? { title: previousTitleRef.current || title, description: previousDescriptionRef.current || description }
        : { title: previousTitleRef.current || title, description: previousDescriptionRef.current || description };
      
      if (particlesRef.current.length > 0) {
        isDisintegratingRef.current = true;
        setIsAnimating(true);
        animationStartTimeRef.current = Date.now();
      } else {
        // If showing regular text, create particles from current text first then disintegrate
        isDisintegratingRef.current = true;
        setIsAnimating(false);
        setTimeout(() => {
          if (textToDisintegrate.title && textToDisintegrate.description) {
            initializeParticles(textToDisintegrate.title, textToDisintegrate.description, true);
          }
        }, 5);
      }
    }

    return () => {
      if (transitionTimeoutRef.current) {
        clearTimeout(transitionTimeoutRef.current);
      }
    };
  }, [sectionKey, title, description, isVisible, isAnimating, showText]);

  // Handle resize
  useEffect(() => {
    const handleResize = () => {
      if (isVisible && previousKeyRef.current === sectionKey) {
        // Reinitialize particles on resize
        initializeParticles(title, description, false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isVisible, sectionKey, title, description]);

  return (
    <div 
      ref={containerRef} 
      className="relative w-full max-w-2xl px-8 border-2 border-green-500 md:min-h-[500px]"
      style={{
        perspective: '1000px',
        transformStyle: 'preserve-3d',
      }}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0"
        style={{ 
          imageRendering: 'crisp-edges',
          pointerEvents: 'none',
          opacity: (showText && !isAnimating) ? 0 : 1,
          transition: showText && !isAnimating ? 'opacity 0.2s' : 'none'
        }}
      />
      {/* Invisible copy defines box size; not a second flex item so visible text stays centered */}
      <div className="invisible select-none pointer-events-none" aria-hidden>
        <h2 className="text-3xl md:text-5xl mb-6 font-bold" style={{ WebkitTextStroke: '0.5px rgba(0,0,0,0.5)' }}>
          {title}
        </h2>
        <p style={{ WebkitTextStroke: '0.5px rgba(0,0,0,0.5)' }} className="text-base md:text-xl max-w-2xl text-center text-gray-500 font-bold mx-auto">
          {description}
        </p>
      </div>
      {/* Regular text - shown when particles have integrated; centered in the green box */}
      <div
        className="absolute inset-0 flex items-center justify-center text-center"
        style={{
          opacity: showText ? 1 : 0,
          transition: 'opacity 0.2s',
          pointerEvents: 'none',
        }}
      >
        <div className="border-2 border-blue-500 w-full max-w-2xl mx-auto px-2">
          <h2 className="text-3xl md:text-5xl mb-6 font-bold" style={{ WebkitTextStroke: '0.5px rgba(0,0,0,0.5)' }}>
            {title}
          </h2>
          <p style={{ WebkitTextStroke: '0.5px rgba(0,0,0,0.5)' }} className="text-base md:text-xl max-w-2xl text-center text-gray-500 font-bold mx-auto">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}
