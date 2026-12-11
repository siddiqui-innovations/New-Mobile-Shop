import React from 'react';
import { brandsData } from '../../data/brands';
import { motion } from 'framer-motion';

export const BrandStrip: React.FC = () => {
  return (
    <section id="brands-section" className="bg-navy-950 py-10 border-t border-b border-navy-800 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Continuous Slow Marquee Loop with Pause on Hover */}
        <div className="relative w-full overflow-hidden">
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: 'loop',
                duration: 35,
                ease: 'linear',
              },
            }}
            whileHover={{ animationPlayState: 'paused' }}
            className="flex items-center space-x-12 sm:space-x-20 whitespace-nowrap w-max"
          >
            {/* Repeat list twice to create seamless infinite loop */}
            {[...brandsData, ...brandsData].map((brand, idx) => (
              <div
                key={`${brand.id}-${idx}`}
                className="text-slate-300 hover:text-gold-400 font-extrabold text-lg sm:text-xl md:text-2xl tracking-widest uppercase transition-colors duration-200 cursor-pointer select-none py-2 inline-block"
                title={brand.tagline}
              >
                {brand.logoText}
              </div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
};
