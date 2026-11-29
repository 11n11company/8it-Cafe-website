import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, ArrowRight, Star, Sparkles } from 'lucide-react';
import { useCafe } from '../context/CafeContext';
import { BRAND_INFO, HERO_SLIDES } from '../data/coffeeData';

// High-resolution assets
import heroBgPlate from '../assets/hero_master_hd.jpg';
import beanLeft from '../assets/bean_left.png';
import beanRight from '../assets/bean_right.png';

export default function Hero() {
  const { activeSlide, setIsVideoOpen } = useCafe();
  const currentSlide = HERO_SLIDES[activeSlide] || HERO_SLIDES[0];

  const scrollToProducts = () => {
    const el = document.getElementById('products');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="snap-section relative w-full h-screen overflow-hidden bg-[#F3E2C4]"
    >
      {/* ==============================================================
          DESKTOP HERO (>= md): Fullscreen Photorealistic Plate (Cup, Splash, Beans, Curve)
          ============================================================== */}
      <div className="hidden md:block absolute inset-0 w-full h-full pointer-events-none select-none z-0">
        <img
          src={heroBgPlate}
          alt="8itcafe takeaway coffee cup with green lid and dynamic coffee splash"
          className="w-full h-full object-cover object-center"
          draggable="false"
        />
      </div>

      {/* Desktop Main Content Overlay (>= md) */}
      <div className="hidden md:block relative w-full h-full pointer-events-none z-10">
        {/* Giant Low-Opacity Watermark */}
        <div className="flex flex-col absolute right-[5%] xl:right-[6%] top-[8%] lg:top-[10%] select-none pointer-events-none z-0 leading-[0.80] font-heading font-black text-[180px] lg:text-[230px] xl:text-[270px] text-white/[0.07] tracking-tight">
          <span>Cof</span>
          <span>fee</span>
        </div>

        {/* Left Content */}
        <div className="absolute left-[5.5%] top-[24%] lg:top-[26%] w-[320px] lg:w-[340px] flex flex-col justify-start pointer-events-auto">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#003B29]">
              {BRAND_INFO.heroSubtitle}
            </span>
            <span className="text-sm font-bold text-[#003B29]">—</span>
          </div>

          <AnimatePresence mode="wait">
            <motion.h1
              key={currentSlide.id + 'title-desktop'}
              initial={{ opacity: 0.95, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="font-heading font-black text-[48px] lg:text-[56px] xl:text-[60px] leading-[0.93] tracking-[-0.035em] text-[#003B29] mb-4"
            >
              <span className="block">{currentSlide.title[0]}</span>
              <span className="block">{currentSlide.title[1]}</span>
            </motion.h1>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.p
              key={currentSlide.id + 'tagline-desktop'}
              initial={{ opacity: 0.95 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="text-[15.5px] font-semibold leading-[1.38] text-[#003B29] whitespace-pre-line mb-7"
            >
              {currentSlide.tagline}
            </motion.p>
          </AnimatePresence>

          <div>
            <button
              onClick={scrollToProducts}
              className="group inline-flex items-center bg-[#003B29] text-white rounded-full h-[44px] pl-6 pr-1.5 py-1 shadow-lg hover:bg-[#00271B] transition-all duration-300 cursor-pointer"
              aria-label="Explore our coffee menu"
            >
              <span className="text-[12px] font-extrabold tracking-[0.12em] uppercase mr-4">
                EXPLORE NOW
              </span>
              <span className="w-9 h-9 rounded-full bg-[#F5E5C9] text-[#003B29] flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1">
                <ArrowRight className="w-4 h-4 text-[#003B29]" strokeWidth={2.8} />
              </span>
            </button>
          </div>
        </div>

        {/* Right Controls */}
        <div className="pointer-events-auto">
          <button
            onClick={() => setIsVideoOpen(true)}
            className="absolute right-[4%] bottom-[14%] w-12 h-12 rounded-full border border-white/80 flex items-center justify-center text-white hover:bg-white/15 hover:scale-105 transition-all duration-300 cursor-pointer z-20"
            aria-label="Watch coffee extraction video"
          >
            <span className="absolute inset-[-4px] rounded-full border border-dashed border-white/30 animate-[spin_14s_linear_infinite]" />
            <Play className="w-4 h-4 ml-0.5 fill-white text-white" />
          </button>
        </div>
      </div>

      {/* ==============================================================
          MOBILE HERO (< md): Luxury Editorial, Balanced & High-Impact
          ============================================================== */}
      <div className="md:hidden relative w-full h-[100dvh] min-h-[660px] max-h-[920px] flex flex-col justify-between pt-20 sm:pt-24 pb-4 px-4 z-10 overflow-hidden bg-[#F4E4C8]">
        {/* Warm Cream Base Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#F5E6CC] via-[#F2DFBF] to-[#E8D1AE] pointer-events-none z-0" />

        {/* Ambient Top Glow */}
        <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full bg-[#D4A373]/25 blur-3xl pointer-events-none z-0" />

        {/* Giant Watermark "Coffee" in Background */}
        <div className="absolute right-[-10px] top-[26%] font-heading font-black text-[130px] leading-none text-[#003B29]/[0.04] select-none pointer-events-none z-0">
          Coffee
        </div>

        {/* Organic Curved Deep Forest Green Wave in Lower Half */}
        <div className="absolute bottom-0 inset-x-0 h-[48%] pointer-events-none z-0 overflow-hidden">
          <svg
            viewBox="0 0 1440 600"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full object-cover"
            preserveAspectRatio="none"
          >
            <path
              d="M0,180 C280,290 540,80 920,200 C1180,280 1340,140 1440,170 L1440,600 L0,600 Z"
              fill="url(#mobileGreenGrad)"
            />
            <defs>
              <linearGradient id="mobileGreenGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00432C" />
                <stop offset="35%" stopColor="#003523" />
                <stop offset="100%" stopColor="#001F15" />
              </linearGradient>
            </defs>
          </svg>

          {/* Subtle Grid texture inside the green wave */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255, 255, 255, 0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.15) 1px, transparent 1px)',
              backgroundSize: '36px 36px',
            }}
          />
        </div>

        {/* Top: Mobile Editorial Header + Paired Action Buttons */}
        <div className="relative z-10 flex flex-col items-center text-center max-w-full">
          {/* Subtitle Badge */}
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#003B29]/10 border border-[#003B29]/10 text-[#003B29] text-[10.5px] font-extrabold uppercase tracking-[0.16em] mb-2 shadow-xs backdrop-blur-xs">
            <span>{BRAND_INFO.heroSubtitle}</span>
            <span className="font-bold">—</span>
          </div>

          {/* Display Heading */}
          <h1 className="font-heading font-black text-[38px] xs:text-[44px] leading-[0.92] tracking-[-0.035em] text-[#003B29] mb-1.5">
            <span className="block">Premium</span>
            <span className="block text-[#004B32]">Coffee</span>
          </h1>

          {/* Editorial Tagline */}
          <p className="text-[13px] xs:text-[14px] font-semibold text-[#4A6455] max-w-[280px] leading-snug mb-4">
            Rich aroma. Bold flavor. A better you.
          </p>

          {/* Paired CTAs: Explore + Watch Video */}
          <div className="flex items-center gap-2.5 z-20">
            {/* Primary Explore Button */}
            <button
              onClick={scrollToProducts}
              className="inline-flex items-center bg-[#003B29] hover:bg-[#00271B] text-white rounded-full h-[42px] pl-5 pr-1.5 py-1 shadow-lg hover:shadow-xl transition-all cursor-pointer group active:scale-95"
            >
              <span className="text-[11px] font-extrabold tracking-[0.12em] uppercase mr-3">
                EXPLORE NOW
              </span>
              <span className="w-7 h-7 rounded-full bg-[#F5E5C9] text-[#003B29] flex items-center justify-center transition-transform group-hover:translate-x-1">
                <ArrowRight className="w-4 h-4 text-[#003B29]" strokeWidth={2.8} />
              </span>
            </button>

            {/* Watch Brewing Button */}
            <button
              onClick={() => setIsVideoOpen(true)}
              className="inline-flex items-center gap-2 bg-white/90 hover:bg-white text-[#003B29] border border-[#003B29]/15 rounded-full h-[42px] px-4 shadow-sm hover:shadow transition-all cursor-pointer active:scale-95 font-bold text-[11.5px]"
            >
              <span className="w-5 h-5 rounded-full bg-[#004B32] text-white flex items-center justify-center flex-shrink-0">
                <Play className="w-2.5 h-2.5 fill-white text-white ml-0.5" />
              </span>
              <span>Watch Video</span>
            </button>
          </div>
        </div>

        {/* Center / Lower: Hero Cup Stage with Floating Badges */}
        <div className="relative z-10 w-full flex-1 flex flex-col items-center justify-center -mt-2">
          {/* Main Floating 3D Cup */}
          <motion.div
            animate={{ y: [0, -9, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-full max-w-[320px] xs:max-w-[350px] flex items-center justify-center"
          >
            <img
              src="/hero_cup_isolated_2x.png"
              alt="8itcafe takeaway coffee cup with dynamic coffee splash and roasted beans"
              className="w-full h-auto max-h-[360px] object-contain drop-shadow-[0_24px_38px_rgba(0,0,0,0.42)] scale-110"
            />

            {/* Floating Roasted Bean (Left) */}
            <motion.img
              src={beanLeft}
              alt=""
              animate={{ y: [0, -10, 0], rotate: [0, 8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -left-2 top-[30%] w-8 h-8 object-contain drop-shadow-lg pointer-events-none"
            />

            {/* Floating Roasted Bean (Right) */}
            <motion.img
              src={beanRight}
              alt=""
              animate={{ y: [0, 10, 0], rotate: [0, -10, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="absolute -right-1 top-[36%] w-9 h-9 object-contain drop-shadow-lg pointer-events-none"
            />

            {/* Ambient Flying Coffee Beans */}
            <motion.img
              src={beanLeft}
              alt=""
              animate={{ y: [0, -12, 0], rotate: [-10, 8, -10] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -left-2 top-6 w-9 h-9 object-contain pointer-events-none drop-shadow-md z-10 opacity-90"
            />
            <motion.img
              src={beanRight}
              alt=""
              animate={{ y: [0, 10, 0], rotate: [8, -12, 8] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="absolute -right-1 bottom-10 w-8 h-8 object-contain pointer-events-none drop-shadow-md z-10 opacity-90"
            />

            {/* Floating Quality Badge (Left) */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
              className="absolute -left-1 sm:left-1 top-[42%] bg-white/90 backdrop-blur-md border border-[#003B29]/15 rounded-full px-2.5 py-1 shadow-lg flex items-center gap-1.5 pointer-events-none"
            >
              <Star className="w-3.5 h-3.5 fill-[#D4A373] text-[#D4A373]" />
              <span className="text-[10px] font-extrabold text-[#003B29] whitespace-nowrap">
                SCA 85+ Specialty
              </span>
            </motion.div>

            {/* Floating Terroir Badge (Right) */}
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              className="absolute -right-1 sm:right-1 bottom-[26%] bg-[#00271B]/90 backdrop-blur-md border border-white/20 text-[#F5E5C9] rounded-full px-2.5 py-1 shadow-lg flex items-center gap-1.5 pointer-events-none"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D4A373]" />
              <span className="text-[10px] font-extrabold whitespace-nowrap">
                204°C Micro Roast
              </span>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Minimal Footer Bar on the Dark Green Wave */}
        <div className="relative z-10 w-full flex items-center justify-between px-3 pt-1 text-white/70 text-[10.5px] font-semibold tracking-wide">
          <span className="italic opacity-85">"Ate It. Loved It. That's It."</span>
          <span className="flex items-center gap-1.5 opacity-80 uppercase tracking-widest text-[9.5px] font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4A373] animate-pulse" />
            <span>Kottakkal, KL</span>
          </span>
        </div>
      </div>
    </section>
  );
}
