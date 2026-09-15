import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, AlertCircle, Loader2, Send } from 'lucide-react';
import confetti from 'canvas-confetti';
import { submitRSVP, AttendanceStatus } from '../lib/rsvp';

export const RSVPSection: React.FC = () => {
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [attendance, setAttendance] = useState<AttendanceStatus>('Joyfully Attending');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await submitRSVP({
        name,
        whatsapp,
        attendance
      });

      setSuccessMessage(res.message);

      // Trigger celebratory confetti if attending!
      if (attendance === 'Joyfully Attending') {
        try {
          confetti({
            particleCount: 80,
            spread: 60,
            origin: { y: 0.7 },
            colors: ['#C2A773', '#E0B278', '#FAF9F7', '#D6BD81']
          });
        } catch (e) {
          // Canvas confetti ignore error
        }
      }
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unexpected error occurred. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setName('');
    setWhatsapp('');
    setAttendance('Joyfully Attending');
    setSuccessMessage(null);
    setError(null);
  };

  return (
    <section id="rsvp" className="py-16 md:py-24 px-4 bg-[#FAF9F7] relative">
      <div className="max-w-xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10"
        >
          <span className="font-arizonia text-2xl sm:text-3xl text-[#C2A773] block mb-1">
            Your Presence Matters
          </span>
          <h2 className="font-cinzel text-2xl sm:text-4xl text-[#252525] font-semibold tracking-wide uppercase">
            RSVP
          </h2>
          <div className="flex items-center justify-center gap-3 w-28 mx-auto mt-3 opacity-50">
            <div className="h-[1px] flex-1 bg-[#C2A773]" />
            <span className="text-[#C2A773] text-xs">❖</span>
            <div className="h-[1px] flex-1 bg-[#C2A773]" />
          </div>
          <p className="font-garamond italic text-sm sm:text-base text-[#7A7A7A] mt-2">
            Please let us know if you will be able to join our celebration.
          </p>
        </motion.div>

        {/* Card Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="bg-white p-6 sm:p-10 rounded-2xl shadow-card border border-[#C2A773]/30"
        >
          {successMessage ? (
            <div className="text-center py-6">
              <div className="w-14 h-14 rounded-full bg-[#C2A773]/15 text-[#C2A773] flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="font-cinzel text-xl sm:text-2xl text-[#252525] font-semibold mb-2">
                Response Received!
              </h3>
              <p className="font-garamond text-base sm:text-lg text-[#735B31] mb-6 leading-relaxed">
                {successMessage}
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="px-6 py-2.5 rounded-lg border border-[#C2A773] text-[#735B31] hover:bg-[#C2A773] hover:text-white text-xs uppercase tracking-wider transition-colors duration-200"
              >
                Submit Another Response
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="flex items-center gap-2 p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Guest Name */}
              <div>
                <label htmlFor="rsvp-name" className="block text-xs uppercase tracking-wider text-[#735B31] font-semibold mb-1.5 font-mono">
                  Guest Name *
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 rounded-lg border border-[#EBE5D8] focus:border-[#C2A773] focus:ring-1 focus:ring-[#C2A773] outline-none text-[#252525] text-sm sm:text-base transition-colors bg-[#FAF9F7]/60"
                />
              </div>

              {/* Guest WhatsApp Number */}
              <div>
                <label htmlFor="rsvp-whatsapp" className="block text-xs uppercase tracking-wider text-[#735B31] font-semibold mb-1.5 font-mono">
                  WhatsApp Number *
                </label>
                <input
                  id="rsvp-whatsapp"
                  type="tel"
                  required
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full px-4 py-3 rounded-lg border border-[#EBE5D8] focus:border-[#C2A773] focus:ring-1 focus:ring-[#C2A773] outline-none text-[#252525] text-sm sm:text-base transition-colors bg-[#FAF9F7]/60"
                />
              </div>

              {/* Attendance Options */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#735B31] font-semibold mb-2 font-mono">
                  Attendance *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label
                    className={`flex items-center gap-3 p-3.5 rounded-lg border cursor-pointer transition-all duration-200 ${
                      attendance === 'Joyfully Attending'
                        ? 'border-[#C2A773] bg-[#C2A773]/10 text-[#252525] font-medium shadow-sm'
                        : 'border-[#EBE5D8] bg-[#FAF9F7]/40 text-[#7A7A7A] hover:border-[#C2A773]/50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="attendance"
                      value="Joyfully Attending"
                      checked={attendance === 'Joyfully Attending'}
                      onChange={() => setAttendance('Joyfully Attending')}
                      className="accent-[#C2A773] w-4 h-4"
                    />
                    <span className="text-sm">Joyfully Attending</span>
                  </label>

                  <label
                    className={`flex items-center gap-3 p-3.5 rounded-lg border cursor-pointer transition-all duration-200 ${
                      attendance === 'Regretfully Declining'
                        ? 'border-[#C2A773] bg-[#C2A773]/10 text-[#252525] font-medium shadow-sm'
                        : 'border-[#EBE5D8] bg-[#FAF9F7]/40 text-[#7A7A7A] hover:border-[#C2A773]/50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="attendance"
                      value="Regretfully Declining"
                      checked={attendance === 'Regretfully Declining'}
                      onChange={() => setAttendance('Regretfully Declining')}
                      className="accent-[#C2A773] w-4 h-4"
                    />
                    <span className="text-sm">Regretfully Declining</span>
                  </label>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-lg bg-[#252525] hover:bg-[#C2A773] text-white font-medium text-sm sm:text-base uppercase tracking-wider transition-all duration-300 shadow-md group disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-[#C2A773]" />
                      <span>Submitting RSVP...</span>
                    </>
                  ) : (
                    <>
                      <span>Send RSVP</span>
                      <Send className="w-4 h-4 text-[#C2A773] group-hover:text-white transition-colors" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};
