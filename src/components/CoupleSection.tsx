import React from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../config/wedding';
import type { CouplePerson } from '../types/wedding';

export const CoupleSection: React.FC = () => {
  const { invocation, couple } = weddingConfig;
  const isGroomFirst = couple.order === 'groom-first';
  const firstPerson = isGroomFirst ? couple.groom : couple.bride;
  const secondPerson = isGroomFirst ? couple.bride : couple.groom;

  const renderPersonCard = (person: CouplePerson, slideX: number) => (
    <motion.div
      initial={{ opacity: 0, x: slideX }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="md:col-span-5 bg-[#25040B]/85 backdrop-blur-md p-8 sm:p-10 rounded-2xl shadow-2xl border border-[#D4AF37]/45 text-center relative wedding-card flex flex-col justify-between"
    >
      <div>
        <span className="text-sm uppercase tracking-[0.25em] text-[#D4AF37] font-semibold block mb-2 font-hindi">
          {person.marathiRole} • The {person.role}
        </span>
        <h3 className="font-hindi text-2xl sm:text-3xl text-[#FFFDF9] font-bold mb-1">
          {person.traditionalName}
        </h3>
        <p className="font-cinzel text-lg text-[#F7E2B5] tracking-wider mb-2">
          {person.name}
        </p>
        <div className="w-14 h-[1px] bg-[#D4AF37]/60 mx-auto my-3" />
        <div className="space-y-2 mt-4">
          <p className="font-hindi text-base sm:text-lg text-[#F5DEB3] leading-relaxed">
            {person.lineage}
          </p>
          {person.grandlineage && (
            <p className="font-hindi text-sm sm:text-base text-[#EAD2B2] leading-relaxed">
              {person.grandlineage}
            </p>
          )}
        </div>
      </div>

      <div className="pt-5 mt-5 border-t border-[#D4AF37]/25 space-y-1">
        <p className="font-cormorant italic text-xs sm:text-sm text-[#E0CFBD]">
          {person.englishLineage}
        </p>
        {person.englishGrandlineage && (
          <p className="font-cormorant italic text-xs text-[#C8B6A2]">
            {person.englishGrandlineage}
          </p>
        )}
      </div>
    </motion.div>
  );

  return (
    <section className="py-20 md:py-32 px-4 bg-transparent relative overflow-hidden">
      {/* Background Soft Gold Ambient Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#D4AF37]/8 blur-3xl pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto">
        {/* Family Blessings Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16 sm:mb-20"
        >
          <span className="font-arizonia text-3xl sm:text-4xl text-[#F7E2B5] block mb-2">
            {couple.subtitle}
          </span>
          <span className="font-hindi text-base sm:text-lg text-[#D4AF37] tracking-widest uppercase block mb-4 font-semibold">
            {couple.invitationHeading}
          </span>

          <p className="font-cormorant italic text-lg sm:text-xl md:text-2xl text-[#FFFDF9] mt-4 max-w-2xl mx-auto leading-relaxed drop-shadow-sm">
            {invocation.blessings.invitationNote}
          </p>

          {/* Decorative motif */}
          <div className="flex items-center justify-center gap-3 w-36 mx-auto mt-6 opacity-70">
            <div className="h-[1px] flex-1 bg-[#D4AF37]" />
            <span className="text-[#D4AF37] text-xs">❦</span>
            <div className="h-[1px] flex-1 bg-[#D4AF37]" />
          </div>
        </motion.div>

        {/* Couple Editorial Profile Cards */}
        <div className="grid grid-cols-1 md:grid-cols-11 gap-6 sm:gap-8 items-stretch max-w-4xl mx-auto">
          {renderPersonCard(firstPerson, -30)}

          {/* "With • आणि" Calligraphic Connector */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="md:col-span-1 flex flex-col items-center justify-center py-2"
          >
            <span className="font-arizonia text-3xl sm:text-4xl text-[#D4AF37]">
              &amp;
            </span>
            <span className="font-hindi text-xs text-[#E5C583] tracking-widest mt-0.5">
              आणि
            </span>
          </motion.div>

          {renderPersonCard(secondPerson, 30)}
        </div>
      </div>
    </section>
  );
};
