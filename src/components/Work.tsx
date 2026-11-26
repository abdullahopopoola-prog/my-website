import React, { useState, useEffect } from 'react';
import { Film, Eye, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export interface WorkVideoItem {
  title: string;
  tag: string;
  caption: string;
  youtubeUrl: string;
  orientation: 'vertical' | 'horizontal';
}

export interface FlyerItem {
  title: string;
  tag: string;
  description: string;
  thumbnail: string;
}

/**
 * FEATURED WORK VIDEOS
 * Edit this array to add your YouTube or YouTube Shorts links.
 * Example: "https://www.youtube.com/watch?v=VIDEO_ID" or "https://youtube.com/shorts/VIDEO_ID"
 */
const WORK_ITEMS: WorkVideoItem[] = [
  {
    title: 'AKSUN Advert',
    tag: 'Client project',
    caption: 'Advert video for AKSUN Steel Engineering & Construction Limited.',
    youtubeUrl: 'https://youtube.com/shorts/2kMVNaNPfIM?feature=share',
    orientation: 'vertical',
  },
  {
    title: 'An-Nahda Labs Advert',
    tag: 'Own venture',
    caption: 'Promo video for my own community of builders and startups.',
    youtubeUrl: 'https://youtube.com/shorts/H4m37qRLj3Q?feature=share',
    orientation: 'vertical',
  },
  {
    title: 'Opay Challenge Video',
    tag: 'Team project',
    caption: "Video for our team's entry in a national innovation challenge.",
    youtubeUrl: 'https://youtu.be/iLyBCVFmck0',
    orientation: 'horizontal',
  },
];

/**
 * BRAND & FLYER DESIGNS
 */
const FLYER_ITEMS: FlyerItem[] = [
  {
    title: 'AyoTech Energy Flyer',
    tag: 'Collaboration',
    description: 'Services flyer for an electrical and solar company.',
    thumbnail: '/assets/aistudio/WhatsApp_Image_2026-07-20_at_15.58.04_e09e457b.jpeg',
  },
  {
    title: "Prena's Couture Flyer",
    tag: 'Collaboration',
    description: 'Promotional flyer for a tailoring boutique.',
    thumbnail: '/assets/aistudio/WhatsApp_Image_2026-07-20_at_15.58.04__1__b4f41a18.jpeg',
  },
  {
    title: 'Tri-Legacy Enterprises Flyer',
    tag: 'Collaboration',
    description: 'Flyer for a farm produce and household essentials business.',
    thumbnail: '/assets/aistudio/WhatsApp_Image_2026-07-20_at_15.58.03__3__-_Copy_2cc33725.jpeg',
  },
];

/**
 * Converts standard YouTube URLs, youtu.be share links, and YouTube Shorts URLs
 * into privacy-enhanced YouTube embed URLs.
 */
function getYouTubeEmbedUrl(url: string): string | null {
  const trimmed = url.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, '');
    let videoId: string | null = null;

    if (host === 'youtu.be') {
      videoId = parsed.pathname.slice(1).split('/')[0] || null;
    } else if (host.endsWith('youtube.com') || host.endsWith('youtube-nocookie.com')) {
      if (parsed.pathname === '/watch') {
        videoId = parsed.searchParams.get('v');
      } else if (parsed.pathname.startsWith('/shorts/')) {
        videoId = parsed.pathname.split('/shorts/')[1]?.split('/')[0] || null;
      } else if (parsed.pathname.startsWith('/embed/')) {
        videoId = parsed.pathname.split('/embed/')[1]?.split('/')[0] || null;
      } else if (parsed.pathname.startsWith('/live/')) {
        videoId = parsed.pathname.split('/live/')[1]?.split('/')[0] || null;
      }
    }

    if (videoId && /^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
      return `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`;
    }
  } catch {
    return null;
  }

  return null;
}

