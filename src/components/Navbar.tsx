import React, { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { CONTACT } from '../data/contact';

export const WHATSAPP_URL = CONTACT.whatsappUrl;

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-[#070D1E]/90 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-8">
          
          {/* Zone 1: Wordmark */}
          <a 
            href="#" 
            className="flex items-center gap-2.5 text-base sm:text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 group"
          >
            <img
              src="/assets/aistudio/an_mark_frame0_200f742e.png"
              alt="AN-NAHDA CREATIVES monogram"
              className="w-8 h-8 sm:w-9 sm:h-9 object-contain shrink-0"
              decoding="async"
            />
            <span className="flex items-center gap-1.5">
              <span className="font-heading tracking-wider">AN-NAHDA</span>
              <span className="text-[#D4AF37] font-heading font-medium tracking-wide">CREATIVES</span>
            </span>
          </a>

          {/* Zone 2: Navigation Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
            <a href="#services" className="hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0">Services</a>
            <a href="#work" className="hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0">Work</a>
            <a href="#about" className="hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0">About me</a>
            <a href="#how-it-works" className="hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0">How It Works</a>
            <a href="#contact" className="hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0">Contact</a>
          </nav>

          {/* Zone 3: Primary CTA */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <a
              href={CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#070D1E] bg-[#D4AF37] hover:bg-[#E6C265] rounded-md transition-all whitespace-nowrap shrink-0 shadow-sm active:scale-95"
            >
              <span>WhatsApp me</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-slate-300 hover:text-white hover:bg-slate-800/60 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
          </button>
        </div>
      </div>

      {/* Mobile menu dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-800 bg-[#0A122A] px-4 pt-3 pb-6 space-y-3">
          <nav className="flex flex-col space-y-2">
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-md text-base font-medium text-slate-200 hover:text-[#D4AF37] hover:bg-slate-800/50"
            >
              Services
            </a>
            <a
              href="#work"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-md text-base font-medium text-slate-200 hover:text-[#D4AF37] hover:bg-slate-800/50"
            >
              Work
            </a>
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-md text-base font-medium text-slate-200 hover:text-[#D4AF37] hover:bg-slate-800/50"
            >
              About me
            </a>
            <a
              href="#how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-md text-base font-medium text-slate-200 hover:text-[#D4AF37] hover:bg-slate-800/50"
            >
              How It Works
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-md text-base font-medium text-slate-200 hover:text-[#D4AF37] hover:bg-slate-800/50"
            >
              Contact
            </a>
          </nav>
          <div className="pt-2">
            <a
              href={CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold uppercase tracking-wider text-[#070D1E] bg-[#D4AF37] hover:bg-[#E6C265] rounded-md transition-all shadow-sm"
            >
              <span>WhatsApp me</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
