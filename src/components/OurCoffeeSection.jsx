import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function OurCoffeeSection() {
  const handleVisitClick = () => {
    const target = document.getElementById('franchise');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="coffee"
      className="snap-section relative w-full min-h-screen lg:h-screen lg:max-h-screen bg-[#002418] text-white flex flex-col justify-center px-4 sm:px-8 lg:px-12 xl:px-16 py-16 lg:py-10 overflow-hidden isolate"
      style={{
        backgroundImage: `
          radial-gradient(circle at 18% 20%, rgba(198, 146, 85, 0.18), transparent 30%),
          radial-gradient(circle at 82% 80%, rgba(0, 75, 50, 0.35), transparent 35%),
          linear-gradient(155deg, #001A11 0%, #002C1E 45%, #003B29 100%)
        `,
      }}
    >
      {/* Decorative Grid Overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-15 z-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.08) 1px, transparent 1px)
          `,
          backgroundSize: '54px 54px',
          maskImage: 'linear-gradient(to bottom, transparent, #000 20%, #000 80%, transparent)',
        }}
      />
      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center">
          {/* Left Column: Editorial Heading, Description & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '150px' }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 flex flex-col justify-center"
          >
            {/* Bold Uppercase Display Heading (Outfit font-heading pattern) */}
            <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-[44px] xl:text-[50px] text-[#FBF6EC] tracking-tight leading-[0.98] uppercase mb-5">
              <span className="block">We Value Your</span>
              <span className="block">Comfort, Chits &amp; Chats</span>
              <span className="block">
                and{' '}
                <span className="text-[#E2B368]">Experience.</span>
              </span>
            </h2>

            {/* Supporting Paragraph */}
            <p className="text-[#FBF6EC]/75 text-sm sm:text-[15px] leading-relaxed mb-8 max-w-md">
              A welcoming space to unwind, catch up with friends, enjoy great food
              and experience the warmth of 8it Cafe.
            </p>

            {/* Visit Our Cafe Pill CTA */}
            <div>
              <button
                type="button"
                onClick={handleVisitClick}
                className="inline-flex items-center gap-3 bg-[#FAF3E6] hover:bg-white text-[#002B1D] text-xs sm:text-[13px] font-bold px-7 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer active:scale-95 group"
              >
                <span>Visit Our Cafe</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={2}
                />
              </button>
            </div>
          </motion.div>

          {/* Right Column: 4-Photo Overlapping Cafe Collage */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '150px' }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="lg:col-span-7 relative flex items-center justify-center"
          >
            <div className="relative w-full max-w-[680px] aspect-[4/3] sm:aspect-[16/11]">
              {/* 1. Main Wide Exterior Photo */}
              <div className="absolute top-[7%] left-[3%] w-[72%] h-[68%] rounded-2xl sm:rounded-[22px] overflow-hidden border-2 border-[#FAF3E6]/90 shadow-[0_24px_55px_rgba(0,0,0,0.5)] bg-[#002418] z-10">
                <img
                  src="/cafe/cafe-exterior-wide.jpg"
                  alt="Warmly lit 8it Cafe exterior with greenery and outdoor seating"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* 2. Top-Right Cozy Interior Lounge Photo */}
              <div className="absolute top-0 right-[2%] w-[38%] h-[42%] rounded-2xl sm:rounded-[20px] overflow-hidden border-2 border-[#FAF3E6]/90 shadow-[0_20px_45px_rgba(0,0,0,0.55)] bg-[#002418] z-20">
                <img
                  src="/cafe/cafe-interior-lounge.jpg"
                  alt="Cozy wooden interior with woven rattan pendant lights"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* 3. Bottom-Left Glass Entrance & Seating Photo */}
              <div className="absolute bottom-[4%] left-0 w-[38%] h-[34%] rounded-2xl sm:rounded-[20px] overflow-hidden border-2 border-[#FAF3E6]/90 shadow-[0_20px_45px_rgba(0,0,0,0.55)] bg-[#002418] z-20">
                <img
                  src="/cafe/cafe-entrance-seating.jpg"
                  alt="8it Cafe glass entrance and outdoor seating at dusk"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* 4. Bottom-Right Outdoor Candlelit Table Photo */}
              <div className="absolute bottom-[6%] right-[3%] w-[46%] h-[40%] rounded-2xl sm:rounded-[20px] overflow-hidden border-2 border-[#FAF3E6]/90 shadow-[0_24px_55px_rgba(0,0,0,0.6)] bg-[#002418] z-30">
                <img
                  src="/cafe/cafe-outdoor-table.jpg"
                  alt="Candlelit outdoor bistro table surrounded by tropical greenery"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
