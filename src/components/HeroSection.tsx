import React from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../config/wedding';
import { FloatingPetals } from './ui/FloatingPetals';
import { CinematicFrame } from './ui/CinematicFrame';

export const HeroSection: React.FC = () => {
  const { couple, invocation, dates } = weddingConfig;
  const isGroomFirst = couple.order === 'groom-first';
  const firstPerson = isGroomFirst ? couple.groom : couple.bride;
  const secondPerson = isGroomFirst ? couple.bride : couple.groom;

  return (
    <section className="relative min-h-[92vh] flex flex-col items-center justify-center pt-10 pb-20 md:pt-16 md:pb-28 px-4 overflow-hidden bg-transparent">
      {/* Floating Floral Petals */}
      <FloatingPetals count={16} className="opacity-60" />

      {/* Cinematic Film Grain & Texture Overlay */}
      <div className="absolute inset-0 cinematic-grain pointer-events-none opacity-30" />

      {/* Soft Ambient Gold Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-[#D4AF37]/15 blur-3xl pointer-events-none -z-10" />

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center">
        {/* 1. Divine Lord Ganesha Emblem */}
        <motion.div
          initial={{ opacity: 0, y: -15, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-3 flex flex-col items-center"
        >
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 flex items-center justify-center p-1.5">
            <img
              src="/assets/decorations/lord-ganesha.png"
              alt="Lord Ganesha"
              className="w-full h-full object-contain filter drop-shadow-[0_4px_12px_rgba(212,175,55,0.4)]"
            />
          </div>
        </motion.div>

        {/* 2. Divine Blessing */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mb-2"
        >
          <p className="font-hindi text-base sm:text-lg md:text-xl text-[#F7E2B5] font-semibold tracking-widest drop-shadow-sm">
            {couple.divineBlessing}
          </p>
        </motion.div>

        {/* 3. Invitation Heading */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.8 }}
          className="mb-4"
        >
          <h2 className="font-hindi text-xl sm:text-2xl md:text-3xl text-[#D4AF37] font-bold tracking-wider drop-shadow-sm">
            {couple.invitationHeading}
          </h2>
        </motion.div>

        {/* 4. Sacred Sanskrit Shloka */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.9 }}
          className="mb-5 max-w-2xl px-4"
        >
          <p className="font-hindi text-sm sm:text-base md:text-lg text-[#F7E2B5] font-medium leading-relaxed tracking-wider whitespace-pre-line drop-shadow-sm">
            {invocation.ganeshaMantra.sanskrit}
          </p>
          {invocation.ganeshaMantra.englishTransliteration && (
            <p className="mt-1.5 font-cormorant italic text-xs sm:text-sm text-[#EAD2B2] max-w-lg mx-auto">
              {invocation.ganeshaMantra.englishTransliteration}
            </p>
          )}
        </motion.div>

        {/* Golden Ornamental Flourish Line */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 0.8, scaleX: 1 }}
          transition={{ delay: 0.65, duration: 0.8 }}
          className="flex items-center gap-3 w-40 my-2"
        >
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#D4AF37]" />
          <span className="text-[#D4AF37] text-xs">❖</span>
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#D4AF37]" />
        </motion.div>

        {/* 5. Couple Names Section */}
        <div className="my-4 flex flex-col items-center">
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8, ease: 'easeOut' }}
            className="font-cormorant tracking-[0.28em] uppercase text-xs sm:text-sm md:text-base text-[#E5C583] font-semibold mb-3 block"
          >
            Together with our families
          </motion.span>

          {/* First Couple Name */}
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="font-cinzel text-4xl sm:text-5xl md:text-6xl text-[#FFFDF9] font-normal tracking-wide uppercase leading-tight drop-shadow-md"
          >
            {firstPerson.name}
          </motion.h1>

          {/* Amper & Calligraphic Connection */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="my-1 sm:my-2"
          >
            <span className="font-arizonia text-3xl sm:text-4xl md:text-5xl text-[#D4AF37] transform -rotate-3 block px-3">
              &amp;
            </span>
          </motion.div>

          {/* Second Couple Name */}
          <motion.h2
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.25, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="font-cinzel text-4xl sm:text-5xl md:text-6xl text-[#FFFDF9] font-normal tracking-wide uppercase leading-tight drop-shadow-md"
          >
            {secondPerson.name}
          </motion.h2>

          {/* Traditional Devanagari Identity */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="font-hindi text-base sm:text-lg text-[#F7E2B5] mt-2 font-medium"
          >
            {couple.traditionalTitle}
          </motion.p>

          {/* Subtitle */}
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.55, duration: 0.8 }}
            className="font-garamond italic text-base sm:text-lg md:text-xl text-[#F5DEB3] mt-2 block tracking-wide"
          >
            {couple.subtitle}
          </motion.span>
        </div>

        {/* Auspicious Date Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 0.8 }}
          className="mt-2 mb-10 flex flex-col items-center gap-1.5"
        >
          <div className="px-6 py-2 rounded-full border border-[#D4AF37]/50 bg-[#25040B]/75 backdrop-blur-md shadow-lg">
            <span className="font-cormorant text-base sm:text-lg text-[#FFF8E7] font-semibold tracking-wider">
              {dates.displayWeddingDate} • {dates.muhurat}
            </span>
          </div>
          <span className="font-hindi text-xs sm:text-sm text-[#D4AF37] tracking-wider">
            {dates.traditionalDate}
          </span>
        </motion.div>

        {/* 6. Approved Couple Portrait with Zoom-Settle Animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.85, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-md sm:max-w-lg mx-auto px-4"
        >
          <CinematicFrame aspectRatio="aspect-[1159/1357]">
            {/* Couple Photograph settling down from 1.12 to 1 */}
            <motion.div
              initial={{ scale: 1.12 }}
              animate={{ scale: 1 }}
              transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full overflow-hidden"
            >
              <picture>
                <source srcSet="/assets/images/couple-portrait.webp" type="image/webp" />
                <img
                  src={couple.heroImage}
                  alt={`${firstPerson.name} & ${secondPerson.name}`}
                  className="w-full h-full object-cover object-top transform hover:scale-105 transition-transform duration-1000 ease-out select-none"
                  loading="eager"
                />
              </picture>
            </motion.div>
          </CinematicFrame>
        </motion.div>
      </div>
    </section>
  );
};
