import React from 'react';
import { Users, ShieldCheck, Award, Headphones } from 'lucide-react';
import { motion } from 'framer-motion';

export const Stats: React.FC = () => {
  const statsList = [
    {
      icon: Users,
      value: '5000+',
      label: 'Happy Customers',
    },
    {
      icon: ShieldCheck,
      value: '100%',
      label: 'Original Products',
    },
    {
      icon: Award,
      value: '50+',
      label: 'Top Brands',
    },
    {
      icon: Headphones,
      value: '24/7',
      label: 'Customer Support',
    },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="bg-navy-900 py-10 border-b border-navy-800 text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center">
          {statsList.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="flex flex-col items-center justify-center p-4 rounded-xl hover:bg-navy-850/60 transition-colors duration-200"
              >
                <div className="w-12 h-12 rounded-full bg-navy-800 border border-gold-500/30 flex items-center justify-center text-gold-400 mb-3 shadow-inner">
                  <Icon className="w-6 h-6 stroke-[1.8]" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs text-slate-300 font-medium mt-0.5">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
};
