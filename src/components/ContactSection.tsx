import React, { useRef } from 'react';
import { useGSAP } from '../hooks/useGSAP';
import gsap from 'gsap';
export function ContactSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 60%'
      }
    });
    tl.from('.contact-line', {
      yPercent: 100,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power4.out'
    }).from('.contact-btn', {
      scale: 0,
      duration: 0.5,
      ease: 'back.out(1.7)'
    }, '-=0.3');
  }, {
    scope: containerRef
  });
  return <section ref={containerRef} className="min-h-screen bg-electric-orange flex flex-col justify-between pt-32 pb-10 px-4 md:px-16 relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 grid grid-cols-[1fr_1px_1fr] grid-rows-[1fr_1px_1fr] opacity-10 pointer-events-none">
        <div className="border-r border-b border-brutal-black"></div>
        <div className="bg-brutal-black"></div>
        <div className="border-l border-b border-brutal-black"></div>
        <div className="bg-brutal-black h-full w-full"></div>
        <div className="bg-white h-full w-full"></div>
        <div className="bg-brutal-black h-full w-full"></div>
        <div className="border-r border-t border-brutal-black"></div>
        <div className="bg-brutal-black"></div>
        <div className="border-l border-t border-brutal-black"></div>
      </div>

      <div className="relative z-10">
        <div className="overflow-hidden">
          <h2 className="contact-line font-display font-black text-[12vw] leading-[0.8] text-brutal-black">
            LET'S BUILD
          </h2>
        </div>
        <div className="overflow-hidden">
          <h2 className="contact-line font-display font-black text-[12vw] leading-[0.8] text-brutal-white">
            SOMETHING
          </h2>
        </div>
        <div className="overflow-hidden">
          <h2 className="contact-line font-display font-black text-[12vw] leading-[0.8] text-brutal-black">
            LEGENDARY
          </h2>
        </div>
      </div>

      <div className="relative z-10 flex flex-col md:flex-row justify-between items-end mt-20 gap-10">
        <div className="max-w-md">
          <p className="font-mono text-xl md:text-2xl font-bold mb-8">
            Stop playing safe. Start dominating your niche with design that
            kills.
          </p>
          <a href="mailto:hello@metacraze.com" className="contact-btn inline-block bg-brutal-black text-white font-display font-bold text-2xl md:text-4xl px-8 py-4 hover:bg-white hover:text-black transition-colors duration-300 uppercase transform hover:-translate-y-2 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            Start Project
          </a>
        </div>

        <div className="flex flex-col items-end text-right">
          <div className="flex gap-6 mb-4 font-mono font-bold text-lg">
            <a href="#" className="hover:underline">
              INSTAGRAM
            </a>
            <a href="#" className="hover:underline">
              TWITTER
            </a>
            <a href="#" className="hover:underline">
              LINKEDIN
            </a>
          </div>
          <p className="font-mono text-sm opacity-60">
            © 2024 META CRAZE INC.
          </p>
        </div>
      </div>
    </section>;
}