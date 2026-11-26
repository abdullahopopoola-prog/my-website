import React from 'react';
import { Cpu, Sparkles, FileCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import PortraitFrame from './PortraitFrame';

export default function About() {
  const highlights = [
    {
      label: 'Mechatronics Engineering student',
      icon: Cpu,
    },
    {
      label: 'AI-assisted video production',
      icon: Sparkles,
    },
    {
      label: 'Script approval before production',
      icon: FileCheck,
    },
  ];

  return (
    <section id="about" className="py-16 sm:py-20 md:py-28 bg-[#050A17] border-t border-b border-slate-800/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center md:text-left mb-10 sm:mb-12"
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-[#D4AF37] mb-2">
            AN-NAHDA CREATIVES
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-heading">
            About me
          </h2>
        </motion.div>

        {/* Left: Smaller Photo | Right: Text & Three Highlights */}
        <motion.div 
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl bg-[#091126] border border-slate-800 p-6 sm:p-10 shadow-xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Left: Smaller portrait */}
            <div className="md:col-span-4 flex justify-center md:justify-start">
              <PortraitFrame
                src="/assets/aistudio/WhatsApp_Image_2026-11-26_at_22.08.05_15106f51.jpeg"
                className="w-48 h-48 sm:w-56 sm:h-56 md:w-full md:max-w-[260px] md:aspect-square"
              />
            </div>

            {/* Right: Exact About me copy + three small highlights */}
            <div className="md:col-span-8 space-y-6">
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                I'm Popoola Abdullah, a Mechatronics Engineering student and the founder of AN-NAHDA CREATIVES. I make short advert videos that help small businesses and institutions get noticed, using real photos and footage brought to life with AI-assisted visuals. My engineering background shapes how I work: I plan carefully, check the details and keep the process clear, from brief and script approval to delivery. I'm building my portfolio through collaborations and early client projects, and I'd love to help tell your story.
              </p>

              {/* Three small highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-5 border-t border-slate-800">
                {highlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-start gap-2.5 p-3 rounded-lg bg-[#070D1E] border border-slate-800/90"
                    >
                      <Icon className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm font-medium text-slate-200 leading-snug">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
