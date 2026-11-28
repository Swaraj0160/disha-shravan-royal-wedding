import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Clock, Navigation, Sparkles } from 'lucide-react';
import { WeddingEvent } from '../types/wedding';

interface EventCardProps {
  event: WeddingEvent;
  index: number;
}

export const EventCard: React.FC<EventCardProps> = ({ event }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="relative rounded-3xl overflow-hidden border transition-all duration-500 shadow-2xl bg-gradient-to-b from-[#2B040D]/95 via-[#3A0713]/90 to-[#23030A]/95 border-[#D4AF37] ring-2 ring-[#D4AF37]/35 text-[#FFFDF9]"
    >
      {/* Muhurat Sacred Golden Glow Vignette */}
      <div className="absolute inset-0 bg-radial-gradient from-[#D4AF37]/15 via-transparent to-transparent pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-0">
        {/* Event Image Container */}
        <div className="relative lg:col-span-6 h-72 sm:h-96 lg:h-[480px] overflow-hidden lg:order-1">
          <motion.div
            whileHover={{ scale: 1.04 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="w-full h-full overflow-hidden relative"
          >
            <img
              src={event.image}
              alt={event.title}
              className="w-full h-full object-cover object-center select-none"
              loading="lazy"
            />

            {/* Cinematic Vignette */}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/60 via-transparent to-black/20" />

            {/* Auspicious Muhurat Highlight Badge */}
            <div className="absolute top-4 left-4 pointer-events-none px-4 py-2 bg-[#4A0E17]/90 backdrop-blur-md rounded-full border border-[#D4AF37] shadow-lg flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] animate-spin" style={{ animationDuration: '6s' }} />
              <span className="text-xs font-cormorant font-bold tracking-widest text-[#FFF8E7] uppercase">
                Auspicious Muhurat • शुभमुहूर्त
              </span>
            </div>

            {/* Date Badge on Mobile */}
            <div className="absolute bottom-4 left-4 lg:hidden">
              <span className="px-3.5 py-1.5 rounded-full bg-black/75 backdrop-blur-md text-[#FAF9F7] text-xs font-medium border border-white/20 shadow-md">
                {event.date} • {event.time}
              </span>
            </div>
          </motion.div>
        </div>

        {/* Event Storytelling & Logistics Content */}
        <div className="p-6 sm:p-8 lg:p-12 lg:col-span-6 flex flex-col justify-between lg:order-2">
          <div>
            {/* Ceremony Subtitle */}
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs uppercase tracking-[0.25em] font-mono font-semibold text-[#D4AF37]">
                {event.subtitle}
              </span>
            </div>

            {/* Event Main Title: शुभविवाह */}
            <h3 className="font-hindi text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 tracking-wide text-[#FFFDF9] drop-shadow-sm">
              {event.title}
            </h3>

            {/* Date & Time Badges */}
            <div className="flex flex-wrap gap-2.5 my-4">
              <div className="flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium border bg-[#180206]/85 border-[#D4AF37]/45 text-[#F5E6C8]">
                <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>{event.date}</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium border bg-[#180206]/85 border-[#D4AF37]/45 text-[#F5E6C8]">
                <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>{event.time}</span>
              </div>
            </div>

            {/* Traditional Date Note */}
            {event.secondaryTime && (
              <p className="font-hindi text-xs sm:text-sm text-[#E5C583] mb-4">
                {event.secondaryTime}
              </p>
            )}

            {/* Description */}
            {event.description && (
              <p className="font-garamond italic text-base sm:text-lg mb-6 leading-relaxed text-[#F0DCBA]">
                "{event.description}"
              </p>
            )}

            {/* Venue & Address */}
            <div className="pt-4 border-t border-[#D4AF37]/30 flex items-start gap-3 text-[#FFFDF9]">
              <MapPin className="w-4 h-4 text-[#D4AF37] flex-shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-sm sm:text-base font-cormorant tracking-wide text-[#FFFDF9]">
                  {event.venueName}
                </p>
                <p className="text-xs sm:text-sm leading-relaxed mt-0.5 text-[#D1B99F]">
                  {event.address}
                </p>
              </div>
            </div>
          </div>

          {/* Action Button: Get Directions */}
          <div className="mt-7 pt-2">
            <a
              href={event.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl border border-[#D4AF37] bg-gradient-to-r from-[#D4AF37] to-[#B8922E] hover:brightness-110 text-[#1E0308] text-xs sm:text-sm font-bold tracking-wider uppercase transition-all duration-300 shadow-xl group"
            >
              <Navigation className="w-4 h-4 transition-transform group-hover:translate-x-0.5 text-[#1E0308]" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
};
