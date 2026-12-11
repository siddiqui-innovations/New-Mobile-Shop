import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Smartphone, Tablet, Headphones } from 'lucide-react';
import { categoriesData } from '../../data/categories';
import { useShop } from '../../context/ShopContext';
import { motion } from 'framer-motion';

export const CategorySlider: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const { selectedCategory, setSelectedCategory, categoryCounts } = useShop();

  const iconMap: Record<string, React.ElementType> = {
    Smartphone,
    Tablet,
    Headphones,
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -320 : 320;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const handleCategoryClick = (categoryName: string) => {
    if (selectedCategory === categoryName) {
      setSelectedCategory('All Categories');
    } else {
      setSelectedCategory(categoryName);
      const el = document.getElementById('featured-products');
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.section
      id="category-slider"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      {/* Section Title */}
      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-900 tracking-tight uppercase">
          SHOP BY CATEGORY
        </h2>
        <div className="w-12 h-1 bg-gold-500 mx-auto mt-2 rounded-full" />
      </div>

      {/* Slider Container with Left & Right Arrow Buttons */}
      <div className="relative group/slider">
        
        {/* Left Arrow Button */}
        <button
          onClick={() => scroll('left')}
          className="absolute left-1 sm:-left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white shadow-lg border border-slate-200 text-navy-900 hover:text-gold-600 hover:border-gold-400 flex items-center justify-center transition-all duration-200 opacity-90 hover:opacity-100 hover:scale-110 active:scale-95 focus:outline-none"
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
        </button>

        {/* Scrollable Track */}
        <div
          ref={scrollContainerRef}
          className="flex justify-start md:justify-center space-x-4 sm:space-x-6 overflow-x-auto no-scrollbar py-4 px-2 scroll-smooth"
        >
          {categoriesData.map((category) => {
            const isSelected = selectedCategory === category.name;
            const Icon = iconMap[category.iconName] || Smartphone;

            return (
              <motion.div
                key={category.id}
                onClick={() => handleCategoryClick(category.name)}
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className={`flex-none w-36 sm:w-44 rounded-2xl p-4 text-center cursor-pointer transition-shadow duration-250 border ${
                  isSelected
                    ? 'border-gold-500 bg-gold-50/40 shadow-gold-glow'
                    : 'border-slate-200/70 bg-slate-50 hover:bg-white shadow-sm hover:shadow-luxury hover:border-gold-300'
                } group/card`}
              >
                {/* Image / Icon Box */}
                <div className="w-24 h-24 sm:w-28 sm:h-28 mx-auto mb-3 rounded-xl overflow-hidden bg-white p-2 flex items-center justify-center relative shadow-inner border border-slate-100">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover rounded-lg"
                    loading="lazy"
                  />
                  <div className="absolute bottom-1 right-1 bg-navy-900 text-white p-1 rounded-md shadow group-hover/card:scale-108 transition-transform duration-250">
                    <Icon className="w-3.5 h-3.5 text-gold-400" />
                  </div>
                </div>

                {/* Name & Live Count */}
                <h3
                  className={`text-xs sm:text-sm font-bold tracking-tight transition-colors duration-200 ${
                    isSelected ? 'text-gold-600' : 'text-navy-900 group-hover/card:text-gold-600'
                  }`}
                >
                  {category.name}
                </h3>
                <p className="text-[11px] text-slate-500 mt-0.5 font-medium">
                  {categoryCounts[category.name] ?? 0} in stock
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Right Arrow Button */}
        <button
          onClick={() => scroll('right')}
          className="absolute right-1 sm:-right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white shadow-lg border border-slate-200 text-navy-900 hover:text-gold-600 hover:border-gold-400 flex items-center justify-center transition-all duration-200 opacity-90 hover:opacity-100 hover:scale-110 active:scale-95 focus:outline-none"
          aria-label="Scroll right"
        >
          <ChevronRight className="w-5 h-5 stroke-[2.5]" />
        </button>

      </div>
    </motion.section>
  );
};
