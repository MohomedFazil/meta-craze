import { useRef } from 'react';
import type React from 'react';
import { useGSAP, splitText } from '../hooks/useGSAP';
import gsap from 'gsap';
export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const title = 'META CRAZE';
  const chars = splitText(title);
  useGSAP(() => {
    // Animate background elements on load
    gsap.fromTo('.bg-grid-cell', {
      opacity: 0,
      scale: 0.8
    }, {
      opacity: 0.1,
      scale: 1,
      duration: 1.5,
      stagger: {
        amount: 1,
        grid: 'auto',
        from: 'center'
      },
      ease: 'power2.out'
    });

    gsap.fromTo('.corner-accent', {
      scale: 0,
      rotation: -45
    }, {
      scale: 1,
      rotation: 0,
      duration: 1,
      stagger: 0.1,
      ease: 'back.out(1.7)',
      delay: 0.5
    });

    gsap.fromTo('.accent-block', {
      opacity: 0,
      scaleX: 0
    }, {
      opacity: 1,
      scaleX: 1,
      duration: 1.2,
      stagger: 0.2,
      ease: 'power3.out',
      delay: 0.3
    });

    // Mesh animation - continuous grid cell movements
    const meshTl = gsap.timeline({ repeat: -1 });
    meshTl.to('.mesh-cell', {
      scale: () => 0.8 + Math.random() * 0.4,
      rotation: () => Math.random() * 360,
      opacity: () => 0.1 + Math.random() * 0.2,
      duration: 2 + Math.random() * 2,
      stagger: {
        amount: 3,
        grid: 'auto',
        from: 'random'
      },
      ease: 'power1.inOut'
    });
    meshTl.to('.mesh-cell', {
      scale: () => 0.8 + Math.random() * 0.4,
      rotation: () => Math.random() * 360,
      opacity: () => 0.1 + Math.random() * 0.2,
      duration: 2 + Math.random() * 2,
      stagger: {
        amount: 3,
        grid: 'auto',
        from: 'random'
      },
      ease: 'power1.inOut'
    });

    // Animated mesh lines
    const meshLinesTl = gsap.timeline({ repeat: -1 });
    meshLinesTl.to('.mesh-line-h', {
      x: () => (Math.random() - 0.5) * 100,
      opacity: () => 0.1 + Math.random() * 0.3,
      duration: 3 + Math.random() * 2,
      stagger: {
        amount: 2,
        from: 'random'
      },
      ease: 'sine.inOut'
    });
    meshLinesTl.to('.mesh-line-v', {
      y: () => (Math.random() - 0.5) * 100,
      opacity: () => 0.1 + Math.random() * 0.3,
      duration: 3 + Math.random() * 2,
      stagger: {
        amount: 2,
        from: 'random'
      },
      ease: 'sine.inOut'
    });

    // Mesh particles animation
    const particlesTl = gsap.timeline({ repeat: -1 });
    particlesTl.to('.mesh-particle', {
      x: () => (Math.random() - 0.5) * (typeof window !== 'undefined' ? window.innerWidth : 1920),
      y: () => (Math.random() - 0.5) * (typeof window !== 'undefined' ? window.innerHeight : 1080),
      scale: () => 0.5 + Math.random() * 1,
      opacity: () => 0.2 + Math.random() * 0.5,
      duration: 4 + Math.random() * 3,
      stagger: {
        amount: 1,
        from: 'random'
      },
      ease: 'power1.inOut'
    });

    // Wave distortion effect on mesh
    const waveTl = gsap.timeline({ repeat: -1 });
    waveTl.to('.mesh-wave', {
      x: '100%',
      duration: 5,
      ease: 'none'
    });
    waveTl.set('.mesh-wave', { x: '-100%' });

    // Scroll-triggered timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: '+=100%',
        scrub: 1,
        pin: true
      }
    });
    
    // Animate characters exploding outward and changing color
    tl.to('.hero-char', {
      scale: 1.5,
      rotation: i => i % 2 === 0 ? 15 : -15,
      color: '#FF6B00',
      x: i => (i - chars.length / 2) * 50,
      y: i => Math.abs(i - chars.length / 2) * 20,
      stagger: {
        amount: 0.5,
        from: 'center'
      },
      ease: 'power2.out'
    });

    // Animate background elements on scroll
    tl.to('.bg-grid-cell', {
      opacity: 0.3,
      scale: 1.2,
      duration: 0.5,
      stagger: {
        amount: 0.3,
        grid: 'auto'
      }
    }, '-=0.3');

    tl.to('.corner-accent', {
      scale: 1.2,
      rotation: 45,
      opacity: 0.5,
      duration: 0.4
    }, '-=0.2');

    tl.to('.accent-block', {
      opacity: 0.6,
      scaleX: 1.5,
      duration: 0.4
    }, '-=0.2');

    // Fade out slightly at the end
    tl.to('.hero-char', {
      opacity: 0,
      duration: 0.5
    }, '>-0.5');
  }, {
    scope: containerRef as React.RefObject<HTMLElement>
  });
  return <section ref={containerRef} className="h-screen w-full flex items-center justify-center overflow-hidden bg-brutal-black relative z-10">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-brutal-black via-gray-900 to-brutal-black opacity-100"></div>
      
      {/* Animated mesh grid pattern */}
      <div className="absolute inset-0 grid grid-cols-20 grid-rows-12 gap-px opacity-10 pointer-events-none">
        {Array.from({ length: 240 }).map((_, i) => (
          <div 
            key={`grid-${i}`} 
            className="bg-grid-cell mesh-cell bg-brutal-white/5 border border-brutal-white/10"
          />
        ))}
      </div>

      {/* Animated mesh lines - horizontal */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 15 }).map((_, i) => (
          <div
            key={`mesh-line-h-${i}`}
            className="mesh-line-h absolute w-full h-[1px] bg-electric-orange/20"
            style={{
              top: `${(i + 1) * (100 / 16)}%`,
              left: 0
            }}
          />
        ))}
      </div>

      {/* Animated mesh lines - vertical */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={`mesh-line-v-${i}`}
            className="mesh-line-v absolute h-full w-[1px] bg-electric-orange/20"
            style={{
              left: `${(i + 1) * (100 / 21)}%`,
              top: 0
            }}
          />
        ))}
      </div>

      {/* Mesh particles */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={`mesh-particle-${i}`}
            className="mesh-particle absolute w-2 h-2 bg-electric-orange/40 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`
            }}
          />
        ))}
      </div>

      {/* Mesh wave distortion */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="mesh-wave absolute w-full h-full"
          style={{
            background: 'linear-gradient(90deg, transparent 0%, rgba(255, 0, 0, 0.1) 50%, transparent 100%)',
            transform: 'skewX(-20deg)',
            width: '50%'
          }}
        />
      </div>

      {/* Diagonal lines pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(255, 255, 255, 0.1) 2px, rgba(255, 255, 255, 0.1) 4px)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      {/* Animated accent blocks */}
      <div className="accent-block absolute top-0 left-0 w-1/4 h-full bg-electric-orange/5 opacity-30 pointer-events-none origin-left"></div>
      <div className="accent-block absolute bottom-0 right-0 w-1/3 h-1/2 bg-electric-orange/5 opacity-20 pointer-events-none origin-right"></div>
      
      {/* Corner accent squares */}
      <div className="corner-accent absolute top-0 left-0 w-32 h-32 border-4 border-electric-orange opacity-30 pointer-events-none"></div>
      <div className="corner-accent absolute top-0 right-0 w-32 h-32 border-4 border-electric-orange opacity-30 pointer-events-none"></div>
      <div className="corner-accent absolute bottom-0 left-0 w-32 h-32 border-4 border-electric-orange opacity-30 pointer-events-none"></div>
      <div className="corner-accent absolute bottom-0 right-0 w-32 h-32 border-4 border-electric-orange opacity-30 pointer-events-none"></div>

      {/* Central cross pattern */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-full h-[1px] bg-electric-orange/20"></div>
        <div className="absolute w-[1px] h-full bg-electric-orange/20"></div>
      </div>

      {/* Animated scan lines effect */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
        backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255, 0, 0, 0.1) 2px, rgba(255, 0, 0, 0.1) 4px)',
        backgroundSize: '100% 4px'
      }}></div>

      <div ref={textRef} className="relative z-20 flex flex-wrap justify-center max-w-[90vw]">
        {chars.map((item) => <span key={item.id} className="hero-char inline-block font-display font-black text-[15vw] leading-[0.8] text-brutal-white will-change-transform select-none">
            {item.char}
          </span>)}
      </div>

      <div className="absolute bottom-10 left-10 font-mono text-sm text-electric-orange animate-pulse">
        SCROLL TO EXPLORE ↓
      </div>
    </section>;
}