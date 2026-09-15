import React from 'react';

interface CinematicFrameProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  hasVignette?: boolean;
  aspectRatio?: string;
}

export const CinematicFrame: React.FC<CinematicFrameProps> = ({
  children,
  className = '',
  innerClassName = '',
  hasVignette = true,
  aspectRatio = 'aspect-[4/5]',
}) => {
  return (
    <div className={`relative p-2.5 sm:p-3 bg-white/95 rounded-xl shadow-ornate border border-[#C2A773]/40 ${className}`}>
      {/* Inner Frame */}
      <div className={`relative overflow-hidden rounded-lg border border-[#C2A773]/30 ${aspectRatio} ${innerClassName}`}>
        {children}

        {/* Cinematic Vignette */}
        {hasVignette && (
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/45 via-transparent to-black/15" />
        )}
      </div>

      {/* Traditional Corner Gold Filigree Accents */}
      <div className="absolute top-1.5 left-1.5 w-3 h-3 border-t-2 border-l-2 border-[#C2A773] pointer-events-none" />
      <div className="absolute top-1.5 right-1.5 w-3 h-3 border-t-2 border-r-2 border-[#C2A773] pointer-events-none" />
      <div className="absolute bottom-1.5 left-1.5 w-3 h-3 border-b-2 border-l-2 border-[#C2A773] pointer-events-none" />
      <div className="absolute bottom-1.5 right-1.5 w-3 h-3 border-b-2 border-r-2 border-[#C2A773] pointer-events-none" />
    </div>
  );
};
