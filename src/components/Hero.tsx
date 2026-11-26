import React from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { motion } from 'framer-motion';
import { CONTACT } from '../data/contact';
import PortraitFrame from './PortraitFrame';

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-20 md:pt-20 md:pb-28">
      {/* Background radial gold glow effect */}
      <div 
        aria-hidden="true" 
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[500px] bg-[#D4AF37]/10 blur-[130px] rounded-full"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Photo Column: First on mobile, Right on desktop */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2 lg:col-span-5 flex justify-center lg:justify-end"
          >
            <PortraitFrame
              src="/assets/aistudio/image-1_e422b4a9.jpg"
              priority
              className="w-60 h-72 sm:w-72 sm:h-88 lg:w-full lg:max-w-[380px] lg:h-[460px]"
            />
          </motion.div>

          {/* Text Column: Second on mobile, Left on desktop */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 lg:order-1 lg:col-span-7 text-center lg:text-left"
          >
            {/* Small label */}
            <p className="text-xs font-semibold tracking-widest uppercase text-[#D4AF37] mb-3 sm:mb-4">
              AN-NAHDA CREATIVES
            </p>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-[1.14] mb-5 [text-wrap:balance]">
              Hi, I'm Abdullah. I make short advert videos that help small businesses get noticed.
            </h1>

            {/* Subtext */}
            <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed mb-8">
              Video, brand design and AI-assisted visuals.
            </p>

            {/* Two Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5 sm:gap-4">
              <a
                href={CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-[#070D1E] bg-[#D4AF37] hover:bg-[#E6C265] rounded-md transition-all duration-200 shadow-md hover:shadow-lg active:scale-98 whitespace-nowrap"
              >
                <span>WhatsApp me</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="#work"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-medium tracking-wide text-slate-200 hover:text-white bg-[#0E1838] hover:bg-[#15234E] border border-slate-700/80 hover:border-[#D4AF37]/50 rounded-md transition-all duration-200 whitespace-nowrap"
              >
                <span>See my work</span>
                <Play className="w-3.5 h-3.5 text-[#D4AF37]" />
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
