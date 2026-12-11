import React from 'react';
import { useShop } from '../../context/ShopContext';
import { motion } from 'framer-motion';

export const Tabs: React.FC = () => {
  const { activeTab, setActiveTab } = useShop();

  const tabs = ['All', 'New', 'Used'];

  return (
    <div className="flex justify-center mb-8">
      <div className="inline-flex p-1 bg-slate-100/90 rounded-full border border-slate-200/70 shadow-inner">
        {tabs.map((tab) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative px-5 py-2 rounded-full text-xs font-bold transition-colors duration-200 cursor-pointer ${
                isActive ? 'text-white' : 'text-slate-600 hover:text-navy-900'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeTabPill"
                  className="absolute inset-0 bg-navy-900 rounded-full shadow-md z-0"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">{tab}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
