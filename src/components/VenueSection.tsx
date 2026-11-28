import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, ExternalLink, Copy, Check } from 'lucide-react';
import { weddingConfig } from '../config/wedding';

export const VenueSection: React.FC = () => {
  const { venues } = weddingConfig;
  const venue = venues[0];
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = () => {
    if (!venue) return;
    navigator.clipboard.writeText(venue.address).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }).catch((err) => {
      console.warn('Failed to copy address:', err);
    });
  };

  return (
    <section className="py-20 md:py-32 px-4 bg-transparent relative">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 sm:mb-20"
        >
          <span className="font-arizonia text-3xl sm:text-4xl text-[#F7E2B5] block mb-2">
            Where Love Meets
          </span>
          <h2 className="font-hindi text-3xl sm:text-5xl text-[#FFFDF9] font-bold tracking-wide uppercase">
            विवाहस्थळ
          </h2>
          <p className="font-cinzel text-sm sm:text-base text-[#D4AF37] mt-2 font-medium tracking-widest uppercase">
            Wedding Venue &amp; Directions
          </p>
          <div className="flex items-center justify-center gap-3 w-32 mx-auto mt-4 opacity-60">
            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#D4AF37]" />
            <span className="text-[#D4AF37] text-xs">❖</span>
            <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#D4AF37]" />
          </div>
        </motion.div>

        {/* Venue Card */}
        {venue && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto bg-[#25040B]/85 backdrop-blur-md p-8 sm:p-12 rounded-3xl shadow-2xl border border-[#D4AF37]/45 relative overflow-hidden transition-all duration-300 hover:border-[#D4AF37]/80"
          >
            {/* Corner filigree */}
            <div className="absolute top-2 left-2 text-[#D4AF37]/30 text-xs select-none">✦</div>
            <div className="absolute top-2 right-2 text-[#D4AF37]/30 text-xs select-none">✦</div>
            <div className="absolute bottom-2 left-2 text-[#D4AF37]/30 text-xs select-none">✦</div>
            <div className="absolute bottom-2 right-2 text-[#D4AF37]/30 text-xs select-none">✦</div>

            <div className="text-center sm:text-left mb-6">
              <span className="text-xs uppercase tracking-[0.25em] font-mono text-[#D4AF37] font-semibold block mb-2">
                {venue.type}
              </span>
              <h3 className="font-cinzel text-2xl sm:text-4xl text-[#FFFDF9] font-bold mb-2">
                {venue.name}
              </h3>
              <p className="font-cormorant italic text-sm text-[#F7E2B5]/90 mb-4">
                (Lemon Tree Hotel, Mira Road / Vasai)
              </p>

              <div className="flex items-start gap-3 mt-4 mb-6">
                <MapPin className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-1" />
                <p className="font-garamond text-base sm:text-lg leading-relaxed text-[#F5E6CC]">
                  {venue.address}
                </p>
              </div>
            </div>

            {/* Embedded Responsive Google Map */}
            <div className="w-full h-64 sm:h-80 rounded-2xl overflow-hidden border border-[#D4AF37]/40 shadow-inner mb-8 bg-[#180206]">
              <iframe
                title="Lemon Tree Hotel Vasai Location Map"
                src="https://maps.google.com/maps?q=19.3122856,72.8978805&amp;t=&amp;z=15&amp;ie=UTF8&amp;iwloc=&amp;output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Interactive Navigation Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <a
                href={venue.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl border border-[#D4AF37]/50 bg-gradient-to-r from-[#D4AF37] via-[#E5C365] to-[#B38D28] hover:from-[#E5C365] hover:to-[#D4AF37] text-[#1E0308] font-bold text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 shadow-xl group hover:shadow-2xl transform hover:-translate-y-0.5"
              >
                <Navigation className="w-4 h-4 text-[#1E0308] group-hover:scale-110 transition-transform" />
                <span>Get Directions</span>
              </a>

              {venue.viewMapUrl && (
                <a
                  href={venue.viewMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl border border-[#D4AF37]/40 bg-[#1a0207]/80 hover:bg-[#2e050f] text-[#F7E2B5] font-semibold text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 shadow-md"
                >
                  <ExternalLink className="w-4 h-4 text-[#D4AF37]" />
                  <span>View on Map</span>
                </a>
              )}

              <button
                type="button"
                onClick={handleCopyAddress}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl border border-[#D4AF37]/40 bg-[#1a0207]/80 hover:bg-[#2e050f] text-[#F7E2B5] font-semibold text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 shadow-md"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-300">Address Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#D4AF37]" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};
