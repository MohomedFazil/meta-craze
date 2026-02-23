import React, { useRef } from 'react';
import { useGSAP } from '../hooks/useGSAP';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';
const PROJECTS = [{
  id: 1,
  client: 'NEON FUTURE',
  category: 'BRAND IDENTITY',
  year: '2024',
  color: 'bg-purple-600'
}, {
  id: 2,
  client: 'CYBER DYNAMICS',
  category: 'SOCIAL STRATEGY',
  year: '2023',
  color: 'bg-blue-600'
}, {
  id: 3,
  client: 'URBAN PULSE',
  category: 'CONTENT CREATION',
  year: '2024',
  color: 'bg-green-600'
}];
export function PortfolioSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const projects = gsap.utils.toArray<HTMLElement>('.project-row');
    projects.forEach(project => {
      const overlay = project.querySelector('.project-overlay');
      const text = project.querySelector('.project-text');
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: project,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        }
      });
      tl.from(project, {
        scaleY: 0,
        transformOrigin: 'bottom',
        duration: 0.8,
        ease: 'power4.out'
      }).from(text, {
        y: 50,
        opacity: 0,
        duration: 0.5
      }, '-=0.4');
    });
  }, {
    scope: containerRef
  });
  return <section ref={containerRef} className="py-32 bg-brutal-black text-brutal-white">
      <div className="px-4 md:px-16 mb-20 flex justify-between items-end">
        <h2 className="font-display font-black text-6xl md:text-8xl leading-none">
          SELECTED
          <br />
          <span className="text-electric-orange">WORKS</span>
        </h2>
        <div className="hidden md:block font-mono text-xl text-gray-400">
          (2023 — 2024)
        </div>
      </div>

      <div className="flex flex-col">
        {PROJECTS.map(project => <div key={project.id} className="project-row group relative border-t border-gray-800 hover:bg-gray-900 transition-colors duration-500 cursor-pointer overflow-hidden">
            <div className={`project-overlay absolute inset-0 ${project.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none`}></div>

            <div className="project-text relative z-10 py-16 px-4 md:px-16 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="flex-1">
                <h3 className="font-display font-black text-4xl md:text-6xl uppercase group-hover:translate-x-4 transition-transform duration-300">
                  {project.client}
                </h3>
              </div>

              <div className="flex items-center gap-8 md:gap-16 font-mono text-lg md:text-xl text-gray-400">
                <span className="group-hover:text-white transition-colors">
                  {project.category}
                </span>
                <span className="hidden md:block">{project.year}</span>
                <div className="bg-electric-orange text-black p-3 rounded-full opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                  <ArrowUpRight size={24} />
                </div>
              </div>
            </div>
          </div>)}
        <div className="border-t border-gray-800"></div>
      </div>

      <div className="mt-20 px-4 md:px-16 text-center">
        <button className="font-mono text-xl border-b-2 border-electric-orange pb-1 hover:text-electric-orange transition-colors">
          VIEW ALL CASE STUDIES
        </button>
      </div>
    </section>;
}