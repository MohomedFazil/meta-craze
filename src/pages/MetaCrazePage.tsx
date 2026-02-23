import React from 'react';
import { useGSAPConfig } from '../hooks/useGSAP';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { HeroSection } from '../components/HeroSection';
import { ServicesSection } from '../components/ServicesSection';
import { MarqueeSection } from '../components/MarqueeSection';
import { StatsSection } from '../components/StatsSection';
import { ProcessSection } from '../components/ProcessSection';
import { PortfolioSection } from '../components/PortfolioSection';
import { TestimonialSection } from '../components/TestimonialSection';
import { ContactSection } from '../components/ContactSection';
export function MetaCrazePage() {
  // Initialize GSAP config
  useGSAPConfig();
  return <div className="bg-brutal-black min-h-screen w-full overflow-x-hidden selection:bg-electric-orange selection:text-brutal-black">
      <Navbar />
      <main>
        <HeroSection />
        <MarqueeSection />
        <ServicesSection />
        <ProcessSection />
        <PortfolioSection />
        <StatsSection />
        <TestimonialSection />
        <ContactSection />
      </main>
      <Footer />
    </div>;
}