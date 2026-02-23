import React, { useRef } from 'react';
import { useGSAP } from '../hooks/useGSAP';
import gsap from 'gsap';
const CLIENTS = ['NIKE', 'APPLE', 'TESLA', 'GOOGLE', 'META', 'AMAZON', 'SPOTIFY', 'NIKE', 'APPLE', 'TESLA', 'GOOGLE', 'META', 'AMAZON', 'SPOTIFY' // Duplicated for loop
];
export function MarqueeSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    // Continuous infinite scroll
    gsap.to(trackRef.current, {
      xPercent: -50,
      ease: 'none',
      duration: 20,
      repeat: -1
    });
  }, {
    scope: containerRef
  });
  return <section ref={containerRef} className="py-20 bg-electric-orange overflow-hidden border-y-4 border-brutal-black">
      <div className="relative w-full overflow-hidden">
        <div ref={trackRef} className="flex whitespace-nowrap w-fit">
          {CLIENTS.map((client, index) => <div key={index} className="flex items-center mx-8">
              <span className="font-display font-black text-6xl md:text-8xl text-brutal-black">
                {client}
              </span>
              <span className="ml-16 text-4xl text-brutal-white">●</span>
            </div>)}
        </div>
      </div>
    </section>;
}