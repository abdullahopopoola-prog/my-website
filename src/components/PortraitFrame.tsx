import React, { useState } from 'react';
import { User } from 'lucide-react';

interface PortraitFrameProps {
  src?: string;
  priority?: boolean;
  className?: string;
}

/**
 * Displays Abdullah's portrait.
 * Uses object-fit: cover and object-position: top center to keep the face framed.
 * Falls back cleanly if the image file is unavailable.
 */
export default function PortraitFrame({
  src = '/abdullah.jpg',
  priority = false,
  className = '',
}: PortraitFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-[#D4AF37]/60 bg-gradient-to-b from-[#122048] to-[#081026] shadow-[0_18px_40px_-12px_rgba(0,0,0,0.6)] ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt="Portrait of Popoola Abdullah, founder of AN-NAHDA CREATIVES"
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="w-full h-full object-cover object-[center_top]"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#101C3E] via-[#0B142E] to-[#070D1E]">
          <div className="w-20 h-20 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] mb-4">
            <User className="w-10 h-10" />
          </div>
          <p className="text-sm font-semibold text-white font-heading mb-1">
            Popoola Abdullah
          </p>
          <p className="text-xs text-slate-400 max-w-[210px] leading-relaxed">
            Place your photo at <code className="text-[#D4AF37] font-mono">public/abdullah.jpg</code>
          </p>
        </div>
      )}
    </div>
  );
}
