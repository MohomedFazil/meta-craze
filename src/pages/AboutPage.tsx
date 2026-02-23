import React, { useRef } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { useGSAP } from '../hooks/useGSAP';
import gsap from 'gsap';
const TEAM = [{
  name: 'ALEX RIVERA',
  role: 'FOUNDER & CEO',
  image: 'bg-gray-800'
}, {
  name: 'SARAH CHEN',
  role: 'CREATIVE DIRECTOR',
  image: 'bg-gray-700'
}, {
  name: 'MARCUS COLE',
  role: 'TECH LEAD',
  image: 'bg-gray-600'
}, {
  name: 'JESSICA WU',
  role: 'STRATEGY HEAD',
  image: 'bg-gray-500'
}];
const VALUES = [{
  title: 'BRUTAL HONESTY',
  desc: "We don't sugarcoat. We solve."
}, {
  title: 'SPEED KILLS',
  desc: 'Fast execution, faster results.'
}, {
  title: 'DESIGN FIRST',
  desc: "Ugly doesn't sell. Beauty converts."
}, {
  title: 'DATA DRIVEN',
  desc: 'Opinions are cheap. Data is gold.'
}];
export function AboutPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    // Hero Animation
    gsap.from('.about-hero-text', {
      y: 100,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: 'power4.out'
    });
    // Team Animation
    gsap.from('.team-card', {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      scrollTrigger: {
        trigger: '.team-section',
        start: 'top 70%'
      }
    });
    // Values Animation
    gsap.from('.value-item', {
      x: -50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      scrollTrigger: {
        trigger: '.values-section',
        start: 'top 70%'
      }
    });
  }, {
    scope: containerRef
  });
  return <div ref={containerRef} className="bg-brutal-black min-h-screen text-white pt-20">
      <Navbar />

      {/* Hero Section */}
      <section className="py-32 px-4 md:px-16 border-b border-gray-800">
        <div className="max-w-7xl mx-auto">
          <h1 className="about-hero-text font-display font-black text-[15vw] leading-[0.8] text-white mb-8">
            WHO WE
            <br />
            <span className="text-electric-orange">ARE</span>
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16">
            <p className="about-hero-text font-mono text-xl md:text-2xl text-gray-300 max-w-xl">
              Meta Craze is not just an agency. We are a digital strike force.
              We exist to disrupt boring markets and build brands that refuse to
              be ignored.
            </p>
            <div className="about-hero-text font-mono text-lg text-gray-500">
              <p className="mb-6">
                Founded in 2020, we saw a digital landscape filled with noise
                and mediocrity. We decided to be the signal.
              </p>
              <p>
                Our mission is simple: Create work that matters. Work that
                converts. Work that people actually want to see.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section py-32 px-4 md:px-16 bg-white text-brutal-black">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display font-black text-6xl md:text-8xl mb-20">
            OUR DNA
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
            {VALUES.map((value, i) => <div key={i} className="value-item border-t-4 border-brutal-black pt-6">
                <h3 className="font-display font-black text-4xl mb-4">
                  {value.title}
                </h3>
                <p className="font-mono text-xl text-gray-600">{value.desc}</p>
              </div>)}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section py-32 px-4 md:px-16 border-b border-gray-800">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display font-black text-6xl md:text-8xl mb-20 text-white">
            THE SQUAD
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEAM.map((member, i) => <div key={i} className="team-card group">
                <div className={`w-full aspect-[3/4] ${member.image} mb-6 grayscale group-hover:grayscale-0 transition-all duration-500`}></div>
                <h3 className="font-display font-bold text-2xl text-white group-hover:text-electric-orange transition-colors">
                  {member.name}
                </h3>
                <p className="font-mono text-gray-500">{member.role}</p>
              </div>)}
          </div>
        </div>
      </section>

      <Footer />
    </div>;
}