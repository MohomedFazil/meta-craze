import React, { useState, useRef } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { useGSAP } from '../hooks/useGSAP';
import gsap from 'gsap';
import { Check } from 'lucide-react';
const PROJECT_TYPES = [{
  id: 'branding',
  label: 'BRANDING',
  desc: 'Identity, Logo, Guidelines'
}, {
  id: 'digital',
  label: 'DIGITAL / WEB',
  desc: 'Websites, Apps, UX/UI'
}, {
  id: 'strategy',
  label: 'STRATEGY',
  desc: 'Market Research, Positioning'
}, {
  id: 'growth',
  label: 'GROWTH',
  desc: 'Marketing, SEO, Paid Ads'
}, {
  id: 'multiple',
  label: 'FULL PACKAGE',
  desc: 'All of the above'
}];
const BUDGETS = ['$10k - $25k', '$25k - $50k', '$50k - $100k', '$100k+'];
const TIMELINES = ['ASAP (1-2 months)', 'Standard (3-4 months)', 'Flexible (5+ months)'];
export function StartProjectPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    projectType: '',
    budget: '',
    timeline: '',
    details: '',
    name: '',
    email: '',
    company: '',
    source: ''
  });
  useGSAP(() => {
    // Hero Animation
    gsap.from('.start-hero-text', {
      y: 100,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: 'power4.out'
    });
    // Form Sections Animation
    const sections = gsap.utils.toArray<HTMLElement>('.form-section');
    sections.forEach(section => {
      gsap.from(section, {
        y: 50,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: section,
          start: 'top 85%'
        }
      });
    });
  }, {
    scope: containerRef
  });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle submission logic here
  };
  return <div ref={containerRef} className="bg-brutal-black min-h-screen text-white pt-20">
      <Navbar />

      {/* Hero */}
      <section className="py-20 px-4 md:px-16 border-b border-gray-800">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="start-hero-text font-display font-black text-[12vw] md:text-[8vw] leading-[0.8] mb-8">
            START YOUR
            <br />
            <span className="text-electric-orange">PROJECT</span>
          </h1>
          <p className="start-hero-text font-mono text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto">
            Ready to disrupt the market? Tell us what you need, and we'll build
            the roadmap to dominance.
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="py-20 px-4 md:px-16 bg-white text-brutal-black">
        <div className="max-w-4xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-20">
            {/* 1. Project Type */}
            <div className="form-section">
              <span className="font-mono text-electric-orange font-bold text-xl mb-4 block">
                01
              </span>
              <h2 className="font-display font-black text-4xl md:text-5xl mb-8">
                WHAT ARE WE BUILDING?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {PROJECT_TYPES.map(type => <div key={type.id} onClick={() => setFormData({
                ...formData,
                projectType: type.id
              })} className={`cursor-pointer border-2 p-6 transition-all duration-300 relative group ${formData.projectType === type.id ? 'border-electric-orange bg-electric-orange text-white' : 'border-gray-200 hover:border-black'}`}>
                    <h3 className="font-display font-bold text-xl mb-2">
                      {type.label}
                    </h3>
                    <p className={`font-mono text-sm ${formData.projectType === type.id ? 'text-black' : 'text-gray-500'}`}>
                      {type.desc}
                    </p>
                    {formData.projectType === type.id && <div className="absolute top-4 right-4 text-black">
                        <Check size={20} />
                      </div>}
                  </div>)}
              </div>
            </div>

            {/* 2. Budget & Timeline */}
            <div className="form-section grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <span className="font-mono text-electric-orange font-bold text-xl mb-4 block">
                  02
                </span>
                <h2 className="font-display font-black text-3xl md:text-4xl mb-8">
                  BUDGET RANGE
                </h2>
                <div className="space-y-4">
                  {BUDGETS.map(budget => <label key={budget} className="flex items-center space-x-4 cursor-pointer group">
                      <div className={`w-6 h-6 border-2 flex items-center justify-center transition-colors ${formData.budget === budget ? 'border-electric-orange bg-electric-orange' : 'border-gray-300 group-hover:border-black'}`}>
                        {formData.budget === budget && <Check size={14} className="text-white" />}
                      </div>
                      <input type="radio" name="budget" value={budget} checked={formData.budget === budget} onChange={e => setFormData({
                    ...formData,
                    budget: e.target.value
                  })} className="hidden" />
                      <span className="font-mono text-lg font-bold">
                        {budget}
                      </span>
                    </label>)}
                </div>
              </div>

              <div>
                <span className="font-mono text-electric-orange font-bold text-xl mb-4 block">
                  03
                </span>
                <h2 className="font-display font-black text-3xl md:text-4xl mb-8">
                  TIMELINE
                </h2>
                <div className="space-y-4">
                  {TIMELINES.map(timeline => <label key={timeline} className="flex items-center space-x-4 cursor-pointer group">
                      <div className={`w-6 h-6 border-2 flex items-center justify-center transition-colors ${formData.timeline === timeline ? 'border-electric-orange bg-electric-orange' : 'border-gray-300 group-hover:border-black'}`}>
                        {formData.timeline === timeline && <Check size={14} className="text-white" />}
                      </div>
                      <input type="radio" name="timeline" value={timeline} checked={formData.timeline === timeline} onChange={e => setFormData({
                    ...formData,
                    timeline: e.target.value
                  })} className="hidden" />
                      <span className="font-mono text-lg font-bold">
                        {timeline}
                      </span>
                    </label>)}
                </div>
              </div>
            </div>

            {/* 3. Project Details */}
            <div className="form-section">
              <span className="font-mono text-electric-orange font-bold text-xl mb-4 block">
                04
              </span>
              <h2 className="font-display font-black text-4xl md:text-5xl mb-8">
                THE DETAILS
              </h2>
              <textarea rows={6} className="w-full bg-gray-50 border-2 border-gray-200 p-6 font-mono text-lg focus:outline-none focus:border-electric-orange transition-colors resize-none" placeholder="Tell us about your goals, challenges, and vision..." value={formData.details} onChange={e => setFormData({
              ...formData,
              details: e.target.value
            })}></textarea>
            </div>

            {/* 4. Contact Info */}
            <div className="form-section">
              <span className="font-mono text-electric-orange font-bold text-xl mb-4 block">
                05
              </span>
              <h2 className="font-display font-black text-4xl md:text-5xl mb-8">
                YOUR INFO
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block font-mono font-bold text-sm text-gray-500 mb-2">
                    NAME
                  </label>
                  <input type="text" className="w-full border-b-2 border-gray-300 py-3 font-mono text-xl focus:outline-none focus:border-electric-orange transition-colors bg-transparent" placeholder="John Doe" value={formData.name} onChange={e => setFormData({
                  ...formData,
                  name: e.target.value
                })} />
                </div>
                <div>
                  <label className="block font-mono font-bold text-sm text-gray-500 mb-2">
                    EMAIL
                  </label>
                  <input type="email" className="w-full border-b-2 border-gray-300 py-3 font-mono text-xl focus:outline-none focus:border-electric-orange transition-colors bg-transparent" placeholder="john@company.com" value={formData.email} onChange={e => setFormData({
                  ...formData,
                  email: e.target.value
                })} />
                </div>
                <div>
                  <label className="block font-mono font-bold text-sm text-gray-500 mb-2">
                    COMPANY
                  </label>
                  <input type="text" className="w-full border-b-2 border-gray-300 py-3 font-mono text-xl focus:outline-none focus:border-electric-orange transition-colors bg-transparent" placeholder="Company Inc." value={formData.company} onChange={e => setFormData({
                  ...formData,
                  company: e.target.value
                })} />
                </div>
                <div>
                  <label className="block font-mono font-bold text-sm text-gray-500 mb-2">
                    HOW DID YOU HEAR ABOUT US?
                  </label>
                  <select className="w-full border-b-2 border-gray-300 py-3 font-mono text-xl focus:outline-none focus:border-electric-orange transition-colors bg-transparent" value={formData.source} onChange={e => setFormData({
                  ...formData,
                  source: e.target.value
                })}>
                    <option value="">Select an option</option>
                    <option value="google">Google Search</option>
                    <option value="social">Social Media</option>
                    <option value="referral">Referral</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Submit */}
            <div className="form-section pt-10">
              <button type="submit" className="w-full bg-brutal-black text-white font-display font-black text-3xl md:text-5xl py-8 hover:bg-electric-orange hover:text-black transition-all duration-300 uppercase transform hover:-translate-y-2 hover:shadow-[10px_10px_0px_0px_rgba(0,0,0,0.2)]">
                SUBMIT PROJECT
              </button>
              <p className="text-center font-mono text-gray-500 mt-6">
                We usually respond within 24 hours. Buckle up.
              </p>
            </div>
          </form>
        </div>
      </section>

      <Footer />
    </div>;
}