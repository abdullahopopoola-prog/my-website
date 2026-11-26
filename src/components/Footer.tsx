import React from 'react';
import { ArrowUp, Phone, Mail } from 'lucide-react';
import { CONTACT } from '../data/contact';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#03060E] border-t border-slate-900 py-10 text-slate-400 text-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Brand & copyright */}
          <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
            <div className="flex items-center gap-2">
              <img
                src="/assets/aistudio/an_mark_frame0_200f742e.png"
                alt="AN-NAHDA CREATIVES monogram"
                loading="lazy"
                decoding="async"
                className="w-7 h-7 object-contain shrink-0"
              />
              <span className="font-heading font-bold text-white tracking-wider text-sm">
                AN-NAHDA <span className="text-[#D4AF37]">CREATIVES</span>
              </span>
            </div>
            <span aria-hidden="true" className="hidden sm:inline text-slate-700">|</span>
            <p className="text-slate-400">
              © 2026 AN-NAHDA CREATIVES
            </p>
          </div>

          {/* Only main number and email */}
          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-7 text-slate-300">
            <a
              href={CONTACT.mainPhoneTel}
              className="inline-flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors font-mono tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{CONTACT.mainPhoneDisplay}</span>
            </a>
            <a
              href={CONTACT.emailMailto}
              className="inline-flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{CONTACT.email}</span>
            </a>
          </div>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white transition-colors border border-slate-800"
            aria-label="Scroll back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
