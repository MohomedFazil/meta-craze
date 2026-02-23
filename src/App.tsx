import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MetaCrazePage } from './pages/MetaCrazePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ContactPage } from './pages/ContactPage';
import { StartProjectPage } from './pages/StartProjectPage';
export function App() {
  return <BrowserRouter>
      <Routes>
        <Route path="/" element={<MetaCrazePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/start-project" element={<StartProjectPage />} />
      </Routes>
    </BrowserRouter>;
}