import React, { useRef } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { useGSAP } from '../hooks/useGSAP';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
const SERVICES = [{
  title: 'STRATEGY',
  desc: "We don't guess. We map the battlefield. Market analysis, competitor takedowns, and roadmap creation.",
  items: ['Brand Positioning', 'Market Research', 'Content Strategy', 'Campaign Planning']
}, {
  title: 'BRANDING',
  desc: 'Visual identities that scream louder than the competition. Logos, systems, and guidelines.',
  items: ['Visual Identity', 'Logo Design', 'Brand Guidelines', 'Art Direction']
}, {
  title: 'DIGITAL',
  desc: 'Websites and apps that break the internet. High performance, high impact, zero lag.',
  items: ['Web Design', 'Development', 'UX/UI', 'Motion Graphics']
}, {
  title: 'GROWTH',
  desc: 'Scaling metrics to the moon. Paid media, SEO, and conversion rate optimization.',
  items: ['Social Media', 'Paid Ads', 'SEO', 'Analytics']
}];
export function ServicesPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.from('.service-hero-text', {
      y: 100,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: 'power4.out'
    });
    const cards = gsap.utils.toArray<HTMLElement>('.service-detail-card');
    cards.forEach((card, i) => {
      gsap.from(card, {
        y: 100,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: card,
          start: 'top 80%'
        }
      });
    });
  }, {
    scope: containerRef
  });
  return <div ref={containerRef} className="bg-brutal-black min-h-screen text-white pt-20">
      <Navbar />

      {/* Hero */}
      <section className="py-32 px-4 md:px-16 border-b border-gray-800 bg-electric-orange text-brutal-black">
        <div className="max-w-7xl mx-auto">
          <h1 className="service-hero-text font-display font-black text-[15vw] leading-[0.8] mb-8">
            <span className='text-white'>WHAT WE</span>
            <br />
            DO
          </h1>
          <p className="service-hero-text font-mono text-2xl md:text-3xl max-w-2xl font-bold">
            Full-service digital dominance. From napkin sketch to IPO.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-32 px-4 md:px-16">
        <div className="max-w-7xl mx-auto space-y-32">
          {SERVICES.map((service, i) => <div key={i} className="service-detail-card grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-gray-800 pt-12">
              <div>
                <span className="font-mono text-electric-orange text-xl mb-4 block">
                  0{i + 1}
                </span>
                <h2 className="font-display font-black text-6xl md:text-8xl mb-8">
                  {service.title}
                </h2>
                <p className="font-mono text-xl text-gray-400 max-w-md">
                  {service.desc}
                </p>
              </div>
              <div className="bg-gray-900 p-8 md:p-12">
                <h3 className="font-display font-bold text-2xl mb-8 text-white">
                  DELIVERABLES
                </h3>
                <ul className="space-y-4">
                  {service.items.map((item, j) => <li key={j} className="flex items-center text-gray-300 font-mono text-lg border-b border-gray-800 pb-4">
                      <ArrowRight size={20} className="text-electric-orange mr-4" />
                      {item}
                    </li>)}
                </ul>
                <button className="mt-12 w-full bg-white text-black font-mono font-bold py-4 hover:bg-electric-orange transition-colors uppercase">
                  Explore {service.title}
                </button>
              </div>
            </div>)}
        </div>
      </section>

      <Footer />
    </div>;
}