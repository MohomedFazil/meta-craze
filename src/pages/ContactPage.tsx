import React, { useRef } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { useGSAP } from '../hooks/useGSAP';
import gsap from 'gsap';
export function ContactPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.from('.contact-hero-text', {
      y: 100,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: 'power4.out'
    });
    gsap.from('.contact-form', {
      x: 50,
      opacity: 0,
      duration: 1,
      delay: 0.5,
      ease: 'power3.out'
    });
  }, {
    scope: containerRef
  });
  return <div ref={containerRef} className="bg-brutal-black min-h-screen text-white pt-20">
      <Navbar />

      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[calc(100vh-5rem)]">
        {/* Left: Info */}
        <div className="p-4 md:p-16 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-gray-800">
          <h1 className="contact-hero-text font-display font-black text-[15vw] lg:text-[10vw] leading-[0.8] mb-12">
            LET'S
            <br />
            <span className="text-electric-orange">TALK</span>
          </h1>
          <div className="contact-hero-text space-y-8 font-mono text-xl">
            <div>
              <p className="text-gray-500 text-sm mb-2">EMAIL</p>
              <a href="mailto:hello@metacraze.com" className="hover:text-electric-orange transition-colors">
                hello@metacraze.com
              </a>
            </div>
            <div>
              <p className="text-gray-500 text-sm mb-2">PHONE</p>
              <p>+1 (555) 123-4567</p>
            </div>
            <div>
              <p className="text-gray-500 text-sm mb-2">ADDRESS</p>
              <p>
                123 Digital Ave, Tech City
                <br />
                New York, NY 10001
              </p>
            </div>
          </div>
        </div>

        {/* Right: Form */}
        <div className="p-4 md:p-16 flex items-center bg-white text-brutal-black">
          <form className="contact-form w-full max-w-lg mx-auto space-y-8">
            <div>
              <label className="block font-mono font-bold mb-2">NAME</label>
              <input type="text" className="w-full bg-transparent border-b-2 border-brutal-black py-4 focus:outline-none focus:border-electric-orange transition-colors font-mono text-xl" placeholder="John Doe" />
            </div>
            <div>
              <label className="block font-mono font-bold mb-2">EMAIL</label>
              <input type="email" className="w-full bg-transparent border-b-2 border-brutal-black py-4 focus:outline-none focus:border-electric-orange transition-colors font-mono text-xl" placeholder="john@company.com" />
            </div>
            <div>
              <label className="block font-mono font-bold mb-2">MESSAGE</label>
              <textarea rows={4} className="w-full bg-transparent border-b-2 border-brutal-black py-4 focus:outline-none focus:border-electric-orange transition-colors font-mono text-xl resize-none" placeholder="Tell us about your project..."></textarea>
            </div>
            <button className="w-full bg-brutal-black text-white font-display font-black text-2xl py-6 hover:bg-electric-orange hover:text-black transition-colors uppercase">
              Send Message
            </button>
          </form>
        </div>
      </div>

      <Footer />
    </div>;
}