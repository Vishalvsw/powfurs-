/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Vision } from './components/Vision';
import { Products } from './components/Products';
import { PawfurrsCombo } from './components/PawfurrsCombo';
import { WhyPawfurrs } from './components/WhyPawfurrs';
import { AboutUs } from './components/AboutUs';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FFF9F2] text-[#292B28] flex flex-col font-['Manrope',sans-serif]">
      {/* Sticky Navigation Header */}
      <Navbar />

      {/* Main Single Page Content */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. Our Vision Section */}
        <Vision />

        {/* 3. Products Showcase Section */}
        <Products />

        {/* 4. Signature Pawfurrs Combo Package */}
        <PawfurrsCombo />

        {/* 5. Why Pawfurrs? */}
        <WhyPawfurrs />

        {/* 6. About Us / Our Story */}
        <AboutUs />

        {/* 7. Contact & WhatsApp Enquiry Section */}
        <Contact />
      </main>

      {/* 8. Dark Forest Green Footer */}
      <Footer />

      {/* Floating Persistent WhatsApp Button */}
      <FloatingWhatsApp />
    </div>
  );
}
