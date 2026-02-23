import React, { useRef } from 'react';
import { useGSAP } from '../hooks/useGSAP';
import gsap from 'gsap';
const REVIEWS = ["Meta Craze didn't just market us, they reinvented our entire digital existence.", 'The ROI was immediate. The aesthetic was undeniable. Pure genius at work.', 'Finally an agency that understands culture, speed, and brutal impact.'];
export function TestimonialSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const sections = gsap.utils.toArray<HTMLElement>('.quote-section');
    sections.forEach((section, i) => {
      gsap.fromTo(section.querySelector('.quote-text'), {
        x: i % 2 === 0 ? -100 : 100,
        opacity: 0
      }, {
        x: 0,
        opacity: 1,
        duration: 1,
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          end: 'bottom 70%',
          scrub: 1
        }
      });
    });
  }, {
    scope: containerRef
  });
  return <section ref={containerRef} className="py-32 bg-brutal-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-16">
        <h2 className="font-mono text-brutal-black mb-20 text-xl tracking-widest border-b border-brutal-black inline-block pb-2">
          // CLIENT VERDICTS
        </h2>

        <div className="space-y-32">
          {REVIEWS.map((review, i) => <div key={i} className="quote-section relative">
              <span className="absolute -top-10 -left-4 md:-left-10 font-display font-black text-8xl text-gray-200 select-none">
                "
              </span>
              <p className="quote-text font-display font-bold text-3xl md:text-6xl leading-tight text-brutal-black relative z-10">
                {review}
              </p>
              <div className="mt-8 flex items-center gap-4">
                <div className="h-1 w-12 bg-electric-orange"></div>
                <span className="font-mono font-bold text-gray-500">
                  CEO, TECH GIANT {i + 1}
                </span>
              </div>
            </div>)}
        </div>
      </div>
    </section>;
}