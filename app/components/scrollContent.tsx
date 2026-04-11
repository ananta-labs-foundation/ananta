'use client';

import { motion } from 'motion/react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { ParticleText } from './particleText';
import { useEffect, useMemo, useRef, useState } from 'react';

interface ScrollContentProps {
  scrollProgress: number;
}

const navItems = {
  '/research': {
    name: 'Research',
  },
  '/products': {
    name: 'Products',
  },
  '/team': {
    name: 'Team',
  },
  '/contact': {
    name: 'Contact',
  },
}

// Minimum range each section should have (as fraction of a full circulation)
const MIN_SECTION_RANGE = 0.20; // Each section gets at least 20% of a circulation

export function ScrollContent({ scrollProgress }: ScrollContentProps) {
  // Define content sections with their minimum ranges
  const sections = [
    {
      id: 'vision',
      title: 'Visions Of Personal Superintelligence For Each Human',
      description: 'We envision a world where each human has a personal superintelligence that is private, aligned and user owned, enabled by an infrastrcuture that is open source and decentralized.',
      minRange: MIN_SECTION_RANGE,
    },
    {
      id: 'mission',
      title: 'Mission To Equip Each Human With The Right Tools',
      description: 'We are building the tools that will enable each human to achieve their full potential.',
      minRange: MIN_SECTION_RANGE,
    },
    {
      id: 'product',
      title: 'Products Built For Human Augmentation, not Replacement',
      description: 'We believe that the next era of human progress will be built by humans using artificial intelligence, not by artificial intelligence replacing humans. We are building our products with an ethos of empowering humans to achieve their full potential.',
      minRange: MIN_SECTION_RANGE,
    },
    {
      id: 'research',
      title: 'Application Led Research For Humane Experiences',
      description: 'The world is full of problems to be solved. We are focusing ',
      minRange: MIN_SECTION_RANGE,
    },
    {
      id: 'team',
      title: 'For The Ones That Are Crazy Enough To Think They Can Change The World, We Need You.',
      description: 'All you need to change the trajectory of the world is a small group of highly motivated people with shared values working together towards a common goal. We are building a team of people, who knows that this is the most important work of their lives.',
      minRange: MIN_SECTION_RANGE,
    },
  ];

  // Calculate total range needed and distribute sections
  const { sectionsWithRanges, totalRange, numCirculations } = useMemo(() => {
    const totalMinRange = sections.reduce((sum, section) => sum + section.minRange, 0);
    const numCirculations = Math.ceil(totalMinRange); // Number of full circulations needed
    const totalRange = numCirculations; // Total range in circulation units
    
    // Calculate the actual range for each section (distributed evenly across circulations)
    const sectionsWithRanges = sections.map((section, index) => {
      const startRange = sections.slice(0, index).reduce((sum, s) => sum + s.minRange, 0);
      const endRange = startRange + section.minRange;
      
      // Normalize to [0, 1] range for scroll progress mapping
      const normalizedStart = startRange / totalRange;
      const normalizedEnd = endRange / totalRange;
      
      return {
        ...section,
        range: [normalizedStart, normalizedEnd],
        circulationStart: startRange, // Position in circulation units (0 to numCirculations)
        circulationEnd: endRange,
      };
    });
    
    return { sectionsWithRanges, totalRange, numCirculations };
  }, []);

  // Map scroll progress (0.25 to 0.9) to circulation position
  const WALK_START = 0.25;
  const WALK_END = 0.9;
  const WALK_RANGE = WALK_END - WALK_START;
  
  // Add a small delay after WALK_START to allow Möbius strip transition to complete
  const TEXT_DELAY = 0.02; // 2% of scroll progress delay (about 0.1-0.2 seconds at normal scroll speed)
  const TEXT_START = WALK_START + TEXT_DELAY;
  
  const getCurrentSection = () => {
    if (scrollProgress < TEXT_START || scrollProgress >= WALK_END) {
      return null;
    }
    
    // Normalize scroll progress to [0, 1] within walk range (accounting for delay)
    const normalizedProgress = (scrollProgress - TEXT_START) / (WALK_RANGE - TEXT_DELAY);
    
    return sectionsWithRanges.find(
      (section) => normalizedProgress >= section.range[0] && normalizedProgress <= section.range[1]
    );
  };

  const currentSection = getCurrentSection();
  
  // Track previous section to detect changes
  const previousSectionRef = useRef<string | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  
  useEffect(() => {
    const currentSectionId = currentSection?.id || null;
    if (currentSectionId !== previousSectionRef.current) {
      setIsTransitioning(true);
      // Reset transition state after a short delay
      const timer = setTimeout(() => {
        setIsTransitioning(false);
      }, 100);
      previousSectionRef.current = currentSectionId;
      return () => clearTimeout(timer);
    }
  }, [currentSection?.id]);
  
  // Calculate the circulation position for the Möbius strip animation
  const circulationPosition = useMemo(() => {
    if (scrollProgress < WALK_START || scrollProgress >= WALK_END) {
      return 0;
    }
    
    // Use WALK_START (not TEXT_START) for camera movement - camera should start moving immediately
    const normalizedProgress = (scrollProgress - WALK_START) / WALK_RANGE;
    return normalizedProgress * totalRange; // Position in circulation units (0 to numCirculations)
  }, [scrollProgress, totalRange]);

  // Broadcast circulation position to MobiusScene
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('mobius-circulation-update', {
        detail: { position: circulationPosition, totalRange }
      }));
    }
  }, [circulationPosition, totalRange]);

  return (
    <div className="relative">
      {/* Create scroll height - adjust based on number of circulations */}
      <div style={{ height: `${700 + (numCirculations - 1) * 200}vh` }}>
        
        {/* Hero section - visible at start */}
        <div 
          className="fixed inset-0 flex items-center justify-center pointer-events-none px-8"
          style={{
            opacity: scrollProgress < 0.08 ? 1 : Math.max(0, 1 - (scrollProgress - 0.08) / 0.07)
          }}
        >
          <div className="text-center ml-8" style={{ marginTop: '400px' }}>
            <h1
            className="mb-4 uppercase leading-none font-normal text-[min(9vw,32px)] tracking-[0.8em]"
            >
              Ananta
            </h1>
            <p className="text-xl text-gray-400 mb-8 uppercase">
              Product & Research Lab <span className='sm:hidden'><br/> building artificial intelligence for humans</span> <span className='hidden sm:inline'>building artificial intelligence for humans</span>
            </p>
            <div className="flex flex-col items-center gap-2">
              <span className="text-sm text-gray-500">Scroll to Begin</span>
              <ChevronDown className="w-6 h-6 text-gray-500 animate-bounce" />
            </div>
          </div>
        </div>

        {/* Text on the Möbius strip - appears via particle integration */}
        {/* Only show text after delay to allow Möbius strip transition to complete */}
        {scrollProgress >= TEXT_START && scrollProgress < WALK_END && currentSection && !isTransitioning && (
          <div className="fixed inset-0 flex items-center justify-center pointer-events-none">
            <ParticleText
              sectionKey={currentSection.id}
              title={currentSection.title}
              description={currentSection.description}
              isVisible={true}
            />
          </div>
        )}

        {/* Final section - return to hero */}
        <div 
          className="fixed inset-0 flex items-center justify-center"
          style={{
            opacity: scrollProgress >= 0.92 ? (scrollProgress - 0.92) / 0.08 : 0
          }}
        >
          <div className="text-center ml-8" style={{ marginTop: '400px' }}>
          <h1
            className="mb-4 uppercase leading-none font-normal text-[min(9vw,32px)] tracking-[0.8em]"
            >
              Ananta
            </h1>
            {/* <p className="text-xl text-gray-400 sm:mb-8 mb-2 uppercase">
              Product & Research Lab <span className='sm:hidden'><br/> for Human Centric AI</span> <span className='hidden sm:inline'>for Human Centric AI</span>
            </p> */}
            <div className="flex flex-col sm:flex-row space-x-0 justify-center items-center pointer-events-auto">
            {Object.entries(navItems).map(([path, { name }]) => {
              return (
                <Link
                  key={path}
                  href={path}
                  className="transition-all hover:cursor-pointer hover:text-neutral-800 dark:hover:text-neutral-200 flex align-middle relative py-1 px-2 m-1 uppercase text-sm flex items-center gap-2"
                >
                  <ArrowUpRight className="w-4 h-4 hover:cursor-pointer" />
                  {name}
                </Link>
                )
              })}
            </div>
          </div>
        </div>

        {/* Particle effects */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: -1 }}>
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-indigo-500 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        {/* Progress indicator */}
        {/* {scrollProgress > 0.08 && scrollProgress < WALK_END && (
          <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 pointer-events-none">
            <div className="flex items-center gap-2">
              {sectionsWithRanges.map((section, idx) => {
                const normalizedProgress = scrollProgress >= WALK_START && scrollProgress < WALK_END
                  ? (scrollProgress - WALK_START) / WALK_RANGE
                  : 0;
                const isActive = currentSection?.id === section.id;
                const isPassed = normalizedProgress > section.range[1];
                
                return (
                  <div
                    key={section.id}
                    className="w-2 h-2 rounded-full transition-all duration-300"
                    style={{
                      backgroundColor: isActive ? '#6366f1' : isPassed ? '#4338ca' : '#374151',
                      transform: isActive ? 'scale(1.5)' : 'scale(1)',
                    }}
                  />
                );
              })}
            </div>
          </div>
        )} */}
      </div>
    </div>
  );
}
