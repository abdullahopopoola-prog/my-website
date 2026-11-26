import React from 'react';
import { MessageSquare, FileCheck, Clapperboard, Send, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { WHATSAPP_URL } from './Navbar';

export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Brief',
      icon: MessageSquare,
      summary: 'We discuss your business, product, or service to understand your goals, target audience, and key message.',
      note: 'Quick WhatsApp chat or brief voice call to understand your vision.'
    },
    {
      number: '02',
      title: 'Script approval',
      icon: FileCheck,
      summary: 'We outline the video hook, visual sequence, and clear call-to-action for your review and sign-off.',
      note: 'Nothing goes to production until you are fully satisfied with the concept.'
    },
    {
      number: '03',
      title: 'Production',
      icon: Clapperboard,
      summary: 'We assemble video footage, motion graphics, clean typography, sound design, and AI-assisted elements.',
      note: 'Precision editing engineered to capture attention within the first 3 seconds.'
    },
    {
      number: '04',
      title: 'Delivery',
      icon: Send,
      summary: 'You receive high-definition, export-ready files optimized for mobile feeds, stories, and WhatsApp status.',
      note: 'Final files delivered on time and ready to publish immediately.'
    }
  ];

  return (
    <section id="how-it-works" className="py-20 md:py-28 bg-[#070D1E]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Fade-in */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-16 md:mb-20"
        >
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#D4AF37] mb-3">
            <span>THE PROCESS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4 font-heading">
            How It Works
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            A simple, transparent 4-step workflow that keeps you informed from initial idea to final delivery.
          </p>
        </motion.div>

        {/* 4 Steps Grid with Staggered Fade-in */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="relative rounded-xl p-6 bg-[#091126] border border-slate-800 hover:border-[#D4AF37]/50 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Step Header with Number and Icon */}
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-heading font-extrabold text-3xl sm:text-4xl text-[#D4AF37]/30 tracking-tight">
                      {step.number}
                    </span>
                    <div className="w-10 h-10 rounded-lg bg-[#0E1A3C] border border-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37]">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-3 font-heading">
                    {step.title}
                  </h3>
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-4">
                    {step.summary}
                  </p>
                </div>

                {/* Footnote / Context */}
                <div className="pt-3 border-t border-slate-800/80">
                  <p className="text-[11px] text-slate-400 italic">
                    {step.note}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Action callout with Fade-in */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-14 text-center"
        >
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#D4AF37] hover:text-[#E6C265] transition-colors"
          >
            <span>Have a project in mind? Start with Step 1 on WhatsApp</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
