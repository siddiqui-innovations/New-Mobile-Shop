import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ChevronRight, ShieldCheck, Award, Truck } from 'lucide-react';

export const HeroBanner: React.FC = () => {
  const handleShopNow = () => {
    const el = document.getElementById('featured-products');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <section className="relative bg-[#090d16] text-white overflow-hidden min-h-[580px] lg:min-h-[660px] flex items-center pt-8 pb-20 border-b border-navy-800/80">
      
      {/* Background Ambient Glows */}
      <motion.div
        animate={{
          opacity: [0.25, 0.45, 0.25],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-gold-500/10 rounded-full blur-3xl pointer-events-none"
      />

      {/* Hero Showcase Image seamlessly integrated into the background right */}
      <div className="absolute inset-y-0 right-0 w-full lg:w-[60%] z-0 pointer-events-none overflow-hidden">
        {/* Gradient fade mask on the left edge so hero.png blends 100% seamlessly */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#090d16] via-[#090d16]/40 to-transparent z-10 hidden lg:block w-1/3" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090d16] via-transparent to-[#090d16]/50 z-10 lg:hidden" />
        
        <motion.img
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          src="/hero.png"
          alt="Unity Mobiles Hero Showcase"
          className="w-full h-full object-cover object-right-bottom lg:object-right opacity-90 lg:opacity-100"
        />
      </div>

      {/* Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Typography Column (Spans 7 cols on desktop to give ample room) */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left pt-6 lg:pt-0">
            
            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
              className="space-y-2"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
                LIVE IN-STOCK <br />
                <span className="text-gradient-gold block mt-1 drop-shadow-lg">
                  MOBILES & TECH
                </span>
              </h1>

              <p className="text-slate-300 text-sm sm:text-base max-w-lg mx-auto lg:mx-0 font-normal leading-relaxed pt-2">
                Browse real-time availability of new and used smartphones, tablets, and accessories directly from our store inventory.
              </p>
            </motion.div>

            {/* 3 Trust Features */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-wrap justify-center lg:justify-start gap-x-6 gap-y-3 pt-2"
            >
              <motion.div variants={itemVariants} className="flex items-center space-x-2 text-xs sm:text-sm font-semibold text-slate-200">
                <CheckCircle2 className="w-4.5 h-4.5 text-gold-400 flex-shrink-0" />
                <span>PTA / JV Verified Stock</span>
              </motion.div>

              <motion.div variants={itemVariants} className="flex items-center space-x-2 text-xs sm:text-sm font-semibold text-slate-200">
                <CheckCircle2 className="w-4.5 h-4.5 text-gold-400 flex-shrink-0" />
                <span>New & Used Devices</span>
              </motion.div>

              <motion.div variants={itemVariants} className="flex items-center space-x-2 text-xs sm:text-sm font-semibold text-slate-200">
                <CheckCircle2 className="w-4.5 h-4.5 text-gold-400 flex-shrink-0" />
                <span>Live Store Availability</span>
              </motion.div>
            </motion.div>

            {/* Browse CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
              className="pt-4"
            >
              <motion.button
                onClick={handleShopNow}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="inline-flex items-center space-x-3 bg-gradient-gold hover:bg-gradient-gold-hover text-navy-950 font-extrabold text-sm px-8 py-4 rounded-md shadow-xl shadow-gold-500/20 hover:shadow-gold-500/40 group cursor-pointer"
              >
                <span>BROWSE INVENTORY</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-200" />
              </motion.button>
            </motion.div>

          </div>

          {/* Spacer for desktop layout balance */}
          <div className="hidden lg:block lg:col-span-5" />

        </div>
      </div>
    </section>
  );
};
