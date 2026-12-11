import React from 'react';
import { Smartphone, ShieldCheck, RefreshCw, PhoneCall } from 'lucide-react';
import { motion } from 'framer-motion';

export const Features: React.FC = () => {
  const featuresList = [
    {
      icon: Smartphone,
      title: 'Verified Stock',
      subtitle: '100% genuine new & used devices',
    },
    {
      icon: ShieldCheck,
      title: 'Clear PTA / JV Status',
      subtitle: 'PTA, JV, Non-PTA & CPID listed clearly',
    },
    {
      icon: RefreshCw,
      title: 'Live Inventory Sync',
      subtitle: 'Updated directly from our store',
    },
    {
      icon: PhoneCall,
      title: 'Direct Store Support',
      subtitle: 'Visit Rehma Center or call us',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 mb-12"
    >
      <div className="bg-white rounded-2xl shadow-luxury border border-slate-100 p-5 sm:p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-8 divide-y sm:divide-y-0 lg:divide-x divide-slate-100">
          {featuresList.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className={`flex items-center space-x-4 ${
                  index > 0 ? 'pt-4 sm:pt-0 lg:pl-6' : ''
                } group cursor-pointer`}
              >
                <div className="w-12 h-12 rounded-xl bg-slate-50 group-hover:bg-gold-50 border border-slate-200/80 group-hover:border-gold-300 flex items-center justify-center text-navy-900 group-hover:text-gold-600 transition-colors duration-250 flex-shrink-0">
                  <Icon className="w-6 h-6 stroke-[1.8]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-navy-900 group-hover:text-gold-600 transition-colors duration-250">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                    {item.subtitle}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};
