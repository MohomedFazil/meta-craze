import React, { useRef } from 'react';
import { useGSAP } from '../hooks/useGSAP';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
const STATS = [{
  id: 1,
  value: 500,
  suffix: '+',
  label: 'PROJECTS SHIPPED'
}, {
  id: 2,
  value: 50,
  suffix: '+',
  label: 'GLOBAL CLIENTS'
}, {
  id: 3,
  value: 10,
  suffix: '',
  label: 'YEARS DOMINANCE'
}, {
  id: 4,
  value: 99,
  suffix: '%',
  label: 'SATISFACTION'
}];
export function StatsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const statItems = gsap.utils.toArray<HTMLElement>('.stat-item');
    statItems.forEach(item => {
      const numberEl = item.querySelector('.stat-number');
      const targetValue = parseInt(item.dataset.value || '0');
      ScrollTrigger.create({
        trigger: item,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          gsap.fromTo(numberEl, {
            innerText: 0
          }, {
            innerText: targetValue,
            duration: 2,
            snap: {
              innerText: 1
            },
            ease: 'power2.out',
            onUpdate: function () {
              if (numberEl) {
                numberEl.innerHTML = Math.ceil(this.targets()[0].innerText) + (item.dataset.suffix || '');
              }
            }
          });
          gsap.fromTo(item.querySelector('.stat-label'), {
            y: 20,
            opacity: 0
          }, {
            y: 0,
            opacity: 1,
            duration: 0.5,
            delay: 0.5
          });
        }
      });
    });
  }, {
    scope: containerRef
  });
  return <section ref={containerRef} className="py-32 px-4 md:px-16 bg-brutal-white text-brutal-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {STATS.map(stat => <div key={stat.id} className="stat-item flex flex-col items-start border-t-4 border-brutal-black pt-8" data-value={stat.value} data-suffix={stat.suffix}>
              <span className="stat-number font-display font-black text-7xl md:text-8xl text-electric-orange">
                0
              </span>
              <span className="stat-label font-mono font-bold text-lg mt-4 tracking-widest">
                {stat.label}
              </span>
            </div>)}
        </div>
      </div>
    </section>;
}