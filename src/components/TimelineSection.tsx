import React from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../config/wedding';
import { EventCard } from './EventCard';

export const TimelineSection: React.FC = () => {
  const { events } = weddingConfig;

  return (
    <section className="py-20 md:py-32 px-4 bg-gradient-to-b from-[#FAF9F7] via-[#F4EFE6] to-[#FAF9F7] relative overflow-hidden">
      {/* Background Soft Ornaments */}
      <div className="absolute top-10 right-10 w-96 h-96 rounded-full bg-[#C2A773]/8 blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-96 h-96 rounded-full bg-[#D4AF37]/8 blur-3xl pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto">
        {/* Cinematic Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16 sm:mb-24"
        >
          <span className="font-arizonia text-3xl sm:text-4xl text-[#C2A773] block mb-2">
            Sacred Rituals & Celebrations
          </span>

          <h2 className="font-cinzel text-3xl sm:text-5xl text-[#252525] font-semibold tracking-wide uppercase">
            Auspicious Ceremonies
          </h2>

          <p className="font-tamil text-sm sm:text-base text-[#8E7340] mt-3 tracking-widest font-medium">
            சுப முகூர்த்த நிகழ்வுகள்
          </p>

          <div className="flex items-center justify-center gap-3 w-36 mx-auto mt-5 opacity-60">
            <div className="h-[1px] flex-1 bg-[#C2A773]" />
            <span className="text-[#C2A773] text-sm">❖</span>
            <div className="h-[1px] flex-1 bg-[#C2A773]" />
          </div>
        </motion.div>

        {/* Cinematic Chapters Sequence (Data-Driven by weddingConfig.events) */}
        <div className="space-y-12 sm:space-y-16 lg:space-y-24">
          {events.map((event, index) => (
            <EventCard key={event.id} event={event} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
