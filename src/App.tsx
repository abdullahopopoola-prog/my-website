/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Work from './components/Work';
import About from './components/About';
import HowItWorks from './components/HowItWorks';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#070D1E] text-slate-100 flex flex-col selection:bg-[#D4AF37]/30 selection:text-white">
      {/* Top Navigation */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-1">
        {/* 1. Hero */}
        <Hero />

        {/* 2. Services */}
        <Services />

        {/* 3. Work */}
        <Work />

        {/* 4. About me */}
        <About />

        {/* 5. How it works */}
        <HowItWorks />

        {/* 6. Contact */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