function VideoCard({ item, index }: { item: WorkVideoItem; index: number }) {
  const embedUrl = getYouTubeEmbedUrl(item.youtubeUrl);
  const isVertical = item.orientation === 'vertical';

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-xl overflow-hidden bg-[#0A122A] border border-slate-800 hover:border-[#D4AF37]/50 transition-colors duration-300 flex flex-col"
    >
      {/* Video Player / Placeholder matching video shape */}
      <div
        className={`w-full bg-[#050A17] border-b border-slate-800/80 overflow-hidden ${
          isVertical ? 'aspect-[9/16]' : 'aspect-video'
        }`}
      >
        {embedUrl ? (
          <iframe
            src={embedUrl}
            title={item.title}
            loading="lazy"
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#0D193B] via-[#091228] to-[#050A18]">
            <div className="w-12 h-12 rounded-full bg-[#0E1A3C] border border-[#D4AF37]/30 text-[#D4AF37] flex items-center justify-center mb-3">
              <Film className="w-5 h-5" />
            </div>
            <p className="text-sm font-medium text-slate-300">
              Video coming soon
            </p>
          </div>
        )}
      </div>

      {/* Card Text */}
      <div className="p-5 sm:p-6">
        <p className="text-xs font-semibold tracking-wide text-[#D4AF37] mb-1.5">
          {item.tag}
        </p>
        <h3 className="text-lg font-bold text-white mb-1.5 font-heading leading-snug">
          {item.title}
        </h3>
        <p className="text-sm text-slate-300 leading-relaxed">
          {item.caption}
        </p>
      </div>
    </motion.article>
  );
}

export default function Work() {
  const [activeFlyer, setActiveFlyer] = useState<FlyerItem | null>(null);
  const verticalItems = WORK_ITEMS.filter((item) => item.orientation === 'vertical');
  const horizontalItems = WORK_ITEMS.filter((item) => item.orientation === 'horizontal');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveFlyer(null);
      }
    };
    if (activeFlyer) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeFlyer]);

  return (
    <section id="work" className="py-16 sm:py-20 md:py-28 bg-[#070D1E]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-[#D4AF37] mb-3">
            PORTFOLIO
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-heading">
            Featured Work
          </h2>
        </motion.div>

        {/* Row 1: Two vertical videos side by side on desktop, stacked on mobile */}
        {verticalItems.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-3xl mx-auto">
            {verticalItems.map((item, idx) => (
              <VideoCard key={item.title} item={item} index={idx} />
            ))}
          </div>
        )}

        {/* Row 2: Horizontal video below them, wider and centred */}
        {horizontalItems.length > 0 && (
          <div className="mt-6 sm:mt-8 max-w-4xl mx-auto space-y-6 sm:space-y-8">
            {horizontalItems.map((item, idx) => (
              <VideoCard
                key={item.title}
                item={item}
                index={verticalItems.length + idx}
              />
            ))}
          </div>
        )}

        {/* Row 3: Brand & Flyer Designs */}
        <div className="mt-14 sm:mt-16 pt-12 border-t border-slate-800/80">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-8"
          >
            <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
              Brand & Flyer Designs
            </h3>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-start">
            {FLYER_ITEMS.map((item, idx) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-xl overflow-hidden bg-[#0A122A] border border-slate-800 hover:border-[#D4AF37]/50 transition-colors duration-300 flex flex-col justify-between h-full"
              >
                <div className="w-full bg-[#060B1B] border-b border-slate-800/80 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setActiveFlyer(item)}
                    className="w-full block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                    aria-label={`View full flyer for ${item.title}`}
                  >
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-auto block"
                    />
                  </button>
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2 text-xs">
                      <span className="font-semibold text-[#D4AF37]">
                        Flyer Design
                      </span>
                      <span aria-hidden="true" className="text-slate-600">·</span>
                      <span className="text-slate-400">
                        {item.tag}
                      </span>
                    </div>
                    <h4 className="text-lg font-bold text-white mb-1.5 font-heading leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-800/80">
                    <button
                      type="button"
                      onClick={() => setActiveFlyer(item)}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md text-xs font-semibold uppercase tracking-wider text-[#070D1E] bg-[#D4AF37] hover:bg-[#E6C265] transition-colors whitespace-nowrap"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View flyer</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

      </div>

      {/* Flyer Lightbox */}
      <AnimatePresence>
        {activeFlyer && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
            onClick={() => setActiveFlyer(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeFlyer.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="relative max-w-4xl w-full max-h-[90vh] flex flex-col bg-[#0A122A] border border-slate-700 rounded-xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-800 bg-[#070D1E]">
                <div className="min-w-0 pr-4">
                  <p className="text-xs font-semibold text-[#D4AF37]">
                    Flyer Design · {activeFlyer.tag}
                  </p>
                  <h3 className="text-base font-bold text-white font-heading truncate">
                    {activeFlyer.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveFlyer(null)}
                  className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors shrink-0"
                  aria-label="Close flyer lightbox"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-4 overflow-auto flex items-center justify-center bg-[#050A17]">
                <img
                  src={activeFlyer.thumbnail}
                  alt={activeFlyer.title}
                  referrerPolicy="no-referrer"
                  className="max-w-full max-h-[75vh] w-auto h-auto object-contain rounded"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
