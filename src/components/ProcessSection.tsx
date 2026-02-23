import React, { useRef } from 'react';
import { useGSAP } from '../hooks/useGSAP';
import gsap from 'gsap';
const STEPS = [{
  id: '01',
  title: 'DISCOVERY',
  desc: 'We dig deep into your brand DNA to find the hidden gems.'
}, {
  id: '02',
  title: 'STRATEGY',
  desc: 'Mapping out the battlefield before firing a single shot.'
}, {
  id: '03',
  title: 'CREATION',
  desc: 'Forging content that stops the scroll dead in its tracks.'
}, {
  id: '04',
  title: 'LAUNCH',
  desc: 'Unleashing your brand upon the world with maximum impact.'
}];
export function ProcessSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const track = trackRef.current;
    const container = containerRef.current;
    if (!track || !container) return;
    // Horizontal scroll animation
    const scrollTween = gsap.to(track, {
      x: () => -(track.scrollWidth - window.innerWidth),
      ease: 'none',
      scrollTrigger: {
        trigger: container,
        start: 'top top',
        end: () => `+=${track.scrollWidth - window.innerWidth}`,
        scrub: 1,
        pin: true,
        anticipatePin: 1
      }
    });
    // Animate cards as they enter viewport
    const cards = gsap.utils.toArray<HTMLElement>('.process-card');
    cards.forEach((card, i) => {
      gsap.from(card.querySelector('.card-content'), {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          containerAnimation: scrollTween,
          start: 'left center',
          toggleActions: 'play none none reverse'
        }
      });
    });
  }, {
    scope: containerRef
  });
  return <section ref={containerRef} className="h-screen bg-electric-orange overflow-hidden relative">
      <div ref={trackRef} className="flex h-full w-fit">
        <div className="w-screen h-full flex items-center justify-center flex-shrink-0 px-10 border-r-2 border-brutal-black">
          <h2 className="font-display font-black text-[15vw] leading-none text-brutal-black">
            THE
            <br />
            PROCESS
          </h2>
          <div className="absolute bottom-10 right-10 font-mono text-xl animate-bounce">
            SCROLL →
          </div>
        </div>

        {STEPS.map(step => <div key={step.id} className="process-card w-screen md:w-[60vw] h-full flex flex-col justify-center p-10 md:p-20 border-r-2 border-brutal-black flex-shrink-0 relative group bg-brutal-black transition-colors duration-500">
            <div className="card-content">
              <span className="font-mono text-xl md:text-2xl mb-8 block border-b-4 w-fit pb-2 group-hover:text-white transition-colors">
                PHASE {step.id}
              </span>
              <h3 className="font-display font-black text-6xl md:text-8xl mb-6 group-hover:text-electric-orange transition-colors">
                {step.title}
              </h3>
              <p className="font-mono text-xl md:text-3xl max-w-2xl group-hover:text-gray-400 transition-colors">
                {step.desc}
              </p>
            </div>
            <div className="absolute bottom-10 right-10 opacity-10 font-display font-black text-[20rem] leading-none pointer-events-none group-hover:opacity-20 group-hover:text-white transition-all">
              {step.id}
            </div>
          </div>)}

        <div className="w-screen h-full flex items-center justify-center flex-shrink-0 bg-brutal-black text-electric-orange">
          <h2 className="font-display font-black text-[10vw] text-center leading-tight">
            RESULTS
            <br />
            GUARANTEED
          </h2>
        </div>
      </div>
    </section>;
}