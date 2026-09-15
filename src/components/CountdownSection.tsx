import React from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../config/wedding';
import { useCountdown } from '../hooks/useCountdown';

export const CountdownSection: React.FC = () => {
  const countdown = useCountdown(weddingConfig.dates.wedding);

  const units = [
    { label: 'DAYS', value: countdown.formatted.days },
    { label: 'HOURS', value: countdown.formatted.hours },
    { label: 'MINUTES', value: countdown.formatted.minutes },
    { label: 'SECONDS', value: countdown.formatted.seconds },
  ];

  return (
    <section className="py-20 sm:py-28 px-4 bg-gradient-to-b from-[#FAF9F7] via-[#F4EFE5] to-[#FAF9F7] relative border-y border-[#C2A773]/25 overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute inset-0 cinematic-grain pointer-events-none opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-[#C2A773]/10 blur-3xl pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12 sm:mb-16"
        >
          <span className="font-arizonia text-3xl sm:text-4xl text-[#C2A773] block mb-2">
            The Auspicious Countdown
          </span>
          <h2 className="font-cinzel text-2xl sm:text-4xl md:text-5xl text-[#252525] font-semibold tracking-wider uppercase">
            One Step Closer to Forever
          </h2>
          <div className="flex items-center justify-center gap-3 w-32 mx-auto mt-4 opacity-50">
            <div className="h-[1px] flex-1 bg-[#C2A773]" />
            <span className="text-[#C2A773] text-xs">❖</span>
            <div className="h-[1px] flex-1 bg-[#C2A773]" />
          </div>
        </motion.div>

        {/* Large Editorial Countdown Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 md:gap-8 max-w-3xl mx-auto">
          {units.map((unit, idx) => (
            <motion.div
              key={unit.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.7 }}
              className="relative p-6 sm:p-8 rounded-2xl bg-white/90 backdrop-blur-md border border-[#C2A773]/40 shadow-card flex flex-col items-center justify-center wedding-card group"
            >
              {/* Dual Gold Hairline Accent */}
              <div className="absolute top-2 left-4 right-4 h-[1px] bg-gradient-to-r from-transparent via-[#C2A773]/50 to-transparent" />
              <div className="absolute bottom-2 left-4 right-4 h-[1px] bg-gradient-to-r from-transparent via-[#C2A773]/50 to-transparent" />

              {/* Large Editorial Number */}
              <div className="font-cinzel text-4xl sm:text-5xl md:text-6xl font-bold text-[#252525] group-hover:text-[#8E7340] transition-colors duration-300 tracking-tight">
                {unit.value}
              </div>

              {/* Label */}
              <span className="text-xs sm:text-sm font-mono uppercase tracking-[0.25em] text-[#8E7340] font-semibold mt-2">
                {unit.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Wedding Date Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-10 font-cormorant italic text-base sm:text-lg text-[#735B31]"
        >
          Until the joyous union and sacred Muhurtham on{' '}
          <span className="font-semibold text-[#252525] not-italic">
            {weddingConfig.dates.displayWeddingDate}
          </span>
        </motion.p>
      </div>
    </section>
  );
};
