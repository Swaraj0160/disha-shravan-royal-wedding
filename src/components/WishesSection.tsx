import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { weddingConfig } from '../config/wedding';

export const WishesSection: React.FC = () => {
  const { wishes } = weddingConfig;
  const currentWish = wishes[0] || {
    name: 'समस्त माने व दळवी परिवार',
    message: 'May the sacred bond of Disha and Shravan be showered with eternal love, harmony, good health, and boundless prosperity. ॥ शुभमस्तु ॥'
  };

  return (
    <section className="py-20 md:py-32 px-4 bg-transparent relative overflow-hidden">
      <div className="max-w-4xl mx-auto text-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-14 sm:mb-20"
        >
          <span className="font-arizonia text-3xl sm:text-4xl text-[#F7E2B5] block mb-2">
            Warm Wishes &amp; Blessings
          </span>
          <h2 className="font-cinzel text-3xl sm:text-5xl text-[#FFFDF9] font-semibold tracking-wide uppercase drop-shadow-md">
            शुभाशीर्वाद
          </h2>
          <p className="font-cormorant text-sm sm:text-base text-[#D4AF37] mt-2 font-medium tracking-widest uppercase">
            Divine Blessings &amp; Well Wishes
          </p>
          <div className="flex items-center justify-center gap-3 w-32 mx-auto mt-4 opacity-70">
            <div className="h-[1px] flex-1 bg-[#D4AF37]" />
            <span className="text-[#D4AF37] text-xs">❦</span>
            <div className="h-[1px] flex-1 bg-[#D4AF37]" />
          </div>
        </motion.div>

        {/* Static Blessings Card */}
        <div className="relative px-2 sm:px-14 py-6">
          <div className="relative min-h-[220px] sm:min-h-[200px] flex items-center justify-center bg-[#25040B]/85 backdrop-blur-md p-8 sm:p-12 rounded-3xl shadow-2xl border border-[#D4AF37]/45">
            {/* Top Quote Icon */}
            <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-[#D4AF37] text-[#25040B] flex items-center justify-center shadow-lg border-2 border-[#FFF8E7]">
              <Quote className="w-5 h-5 fill-current" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-center justify-center max-w-2xl px-2"
            >
              <p className="font-garamond text-lg sm:text-xl md:text-2xl text-[#FFFDF9] italic leading-relaxed mb-6 font-normal">
                "{currentWish.message}"
              </p>
              <div className="w-10 h-[1px] bg-[#D4AF37]/60 mb-3" />
              <span className="font-hindi text-base sm:text-lg font-semibold text-[#D4AF37] tracking-wider">
                {currentWish.name}
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
