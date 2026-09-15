import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Clock, Navigation, Sparkles, Heart } from 'lucide-react';
import { WeddingEvent } from '../types/wedding';

interface EventCardProps {
  event: WeddingEvent;
  index: number;
}

export const EventCard: React.FC<EventCardProps> = ({ event, index }) => {
  const isEven = index % 2 === 0;

  // Ritual-specific styling & ambiance
  const isOonjal = event.id === 'oonjal';
  const isMuhurtham = event.id === 'muhurtham';
  const isKashiYatra = event.id === 'kashi-yatra';
  const isJanavasam = event.id === 'janavasam';
  const isReception = event.id === 'reception';
  const isVratham = event.id === 'vratham';

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className={`relative rounded-2xl overflow-hidden border transition-all duration-500 shadow-xl ${
        isMuhurtham
          ? 'bg-gradient-to-b from-[#FFFDF9] via-[#FAF3E7] to-[#FFFDF9] border-[#D4AF37] ring-1 ring-[#D4AF37]/30 shadow-2xl'
          : isReception
          ? 'bg-gradient-to-b from-[#211A16] to-[#151210] text-[#FAF9F7] border-[#C2A773]/40'
          : 'bg-white border-[#C2A773]/35'
      }`}
    >
      {/* Muhurtham Sacred Golden Glow Vignette */}
      {isMuhurtham && (
        <div className="absolute inset-0 bg-radial-gradient from-[#D4AF37]/15 via-transparent to-transparent pointer-events-none" />
      )}

      {/* Reception Twilight Fairy Lights Ambient Bokeh */}
      {isReception && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-35">
          <div className="absolute top-4 left-1/4 w-32 h-32 rounded-full bg-[#E0B278]/20 blur-2xl animate-pulse" />
          <div className="absolute bottom-6 right-1/4 w-40 h-40 rounded-full bg-[#C2A773]/25 blur-3xl animate-pulse" />
        </div>
      )}

      <div className={`grid grid-cols-1 lg:grid-cols-12 items-center gap-0 ${isEven ? '' : 'lg:flex-row-reverse'}`}>
        {/* Event Image Container with Chapter-specific motion */}
        <div
          className={`relative lg:col-span-6 h-72 sm:h-96 lg:h-[460px] overflow-hidden ${
            isEven ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          {/* Oonjal Gentle Traditional Swing Container */}
          <div className={`w-full h-full ${isOonjal ? 'oonjal-swing-container' : ''}`}>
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
              <div
                className={`absolute inset-0 pointer-events-none ${
                  isReception
                    ? 'bg-gradient-to-t from-[#151210] via-black/20 to-transparent'
                    : 'bg-gradient-to-t from-black/55 via-transparent to-black/15'
                }`}
              />

              {/* Oonjal Traditional Garland Floral Border Hint */}
              {isOonjal && (
                <div className="absolute top-2 left-2 right-2 flex justify-between items-center pointer-events-none px-3 py-1 bg-black/40 backdrop-blur-sm rounded-full border border-[#D4AF37]/40">
                  <span className="text-[11px] font-cormorant tracking-widest text-[#FAF9F7] uppercase">
                    🌸 Traditional Oonjal Swing
                  </span>
                  <span className="text-xs text-[#E0B278]">❦</span>
                </div>
              )}

              {/* Kashi Yatra Journey Badge */}
              {isKashiYatra && (
                <div className="absolute top-2 right-2 pointer-events-none px-3 py-1 bg-black/50 backdrop-blur-sm rounded-full border border-[#C2A773]/40">
                  <span className="text-[11px] font-cormorant tracking-widest text-[#FAF9F7] uppercase">
                    ☂ Sacred Pilgrimage Tradition
                  </span>
                </div>
              )}

              {/* Muhurtham Holy Thaali Moment Highlight Badge */}
              {isMuhurtham && (
                <div className="absolute top-2 left-2 pointer-events-none px-3.5 py-1.5 bg-[#4A0E17]/85 backdrop-blur-md rounded-full border border-[#D4AF37] shadow-lg flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] animate-spin" style={{ animationDuration: '6s' }} />
                  <span className="text-xs font-cormorant font-bold tracking-widest text-[#FFF8E7] uppercase">
                    Auspicious Muhurtham • Thaali Kettu
                  </span>
                </div>
              )}

              {/* Date Badge on Mobile */}
              <div className="absolute bottom-4 left-4 lg:hidden">
                <span className="px-3.5 py-1.5 rounded-full bg-black/65 backdrop-blur-md text-[#FAF9F7] text-xs font-medium border border-white/20 shadow-md">
                  {event.date} • {event.time}
                </span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Event Storytelling & Logistics Content */}
        <div
          className={`p-6 sm:p-8 lg:p-12 lg:col-span-6 flex flex-col justify-between ${
            isEven ? 'lg:order-2' : 'lg:order-1'
          }`}
        >
          <div>
            {/* Chapter Header / Subtitle */}
            <div className="flex items-center gap-2 mb-2">
              <span className={`text-xs uppercase tracking-[0.25em] font-mono font-semibold ${
                isReception ? 'text-[#E0B278]' : 'text-[#8E7340]'
              }`}>
                Chapter 0{index + 1} • {event.subtitle}
              </span>
            </div>

            {/* Event Main Title */}
            <h3 className={`font-cinzel text-2xl sm:text-3xl lg:text-4xl font-semibold mb-3 tracking-wide ${
              isReception ? 'text-[#FAF9F7]' : 'text-[#252525]'
            }`}>
              {event.title}
            </h3>

            {/* Tamil / Spiritual Subtext if applicable */}
            {isMuhurtham && (
              <p className="font-tamil text-sm text-[#8E7340] mb-3 font-semibold">
                மாங்கல்யம் தந்துனானேன மம ஜீவன ஹேதுனா
              </p>
            )}

            {/* Date & Time Badges */}
            <div className="flex flex-wrap gap-2.5 my-4">
              <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium border ${
                isReception
                  ? 'bg-white/10 border-white/20 text-[#FAF9F7]'
                  : 'bg-[#FAF9F7] border-[#C2A773]/40 text-[#735B31]'
              }`}>
                <Calendar className="w-3.5 h-3.5 text-[#C2A773]" />
                <span>{event.date}</span>
              </div>
              <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium border ${
                isReception
                  ? 'bg-white/10 border-white/20 text-[#FAF9F7]'
                  : 'bg-[#FAF9F7] border-[#C2A773]/40 text-[#735B31]'
              }`}>
                <Clock className="w-3.5 h-3.5 text-[#C2A773]" />
                <span>{event.time}</span>
              </div>
              {event.secondaryTime && (
                <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium border ${
                  isReception
                    ? 'bg-white/10 border-white/20 text-[#FAF9F7]'
                    : 'bg-[#FAF9F7] border-[#C2A773]/40 text-[#735B31]'
                }`}>
                  <span>{event.secondaryTime}</span>
                </div>
              )}
            </div>

            {/* Description */}
            {event.description && (
              <p className={`font-garamond italic text-base sm:text-lg mb-6 leading-relaxed ${
                isReception ? 'text-[#D5C8B4]' : 'text-[#666666]'
              }`}>
                "{event.description}"
              </p>
            )}

            {/* Venue & Address */}
            <div className={`pt-4 border-t flex items-start gap-3 ${
              isReception ? 'border-white/15 text-[#FAF9F7]' : 'border-[#EBE5D8] text-[#252525]'
            }`}>
              <MapPin className="w-4 h-4 text-[#C2A773] flex-shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-sm sm:text-base font-cormorant tracking-wide">
                  {event.venueName}
                </p>
                <p className={`text-xs sm:text-sm leading-relaxed mt-0.5 ${
                  isReception ? 'text-[#A0988E]' : 'text-[#7A7A7A]'
                }`}>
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
              className={`inline-flex items-center gap-2.5 px-6 py-3 rounded-xl border text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-300 shadow-md group ${
                isReception
                  ? 'bg-[#E0B278] hover:bg-white text-[#211A16] border-[#E0B278]'
                  : isMuhurtham
                  ? 'bg-[#4A0E17] hover:bg-[#6B1D2F] text-[#FFFDF9] border-[#4A0E17]'
                  : 'bg-white hover:bg-[#C2A773] text-[#735B31] hover:text-white border-[#C2A773]'
              }`}
            >
              <Navigation className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
};
