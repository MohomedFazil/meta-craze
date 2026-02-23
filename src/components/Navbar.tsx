import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useGSAP } from '../hooks/useGSAP';
import gsap from 'gsap';
const NAV_LINKS = [{
  name: 'HOME',
  path: '/'
}, {
  name: 'ABOUT',
  path: '/about'
}, {
  name: 'SERVICES',
  path: '/services'
}, {
  name: 'PORTFOLIO',
  path: '/portfolio'
}, {
  name: 'CONTACT',
  path: '/contact'
}];
export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  useGSAP(() => {
    // Animate nav items on load
    gsap.from('.nav-item', {
      y: -20,
      opacity: 0,
      stagger: 0.1,
      duration: 0.8,
      ease: 'power3.out'
    });
  }, []);
  const toggleMenu = () => setIsOpen(!isOpen);
  return <nav className="fixed top-0 left-0 w-full z-50 bg-brutal-black border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="font-display font-black text-2xl md:text-3xl text-white tracking-tighter hover:text-electric-orange transition-colors">
          <img src='/logo.jpg' className='w-40'/>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {NAV_LINKS.map(link => <Link key={link.name} to={link.path} className={`nav-item font-mono font-bold text-sm tracking-widest hover:text-electric-orange transition-colors ${location.pathname === link.path ? 'text-electric-orange' : 'text-white'}`}>
              {link.name}
            </Link>)}
          <Link to="/start-project" className="nav-item bg-electric-orange text-black font-mono font-bold px-6 py-2 hover:bg-white transition-colors uppercase text-sm">
            Start Project
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-white hover:text-electric-orange transition-colors" onClick={toggleMenu}>
          {isOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && <div className="md:hidden fixed inset-0 top-20 bg-brutal-black z-40 flex flex-col p-8 border-t border-gray-800 h-[calc(100vh-5rem)]">
          <div className="flex flex-col space-y-8 mt-8">
            {NAV_LINKS.map(link => <Link key={link.name} to={link.path} className={`font-display font-black text-4xl hover:text-electric-orange transition-colors ${location.pathname === link.path ? 'text-electric-orange' : 'text-white'}`} onClick={() => setIsOpen(false)}>
                {link.name}
              </Link>)}
            <Link to="/start-project" className="bg-electric-orange text-black font-mono font-bold px-6 py-4 text-center hover:bg-white transition-colors uppercase text-xl mt-8" onClick={() => setIsOpen(false)}>
              Start Project
            </Link>
          </div>
        </div>}
    </nav>;
}