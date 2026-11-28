import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Coffee, Clock, Heart } from 'lucide-react';
import { useCafe } from '../context/CafeContext';

export default function FullMenuModal() {
  const { isMenuModalOpen, setIsMenuModalOpen } = useCafe();

  if (!isMenuModalOpen) return null;

  const upcomingCategories = [
    {
      icon: Coffee,
      title: 'Espresso Bar',
      desc: 'Specialty double shots, cortados & silky Spanish lattes',
    },
    {
      icon: Sparkles,
      title: 'Cold Bar & Signatures',
      desc: 'Iced matchas, cold-steep brews & refreshing fruit blends',
    },
    {
      icon: Clock,
      title: 'Slow Bar & Pour-Over',
      desc: 'Single-origin beans, V60 extraction & artisan roasts',
    },
    {
      icon: Heart,
      title: 'Fresh Bakes & Treats',
      desc: 'Warm flaky croissants, cookies & pairing delights',
    },
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsMenuModalOpen(false)}
          className="absolute inset-0 bg-[#002F20]/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-xl bg-[#FFF5E6] rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-[#003B29]/15"
        >
          {/* Header */}
          <div className="px-6 py-4.5 border-b border-[#003B29]/10 bg-[#F8EBD8] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#004B32] animate-pulse" />
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#004B32]">
                8itcafe Menu
              </span>
            </div>
            <button
              onClick={() => setIsMenuModalOpen(false)}
              className="p-2 rounded-full hover:bg-[#003B29]/10 text-[#003B29] transition-colors cursor-pointer"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Body: Coming Soon */}
          <div className="p-6 sm:p-8 flex flex-col items-center text-center">
            {/* Animated Icon Badge */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.3 }}
              className="w-16 h-16 rounded-3xl bg-[#004B32] text-[#F5E5C9] flex items-center justify-center shadow-lg shadow-[#004B32]/20 mb-5 relative"
            >
              <Coffee className="w-8 h-8" />
              <span className="absolute -top-1 -right-1 flex h-4 w-4">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4A373] opacity-75" />
                <span className="relative inline-flex rounded-full h-4 w-4 bg-[#D4A373]" />
              </span>
            </motion.div>

            {/* Badge */}
            <span className="inline-block text-[11px] font-extrabold uppercase tracking-widest px-3.5 py-1 rounded-full bg-[#004B32]/10 text-[#004B32] mb-3">
              Curating Our Menu
            </span>

            {/* Title */}
            <h3 className="font-heading font-black text-2xl sm:text-3xl text-[#003B29] tracking-tight leading-tight mb-3">
              Something Delicious Is Brewing!
            </h3>

            {/* Subtitle */}
            <p className="text-[#566E61] text-xs sm:text-sm leading-relaxed max-w-md mb-6">
              We are currently fine-tuning our signature recipes, tasting single-origin roasts, and finalizing the official 8it menu. Stay tuned — it will be launching very soon!
            </p>

            {/* Upcoming Categories Preview */}
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6 text-left">
              {upcomingCategories.map((cat, idx) => {
                const Icon = cat.icon;
                return (
                  <div
                    key={idx}
                    className="p-3 rounded-2xl bg-[#FCF8F2] border border-[#003B29]/10 flex items-start gap-3"
                  >
                    <div className="w-8 h-8 rounded-xl bg-[#004B32]/10 text-[#004B32] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-heading font-black text-xs text-[#003B29] block">
                        {cat.title}
                      </span>
                      <span className="text-[11px] text-[#566E61] leading-tight block mt-0.5">
                        {cat.desc}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Action CTA */}
            <button
              onClick={() => setIsMenuModalOpen(false)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#003B29] hover:bg-[#00271B] text-white text-xs sm:text-[13px] font-extrabold px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer active:scale-95"
            >
              <span>Got It, See You Soon!</span>
            </button>
          </div>

          {/* Modal Footer */}
          <div className="px-6 py-3 bg-[#F8EBD8] border-t border-[#003B29]/10 text-center text-[11px] text-[#566E61]">
            <span>Ate It. Loved It. That's It. — 8itcafe</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
