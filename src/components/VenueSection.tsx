import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation } from 'lucide-react';
import { weddingConfig } from '../config/wedding';

export const VenueSection: React.FC = () => {
  const { venues } = weddingConfig;

  return (
    <section className="py-20 md:py-32 px-4 bg-gradient-to-b from-[#FAF9F7] via-[#F6F2EB] to-[#FAF9F7] relative">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 sm:mb-20"
        >
          <span className="font-arizonia text-3xl sm:text-4xl text-[#C2A773] block mb-2">
            Where Love Meets
          </span>
          <h2 className="font-cinzel text-3xl sm:text-5xl text-[#252525] font-semibold tracking-wide uppercase">
            Wedding Venues
          </h2>
          <p className="font-tamil text-sm text-[#8E7340] mt-2 font-medium">
            திருமண மண்டப முகவரி
          </p>
          <div className="flex items-center justify-center gap-3 w-32 mx-auto mt-4 opacity-50">
            <div className="h-[1px] flex-1 bg-[#C2A773]" />
            <span className="text-[#C2A773] text-xs">❖</span>
            <div className="h-[1px] flex-1 bg-[#C2A773]" />
          </div>
        </motion.div>

        {/* Venue Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {venues.map((venue, idx) => (
            <motion.div
              key={venue.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.8 }}
              className="bg-white/95 backdrop-blur-sm p-8 sm:p-10 rounded-3xl shadow-card border border-[#C2A773]/35 flex flex-col justify-between wedding-card group"
            >
              <div>
                <span className="text-xs uppercase tracking-[0.25em] font-mono text-[#8E7340] font-semibold block mb-2">
                  {venue.type}
                </span>
                <h3 className="font-cinzel text-2xl sm:text-3xl text-[#252525] font-semibold mb-3">
                  {venue.name}
                </h3>
                <div className="flex items-start gap-3 text-[#7A7A7A] mt-5 mb-8">
                  <MapPin className="w-5 h-5 text-[#C2A773] flex-shrink-0 mt-0.5" />
                  <p className="font-garamond text-base sm:text-lg leading-relaxed text-[#252525]">
                    {venue.address}
                  </p>
                </div>
              </div>

              <div>
                <a
                  href={venue.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-xl border border-[#C2A773] bg-[#FAF9F7] hover:bg-[#8E7340] text-[#735B31] hover:text-white text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-300 shadow-sm group"
                >
                  <Navigation className="w-4 h-4 text-[#C2A773] group-hover:text-white transition-colors" />
                  <span>Open in Google Maps</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
