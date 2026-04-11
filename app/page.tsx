'use client';

import { BlogPosts } from 'app/components/posts'
import { MobiusScene } from './components/mobiusScene'
import { ScrollContent } from './components/scrollContent'
import { useEffect, useRef, useState } from 'react';

export default function Page() {

  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const targetScrollProgressRef = useRef(0);
  const currentScrollProgressRef = useRef(0);
  const animationFrameRef = useRef<number>();

  useEffect(() => {
    let isRunning = false;

    // Smooth interpolation function
    const smoothUpdate = () => {
      const current = currentScrollProgressRef.current;
      const target = targetScrollProgressRef.current;
      const diff = target - current;
      
      // Use easing for smooth interpolation (adjust speed as needed)
      const easing = 0.15; // Lower = smoother but slower, Higher = faster but less smooth
      const newProgress = current + diff * easing;
      
      // Update ref and state
      currentScrollProgressRef.current = newProgress;
      
      // Only update if there's a meaningful change
      if (Math.abs(diff) > 0.001) {
        setScrollProgress(newProgress);
        animationFrameRef.current = requestAnimationFrame(smoothUpdate);
      } else {
        currentScrollProgressRef.current = target;
        setScrollProgress(target);
        isRunning = false;
      }
    };

    const handleScroll = () => {
      if (!containerRef.current) return;
      const scrollHeight = containerRef.current.scrollHeight - window.innerHeight;
      const progress = window.scrollY / scrollHeight;
      targetScrollProgressRef.current = Math.min(Math.max(progress, 0), 1);
      
      // Restart animation loop if it's not running
      if (!isRunning) {
        isRunning = true;
        smoothUpdate();
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Start the loop initially
    isRunning = true;
    smoothUpdate();
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);
  
  return (
    <div ref={containerRef}>
      {/* Fixed Three.js canvas */}
      <div className="fixed inset-0 z-0">
        <MobiusScene scrollProgress={scrollProgress} />
      </div>

      {/* Scroll content overlay */}
      <div className="relative z-10 pointer-events-none">
        <ScrollContent scrollProgress={scrollProgress} />
      </div>
    </div>
  )
}
