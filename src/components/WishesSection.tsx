import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Heart } from 'lucide-react';
import { weddingConfig } from '../config/wedding';

export const WishesSection: React.FC = () => {
  const { wishes } = weddingConfig;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto advance carousel every 6 seconds unless paused
  useEffect(() => {
    if (isPaused || wishes.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % wishes.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isPaused, wishes.length]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % wishes.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + wishes.length) % wishes.length);
  };

  const currentWish = wishes[currentIndex];

  return (
    <section className="py-20 md:py-32 px-4 bg-gradient-to-b from-[#FAF9F7] via-[#F5EFEB] to-[#FAF9F7] relative overflow-hidden">
      <div className="max-w-4xl mx-auto text-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-14 sm:mb-20"
        >
          <span className="font-arizonia text-3xl sm:text-4xl text-[#C2A773] block mb-2">
            Warm Wishes & Blessings
          </span>
          <h2 className="font-cinzel text-3xl sm:text-5xl text-[#252525] font-semibold tracking-wide uppercase">
            Sweet Notes
          </h2>
          <p className="font-tamil text-sm text-[#8E7340] mt-2 font-medium">
            அன்பான வாழ்த்துகள்
          </p>
          <div className="flex items-center justify-center gap-3 w-32 mx-auto mt-4 opacity-50">
            <div className="h-[1px] flex-1 bg-[#C2A773]" />
            <span className="text-[#C2A773] text-xs">❦</span>
            <div className="h-[1px] flex-1 bg-[#C2A773]" />
          </div>
        </motion.div>

        {/* Carousel Card */}
        <div
          className="relative px-2 sm:px-14 py-6"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="relative min-h-[240px] sm:min-h-[220px] flex items-center justify-center bg-white/95 backdrop-blur-md p-8 sm:p-12 rounded-3xl shadow-card border border-[#C2A773]/35">
            {/* Top Quote Icon */}
            <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-[#8E7340] text-white flex items-center justify-center shadow-lg border-2 border-white">
              <Quote className="w-5 h-5 fill-current" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="flex flex-col items-center justify-center max-w-2xl px-2"
              >
                <p className="font-garamond text-lg sm:text-xl md:text-2xl text-[#252525] italic leading-relaxed mb-6 font-normal">
                  "{currentWish.message}"
                </p>
                <div className="w-10 h-[1px] bg-[#C2A773]/60 mb-3" />
                <span className="font-cinzel text-sm sm:text-base font-semibold text-[#8E7340] tracking-wider">
                  {currentWish.name}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Prev/Next Controls */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous wish"
            className="absolute left-0 sm:left-2 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/95 border border-[#C2A773]/40 text-[#735B31] hover:bg-[#8E7340] hover:text-white flex items-center justify-center shadow-md transition-all duration-200"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next wish"
            className="absolute right-0 sm:right-2 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/95 border border-[#C2A773]/40 text-[#735B31] hover:bg-[#8E7340] hover:text-white flex items-center justify-center shadow-md transition-all duration-200"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {wishes.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to wish ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === currentIndex ? 'w-8 bg-[#8E7340]' : 'w-2 bg-[#C2A773]/35 hover:bg-[#C2A773]/65'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
