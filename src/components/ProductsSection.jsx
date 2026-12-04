import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useCafe } from '../context/CafeContext';

const CATEGORIES = [
  {
    id: 'rolls',
    title: 'Rolls',
    lines: ['Rolls'],
    img: '/categories/rolls.jpg',
    alt: 'Freshly grilled chicken tortilla rolls',
    gridClass:
      'lg:col-start-1 lg:row-start-1 h-[135px] sm:h-[180px] md:h-[200px] lg:h-[195px] xl:h-[215px]',
    labelPos: 'inset-y-0 left-4 sm:left-6 flex items-center',
  },
  {
    id: 'club-sandwich',
    title: 'Club Sandwich',
    lines: ['Club', 'Sandwich'],
    img: '/categories/club-sandwich.jpg',
    alt: 'Triple-decker toasted club sandwich',
    gridClass:
      'lg:col-start-2 lg:row-start-1 lg:row-span-2 h-[135px] sm:h-[180px] md:h-[200px] lg:h-full',
    labelPos:
      'inset-y-0 lg:inset-y-auto lg:top-10 left-4 sm:left-6 flex items-center lg:items-start',
  },
  {
    id: 'loaded-fries',
    title: 'Loaded Fries',
    lines: ['Loaded', 'Fries'],
    img: '/categories/loaded-fries.jpg',
    alt: 'Crispy loaded fries with melted cheese and toppings',
    gridClass:
      'lg:col-start-3 lg:row-start-1 h-[135px] sm:h-[180px] md:h-[200px] lg:h-[195px] xl:h-[215px]',
    labelPos: 'inset-y-0 left-4 sm:left-6 flex items-center',
  },
  {
    id: 'hot-beverages',
    title: 'Hot Beverages',
    lines: ['Hot', 'Beverages'],
    img: '/categories/hot-beverages.jpg',
    alt: 'Hot specialty latte in a forest-green cup',
    gridClass:
      'lg:col-start-1 lg:row-start-2 h-[135px] sm:h-[180px] md:h-[200px] lg:h-[195px] xl:h-[215px]',
    labelPos: 'inset-y-0 left-4 sm:left-6 flex items-center',
  },
  {
    id: 'cold-beverages',
    title: 'Cold Beverages',
    lines: ['Cold', 'Beverages'],
    img: '/categories/cold-beverages.jpg',
    alt: 'Iced caramel latte in a clear glass',
    gridClass:
      'lg:col-start-3 lg:row-start-2 h-[135px] sm:h-[180px] md:h-[200px] lg:h-[195px] xl:h-[215px]',
    labelPos: 'inset-y-0 left-4 sm:left-6 flex items-center',
  },
  {
    id: 'cakes',
    title: 'Cakes',
    lines: ['Cakes'],
    img: '/categories/cakes.jpg',
    alt: 'Rich layered chocolate fudge cake slice',
    gridClass:
      'lg:col-start-1 lg:row-start-3 h-[135px] sm:h-[180px] md:h-[200px] lg:h-[195px] xl:h-[215px]',
    labelPos: 'inset-y-0 left-4 sm:left-6 flex items-center',
  },
  {
    id: 'brownies',
    title: 'Brownies',
    lines: ['Brownies'],
    img: '/categories/brownies.jpg',
    alt: 'Fudgy chocolate brownies drizzled with ganache',
    gridClass:
      'lg:col-start-2 lg:row-start-3 h-[135px] sm:h-[180px] md:h-[200px] lg:h-[195px] xl:h-[215px]',
    labelPos: 'inset-y-0 left-4 sm:left-6 flex items-center',
  },
  {
    id: 'tiramisu',
    title: 'Tiramisu',
    lines: ['Tiramisu'],
    img: '/categories/tiramisu.jpg',
    alt: 'Classic layered Italian tiramisu in a glass',
    gridClass:
      'lg:col-start-3 lg:row-start-3 h-[135px] sm:h-[180px] md:h-[200px] lg:h-[195px] xl:h-[215px]',
    labelPos: 'inset-y-0 left-4 sm:left-6 flex items-center',
  },
];

export default function ProductsSection() {
  const { setIsMenuModalOpen, showToast } = useCafe();

  const handleCategoryClick = (category) => {
    setIsMenuModalOpen(true);
    if (showToast) {
      showToast(`Exploring ${category.title}`);
    }
  };

  return (
    <section
      id="products"
      className="relative w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-12 overflow-hidden bg-[#FDF1E3] text-[#003B29]"
    >
      {/* Soft Ambient Background Radiance */}
      <div className="absolute top-1/6 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-[#E8DAC8]/50 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[350px] h-[350px] rounded-full bg-[#D4A373]/10 blur-[90px] pointer-events-none" />

      <div className="max-w-[1220px] mx-auto w-full relative z-10">
        {/* Heading & Subtitle (Outfit Bold Uppercase Style) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-12 max-w-3xl mx-auto"
        >
          <h2 className="font-heading font-black text-3xl sm:text-5xl lg:text-[56px] text-[#003B29] leading-[0.96] tracking-tight uppercase mb-4">
            Cravings for Every Mood,{' '}
            <span className="block text-[#004B32]">The Best Served</span>
          </h2>

          <p className="text-[#566E61] text-xs sm:text-[14.5px] leading-relaxed max-w-lg mx-auto">
            Discover a wide variety of freshly prepared meals, refreshing beverages and irresistible desserts.
          </p>
        </motion.div>

        {/* Asymmetrical Masonry Category Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
          {CATEGORIES.map((category, idx) => (
            <motion.button
              key={category.id}
              type="button"
              onClick={() => handleCategoryClick(category)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className={`group relative w-full overflow-hidden rounded-[14px] sm:rounded-[18px] text-left cursor-pointer shadow-md hover:shadow-xl transition-shadow duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F4B24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF5EB] ${category.gridClass}`}
            >
              <img
                src={category.img}
                alt={category.alt}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                loading="lazy"
              />

              {/* Deep olive/forest-green gradient overlay for label contrast */}
              <div
                className="absolute inset-0 bg-gradient-to-r from-[#233516]/85 via-[#2C3F1C]/40 to-transparent pointer-events-none"
                aria-hidden="true"
              />

              {/* White Outfit bold category label */}
              <div className={`absolute z-10 pointer-events-none ${category.labelPos}`}>
                <span className="font-heading text-white font-black text-lg sm:text-2xl lg:text-[26px] leading-[1.08] tracking-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]">
                  {category.lines.map((line, lineIdx) => (
                    <span key={lineIdx} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Section CTA */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.25 }}
          className="mt-10 sm:mt-12 flex justify-center"
        >
          <button
            type="button"
            onClick={() => setIsMenuModalOpen(true)}
            className="inline-flex items-center gap-3 bg-[#003B29] hover:bg-[#00271B] text-white text-[13px] font-extrabold px-8 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer active:scale-95 group"
          >
            <span>Explore Full Menu</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              strokeWidth={2.5}
            />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
