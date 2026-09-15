import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Bell } from 'lucide-react';
import { weddingConfig } from '../config/wedding';
import { generateGoogleCalendarUrl } from '../lib/calendar';

export const ReminderSection: React.FC = () => {
  const { reminder } = weddingConfig;
  const calendarUrl = generateGoogleCalendarUrl(reminder.calendarEvent);

  return (
    <section className="py-20 md:py-28 px-4 bg-gradient-to-b from-[#FAF9F7] via-[#F4EFE5] to-[#FAF9F7] relative border-t border-[#C2A773]/20">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white/95 backdrop-blur-md p-10 sm:p-14 rounded-3xl shadow-xl border border-[#C2A773]/40 relative overflow-hidden wedding-card"
        >
          {/* Top Golden Bell Icon */}
          <div className="w-16 h-16 rounded-full bg-[#C2A773]/15 text-[#8E7340] flex items-center justify-center mx-auto mb-6 shadow-inner">
            <Bell className="w-8 h-8 text-[#C2A773] animate-pulse" />
          </div>

          <span className="font-arizonia text-3xl sm:text-4xl text-[#C2A773] block mb-2">
            Save The Date
          </span>

          <h2 className="font-cinzel text-2xl sm:text-4xl text-[#252525] font-semibold tracking-wide uppercase mb-4">
            {reminder.title}
          </h2>

          <p className="font-garamond italic text-base sm:text-lg text-[#735B31] mb-8 max-w-lg mx-auto leading-relaxed">
            {reminder.subtitle}
          </p>

          {/* Calendar Button */}
          <div className="mb-6">
            <a
              href={calendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-9 py-4 rounded-xl bg-[#252525] hover:bg-[#8E7340] text-white text-sm sm:text-base font-semibold uppercase tracking-widest transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-0.5 group"
            >
              <Calendar className="w-5 h-5 text-[#E0B278] group-hover:text-white transition-colors" />
              <span>Add to Google Calendar</span>
            </a>
          </div>

          <p className="font-garamond text-xs sm:text-sm text-[#7A7A7A] max-w-md mx-auto leading-relaxed">
            {reminder.instruction}
          </p>

          {/* Subtle Decorative Accents */}
          <div className="absolute -bottom-8 -right-8 w-28 h-28 rounded-full bg-[#C2A773]/10 pointer-events-none" />
          <div className="absolute -top-8 -left-8 w-28 h-28 rounded-full bg-[#C2A773]/10 pointer-events-none" />
        </motion.div>
      </div>
    </section>
  );
};
