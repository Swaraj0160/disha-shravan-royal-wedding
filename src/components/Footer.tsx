import React from 'react';
import { Heart } from 'lucide-react';
import { weddingConfig } from '../config/wedding';

export const Footer: React.FC = () => {
  const { footer } = weddingConfig;

  return (
    <footer className="py-14 sm:py-20 px-4 bg-[#14110F] text-white text-center relative border-t border-[#C2A773]/30 overflow-hidden">
      {/* Subtle ambient light */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-[#C2A773]/10 blur-3xl pointer-events-none" />

      <div className="max-w-2xl mx-auto flex flex-col items-center relative z-10">
        {/* Ornate Monogram */}
        <div className="w-12 h-12 rounded-full border border-[#C2A773]/40 flex items-center justify-center mb-4 bg-black/40 shadow-inner">
          <span className="font-cinzel text-xs text-[#E0B278] tracking-widest font-bold whitespace-nowrap select-none">
            A & M
          </span>
        </div>

        {/* Couple Title */}
        <h3 className="font-cinzel text-2xl sm:text-3xl tracking-widest text-[#FAF9F7] uppercase mb-2">
          {footer.title}
        </h3>

        {/* Tamil Blessing */}
        <p className="font-tamil text-sm text-[#D4AF37] mb-2 font-medium tracking-wide">
          வாழ்க வளமுடன் • அன்பும் அருளும் நிறையட்டும்
        </p>

        {/* Date */}
        <p className="font-mono text-xs sm:text-sm text-[#C2A773]/80 tracking-[0.25em] uppercase mb-6">
          {footer.date}
        </p>

        {/* Divider */}
        <div className="flex items-center justify-center gap-3 w-36 mx-auto mb-6 opacity-40">
          <div className="h-[1px] flex-1 bg-[#C2A773]" />
          <Heart className="w-3.5 h-3.5 text-[#C2A773] fill-current" />
          <div className="h-[1px] flex-1 bg-[#C2A773]" />
        </div>

        {/* Credits */}
        <div className="text-xs text-white/50 flex items-center justify-center gap-1.5 font-garamond tracking-wide">
          <span>{footer.creditText}</span>
          {footer.creditLink && (
            <a
              href={footer.creditLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C2A773] hover:text-[#E0B278] underline transition-colors"
            >
              Atelier
            </a>
          )}
        </div>
      </div>
    </footer>
  );
};
