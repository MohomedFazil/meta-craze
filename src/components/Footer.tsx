import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Linkedin, Github } from 'lucide-react';
export function Footer() {
  return <footer className="bg-brutal-black border-t border-gray-800 pt-20 pb-10 px-4 md:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="font-display font-black text-4xl text-white tracking-tighter mb-6 block">
              META CRAZE
            </Link>
            <p className="font-mono text-gray-400 max-w-md mb-8">
              We build digital experiences that break the internet. Brutal
              impact, zero compromise.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-white hover:text-electric-orange transition-colors">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-white hover:text-electric-orange transition-colors">
                <Twitter size={24} />
              </a>
              <a href="#" className="text-white hover:text-electric-orange transition-colors">
                <Linkedin size={24} />
              </a>
              <a href="#" className="text-white hover:text-electric-orange transition-colors">
                <Github size={24} />
              </a>
            </div>
          </div>

          {/* Links Column */}
          <div>
            <h3 className="font-mono font-bold text-electric-orange mb-6 tracking-widest">
              SITEMAP
            </h3>
            <ul className="space-y-4 font-mono text-gray-300">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="hover:text-white transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-mono font-bold text-electric-orange mb-6 tracking-widest">
              CONTACT
            </h3>
            <ul className="space-y-4 font-mono text-gray-300">
              <li>hello@metacraze.com</li>
              <li>+1 (555) 123-4567</li>
              <li>123 Digital Ave, Tech City</li>
              <li>New York, NY 10001</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center font-mono text-sm text-gray-500">
          <p>© 2024 META CRAZE INC. ALL RIGHTS RESERVED.</p>
          <div className="flex space-x-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">
              PRIVACY POLICY
            </a>
            <a href="#" className="hover:text-white transition-colors">
              TERMS OF SERVICE
            </a>
          </div>
        </div>
      </div>
    </footer>;
}