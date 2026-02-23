import React, { useRef } from 'react';
import { useGSAP } from '../hooks/useGSAP';
import gsap from 'gsap';
const SERVICES = [{
  id: 1,
  title: 'STRATEGY',
  desc: 'Defining the path to digital dominance.'
}, {
  id: 2,
  title: 'BRANDING',
  desc: 'Visual identities that scream louder.'
}, {
  id: 3,
  title: 'DIGITAL',
  desc: 'Web experiences that break the internet.'
}, {
  id: 4,
  title: 'GROWTH',
  desc: 'Scaling metrics to the moon.'
}];
export function ServicesSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const services = gsap.utils.toArray<HTMLElement>('.service-item');
    services.forEach(service => {
      const title = service.querySelector('.service-title');
      const desc = service.querySelector('.service-desc');
      const line = service.querySelector('.service-line');
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: service,
          start: 'top 80%',
          end: 'top 30%',
          scrub: 1
        }
      });
      tl.fromTo(title, {
        scale: 0.8,
        rotation: -5,
        opacity: 0.5,
        color: '#FFFFFF'
      }, {
        scale: 1.2,
        rotation: 0,
        opacity: 1,
        color: '#FF6B00',
        duration: 1
      }).fromTo(line, {
        scaleX: 0
      }, {
        scaleX: 1,
        duration: 0.5
      }, '<').fromTo(desc, {
        x: -50,
        opacity: 0
      }, {
        x: 0,
        opacity: 1,
        duration: 0.5
      }, '-=0.5');
    });
  }, {
    scope: containerRef
  });
  return <section ref={containerRef} className="min-h-screen py-32 px-4 md:px-16 bg-brutal-black relative">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-mono text-electric-orange mb-20 text-xl tracking-widest border-b border-electric-orange inline-block pb-2">
          // OUR EXPERTISE
        </h2>

        <div className="flex flex-col space-y-24">
          {SERVICES.map(service => <div key={service.id} className="service-item group relative">
              <div className="service-line h-1 w-full bg-brutal-white mb-4 origin-left"></div>
              <h3 className="service-title font-display font-black text-6xl md:text-9xl uppercase tracking-tighter transition-colors">
                {service.title}
              </h3>
              <p className="service-desc font-mono text-lg md:text-2xl text-brutal-white mt-4 max-w-xl ml-auto border-l-4 border-electric-orange pl-6">
                {service.desc}
              </p>
            </div>)}
        </div>
      </div>
    </section>;
}