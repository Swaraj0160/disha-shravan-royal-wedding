import React from 'react';
import { motion } from 'framer-motion';
import { Heart, MessageCircle } from 'lucide-react';
import { weddingConfig } from '../config/wedding';

export const FamilyInvitationSection: React.FC = () => {
  const { familyInvitation, whatsappShare } = weddingConfig;

  return (
    <section className="py-20 md:py-32 px-4 bg-transparent relative overflow-hidden border-t border-[#D4AF37]/25">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Main Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#25040B]/85 backdrop-blur-md p-8 sm:p-14 rounded-3xl shadow-2xl border border-[#D4AF37]/45 text-center relative overflow-hidden"
        >
          {/* Subtle Heart Icon Top */}
          <div className="w-12 h-12 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#F7E2B5] flex items-center justify-center mx-auto mb-6 shadow-md">
            <Heart className="w-6 h-6 text-[#D4AF37] fill-[#D4AF37]/40" />
          </div>

          <span className="font-arizonia text-3xl sm:text-4xl text-[#F7E2B5] block mb-2">
            Warm Invitation
          </span>

          <h2 className="font-cinzel text-2xl sm:text-4xl text-[#FFFDF9] font-semibold tracking-wide uppercase mb-6">
            {familyInvitation.headline}
          </h2>

          <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mb-6" />

          {/* English Invitation Text */}
          <div className="space-y-3 max-w-2xl mx-auto mb-8">
            <p className="font-cormorant text-lg sm:text-xl text-[#F7E2B5] leading-relaxed font-medium">
              {familyInvitation.subtext}
            </p>
            <p className="font-cormorant italic text-base sm:text-lg text-[#F5DEB3] leading-relaxed">
              {familyInvitation.subtext2}
            </p>
          </div>

          {/* Marathi Warm Request */}
          <div className="my-8 py-5 px-6 rounded-2xl bg-[#1A0208]/85 border border-[#D4AF37]/30 max-w-2xl mx-auto">
            <p className="font-hindi text-base sm:text-lg md:text-xl text-[#FFF8E7] leading-relaxed font-semibold">
              {familyInvitation.marathiNote}
            </p>
          </div>

          {/* Inviters: आपले विनीत */}
          <div className="pt-6 border-t border-[#D4AF37]/30">
            <span className="font-hindi text-sm sm:text-base font-bold text-[#D4AF37] uppercase tracking-widest block mb-4">
              {familyInvitation.closingHeading}
            </span>

            <div className="space-y-2">
              {familyInvitation.inviters.map((inviter, idx) => (
                <p
                  key={idx}
                  className="font-hindi text-lg sm:text-xl md:text-2xl text-[#FFFDF9] font-semibold tracking-wide"
                >
                  {inviter}
                </p>
              ))}
            </div>

            {/* Traditional Closing Blessing */}
            <p className="font-hindi text-xl sm:text-2xl text-[#F7E2B5] font-bold mt-6 tracking-widest">
              {familyInvitation.traditionalClosing}
            </p>
          </div>

          {/* WhatsApp Direct Share Button */}
          <div className="mt-10 pt-6 border-t border-[#D4AF37]/25 flex flex-col items-center">
            <a
              href={whatsappShare.shareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-sm sm:text-base font-semibold tracking-wide shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
              <span>Share Invitation</span>
            </a>
            <span className="text-xs text-[#EAD2B2]/80 font-cormorant italic mt-2.5">
              Share our wedding invitation directly with family &amp; friends on WhatsApp
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
