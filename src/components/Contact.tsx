import React, { useState } from 'react';
import { Phone, Mail, MessageCircle, ArrowUpRight, Copy, Check, Send } from 'lucide-react';
import { motion } from 'framer-motion';
import { CONTACT } from '../data/contact';

export default function Contact() {
  const [copiedMain, setCopiedMain] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [clientName, setClientName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [inquiryType, setInquiryType] = useState('Advert Videos (Main Service)');
  const [customNote, setCustomNote] = useState('');

  const copyMainPhone = () => {
    navigator.clipboard.writeText(CONTACT.mainPhoneDisplay);
    setCopiedMain(true);
    setTimeout(() => setCopiedMain(false), 2000);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(CONTACT.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleQuickWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const parts = [
      `Hello Abdullah!`,
      clientName ? `My name is ${clientName.trim()}.` : '',
      businessName ? `My business is: ${businessName.trim()}.` : '',
      `I am interested in: ${inquiryType}.`,
      customNote ? `Note: ${customNote.trim()}` : ''
    ].filter(Boolean);

    const message = encodeURIComponent(parts.join(' '));
    window.open(`${CONTACT.whatsappUrl}?text=${message}`, '_blank');
  };

  return (
    <section id="contact" className="py-16 sm:py-20 md:py-28 bg-[#050A17] border-t border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-[#D4AF37] mb-3">
            GET IN TOUCH
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4 font-heading">
            Contact
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Reach out directly by phone, WhatsApp, or email to get started.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: 1. Main Number (first & larger) + WhatsApp button, 2. Support Line, 3. Email */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-4"
          >
            {/* 1. Main Number Card (First and Larger) + WhatsApp Button */}
            <div className="p-6 rounded-xl bg-gradient-to-br from-[#0E1A3C] to-[#0A132C] border border-[#D4AF37]/70 shadow-xl">
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37] mb-1">
                    Main number
                  </p>
                  <a 
                    href={CONTACT.mainPhoneTel}
                    className="text-2xl sm:text-3xl font-bold text-white hover:text-[#D4AF37] transition-colors font-mono tabular-nums tracking-tight block"
                  >
                    {CONTACT.mainPhoneDisplay}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={copyMainPhone}
                  className="p-2 text-slate-400 hover:text-white hover:bg-slate-800/80 rounded-md transition-colors shrink-0"
                  title="Copy main phone number"
                  aria-label="Copy main phone number"
                >
                  {copiedMain ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#070D1E] bg-[#D4AF37] hover:bg-[#E6C265] rounded-md transition-all shadow-md whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>WhatsApp me</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href={CONTACT.mainPhoneTel}
                  className="flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-[#070D1E] hover:bg-slate-900 border border-slate-700 hover:border-[#D4AF37]/60 rounded-md transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#D4AF37]" />
                  <span>Call</span>
                </a>
              </div>
            </div>

            {/* 2. Support Line Card */}
            <div className="p-5 rounded-xl bg-[#091126] border border-slate-800 hover:border-slate-700 transition-colors flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-[#0E1838] border border-slate-700/80 flex items-center justify-center text-[#D4AF37] shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-400 font-medium">
                    Support line (if the main number is unavailable)
                  </p>
                  <a 
                    href={CONTACT.supportPhoneTel} 
                    className="text-sm sm:text-base font-bold text-white hover:text-[#D4AF37] transition-colors font-mono tabular-nums truncate block mt-0.5"
                  >
                    {CONTACT.supportPhoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            {/* 3. Email Card */}
            <div className="p-5 rounded-xl bg-[#091126] border border-slate-800 hover:border-slate-700 transition-colors flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-[#0E1838] border border-slate-700/80 flex items-center justify-center text-[#D4AF37] shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-400 font-medium">Email</p>
                  <a 
                    href={CONTACT.emailMailto} 
                    className="text-xs sm:text-sm font-bold text-white hover:text-[#D4AF37] transition-colors truncate block mt-0.5"
                  >
                    {CONTACT.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={copyEmail}
                className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-md transition-colors shrink-0"
                title="Copy email address"
                aria-label="Copy email address"
              >
                {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

          </motion.div>

          {/* Right Column: Interactive Quick Inquiry Builder */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="p-6 sm:p-8 rounded-xl bg-[#091126] border border-slate-800 shadow-lg">
              <div className="mb-6">
                <h3 className="text-lg font-bold text-white mb-1 font-heading">
                  Quick WhatsApp Message Builder
                </h3>
                <p className="text-xs text-slate-400">
                  Fill in these quick details and click send to open WhatsApp with your message ready.
                </p>
              </div>

              <form onSubmit={handleQuickWhatsApp} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      placeholder="Your name"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#070D1E] border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Business or Brand Name
                    </label>
                    <input
                      type="text"
                      placeholder="Business name"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#070D1E] border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    What service do you need?
                  </label>
                  <select
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#070D1E] border border-slate-700 text-sm text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
                  >
                    <option value="Advert Videos (Main Service)">Advert Videos (Main Service)</option>
                    <option value="Brand and Social Media Design">Brand and Social Media Design</option>
                    <option value="AI-Assisted Visuals">AI-Assisted Visuals</option>
                    <option value="General Collaboration / Question">General Collaboration / Question</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Brief Note or Idea (optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell me a bit about what you want to promote..."
                    value={customNote}
                    onChange={(e) => setCustomNote(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#070D1E] border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#070D1E] bg-[#D4AF37] hover:bg-[#E6C265] rounded-lg transition-all shadow-md active:scale-98"
                >
                  <Send className="w-4 h-4" />
                  <span>WhatsApp me</span>
                </button>
              </form>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
