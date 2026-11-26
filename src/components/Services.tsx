import React from 'react';
import { Video, Palette, Sparkles, Check, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { WHATSAPP_URL } from './Navbar';

export default function Services() {
  const services = [
    {
      id: 'advert-videos',
      title: 'Advert Videos',
      isMain: true,
      tag: 'Main Service',
      icon: Video,
      description: 'Short, engaging promotional videos engineered to stop the scroll, explain your offer clearly, and turn viewers into paying customers.',
      deliverables: [
        '15 to 60-second high-impact promotional videos',
        'Mobile-first vertical format (9:16) & widescreen (16:9)',
        'Hook development and clear call-to-action',
        'Dynamic text overlays, background audio and sound effects'
      ],
      whatsappMsg: 'Hi Abdullah, I would like to inquire about Advert Videos for my business.'
    },
    {
      id: 'brand-design',
      title: 'Brand and Social Media Design',
      isMain: false,
      tag: 'Visual Identity',
      icon: Palette,
      description: 'Eye-catching graphic designs and promotional materials that keep your business looking sharp, credible, and consistent across all platforms.',
      deliverables: [
        'Promotional flyers for products, sales and events',
        'Social media feed graphics and story templates',
        'WhatsApp broadcast banners and profile graphics',
        'Cohesive typography and color consistency'
      ],
      whatsappMsg: 'Hi Abdullah, I would like to inquire about Brand and Social Media Design.'
    },
    {
      id: 'ai-visuals',
      title: 'AI-Assisted Visuals',
      isMain: false,
      tag: 'Next-Gen Media',
      icon: Sparkles,
      description: 'Harnessing modern generative visual tools to produce premium backgrounds, stylized concept art, and high-end imagery without expensive photo shoots.',
      deliverables: [
        'Custom stylized product and service concept imagery',
        'High-resolution commercial backdrops',
        'Unique artistic visual hooks for campaigns',
        'Fast turnaround on creative iterations'
      ],
      whatsappMsg: 'Hi Abdullah, I would like to inquire about AI-Assisted Visuals.'
    }
  ];

  return (
    <section id="services" className="py-20 md:py-28 bg-[#050A17] border-t border-b border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Fade-in */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-14 md:mb-18"
        >
          <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-5 rounded-full bg-black border border-[#D4AF37]/50 overflow-hidden shadow-[0_0_25px_-6px_rgba(212,175,55,0.35)] flex items-center justify-center">
            <video
              src="/assets/aistudio/0808_10657a98.mp4"
              poster="/assets/aistudio/an_mark_frame0_200f742e.png"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-label="AN-NAHDA CREATIVES animated logo"
              className="w-full h-full object-cover scale-110"
            />
          </div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#D4AF37] mb-3">
            <span>WHAT WE DO</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4 font-heading">
            Our Services
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Tailored creative media designed to give small brands a polished, professional presence that commands attention.
          </p>
        </motion.div>

        {/* 3 Services Grid with Staggered Fade-in */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {services.map((service, idx) => {
            const Icon = service.icon;
            const waLink = `${WHATSAPP_URL}?text=${encodeURIComponent(service.whatsappMsg)}`;
            
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className={`relative flex flex-col justify-between rounded-xl p-6 sm:p-8 transition-all duration-300 ${
                  service.isMain
                    ? 'bg-[#0E1A3C] border-2 border-[#D4AF37] shadow-xl md:-translate-y-2'
                    : 'bg-[#091126] border border-slate-800 hover:border-slate-700'
                }`}
              >
                {/* Main Service Ribbon */}
                {service.isMain && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#D4AF37] text-[#070D1E] text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full shadow-md whitespace-nowrap">
                    ⭐ Main Service
                  </div>
                )}

                <div>
                  {/* Service Icon and Tag */}
                  <div className="flex items-center justify-between mb-6 pt-1">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                      service.isMain ? 'bg-[#D4AF37]/20 text-[#D4AF37]' : 'bg-slate-800/70 text-slate-300'
                    }`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-medium text-slate-400">
                      {service.tag}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 font-heading">
                    {service.title}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Deliverables list */}
                  <div className="space-y-2.5 mb-8">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      What you receive:
                    </p>
                    {service.deliverables.map((item, itemIdx) => (
                      <div key={itemIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                        <Check className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Card Action */}
                <div className="pt-4 border-t border-slate-800">
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md text-xs font-semibold uppercase tracking-wider transition-colors ${
                      service.isMain
                        ? 'bg-[#D4AF37] hover:bg-[#E6C265] text-[#070D1E]'
                        : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
                    }`}
                  >
                    <span>Inquire via WhatsApp</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
