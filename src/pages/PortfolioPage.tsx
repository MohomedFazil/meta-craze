import React, { useState, useRef } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { useGSAP } from '../hooks/useGSAP';
import gsap from 'gsap';
const PROJECTS = [{
  id: 1,
  title: 'NEON FUTURE',
  category: 'BRANDING',
  year: '2024',
  image: 'bg-purple-900'
}, {
  id: 2,
  title: 'CYBER DYNAMICS',
  category: 'STRATEGY',
  year: '2023',
  image: 'bg-blue-900'
}, {
  id: 3,
  title: 'URBAN PULSE',
  category: 'DIGITAL',
  year: '2024',
  image: 'bg-green-900'
}, {
  id: 4,
  title: 'VOID WALKER',
  category: 'BRANDING',
  year: '2023',
  image: 'bg-red-900'
}, {
  id: 5,
  title: 'TECH GIANT',
  category: 'GROWTH',
  year: '2024',
  image: 'bg-yellow-900'
}, {
  id: 6,
  title: 'DATA FLOW',
  category: 'DIGITAL',
  year: '2023',
  image: 'bg-indigo-900'
}];
const CATEGORIES = ['ALL', 'BRANDING', 'DIGITAL', 'STRATEGY', 'GROWTH'];
export function PortfolioPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState('ALL');
  const filteredProjects = filter === 'ALL' ? PROJECTS : PROJECTS.filter(p => p.category === filter);
  useGSAP(() => {
    gsap.from('.portfolio-hero-text', {
      y: 100,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: 'power4.out'
    });
  }, {
    scope: containerRef
  });
  // Re-animate when filter changes
  useGSAP(() => {
    gsap.fromTo('.project-card', {
      y: 50,
      opacity: 0
    }, {
      y: 0,
      opacity: 1,
      duration: 0.5,
      stagger: 0.1,
      ease: 'power2.out'
    });
  }, {
    scope: containerRef,
    dependencies: [filter]
  });
  return <div ref={containerRef} className="bg-brutal-black min-h-screen text-white pt-20">
      <Navbar />

      {/* Hero */}
      <section className="py-32 px-4 md:px-16 border-b border-gray-800">
        <div className="max-w-7xl mx-auto">
          <h1 className="portfolio-hero-text font-display font-black text-[15vw] leading-[0.8] mb-8">
            OUR
            <br />
            <span className="text-electric-orange">WORK</span>
          </h1>
        </div>
      </section>

      {/* Filter */}
      <section className="py-12 px-4 md:px-16 border-b border-gray-800 sticky top-20 bg-brutal-black z-30">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-4 md:gap-8">
          {CATEGORIES.map(cat => <button key={cat} onClick={() => setFilter(cat)} className={`font-mono font-bold text-sm md:text-lg uppercase transition-colors ${filter === cat ? 'text-electric-orange border-b-2 border-electric-orange' : 'text-gray-500 hover:text-white'}`}>
              {cat}
            </button>)}
        </div>
      </section>

      {/* Grid */}
      <section className="py-20 px-4 md:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {filteredProjects.map(project => <div key={project.id} className="project-card group cursor-pointer">
              <div className={`w-full aspect-[4/3] ${project.image} mb-6 overflow-hidden relative`}>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500"></div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <span className="font-display font-black text-4xl text-white uppercase tracking-widest">
                    View Case
                  </span>
                </div>
              </div>
              <div className="flex justify-between items-end border-b border-gray-800 pb-4 group-hover:border-electric-orange transition-colors">
                <div>
                  <h3 className="font-display font-black text-3xl md:text-4xl mb-2">
                    {project.title}
                  </h3>
                  <span className="font-mono text-electric-orange">
                    {project.category}
                  </span>
                </div>
                <span className="font-mono text-gray-500">{project.year}</span>
              </div>
            </div>)}
        </div>
      </section>

      <Footer />
    </div>;
}