import React, { useState } from 'react';
import { Menu, PhoneCall, ChevronDown } from 'lucide-react';
import { categoriesData } from '../../data/categories';
import { useShop } from '../../context/ShopContext';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar: React.FC = () => {
  const [activeLink, setActiveLink] = useState('Home');
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
  const { setSelectedCategory, setActiveTab, categoryCounts } = useShop();

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Shop', href: '#featured-products' },
    { name: 'Brands', href: '#brands-section' },
    { name: 'New Stock', href: '#featured-products' },
    { name: 'Used Devices', href: '#featured-products' },
    { name: 'About Us', href: '#footer-section' },
    { name: 'Contact Us', href: '#footer-section' },
  ];

  const handleNavClick = (linkName: string, href: string) => {
    setActiveLink(linkName);
    if (linkName === 'New Stock') {
      setActiveTab('New');
      const el = document.getElementById('featured-products');
      el?.scrollIntoView({ behavior: 'smooth' });
    } else if (linkName === 'Used Devices') {
      setActiveTab('Used');
      const el = document.getElementById('featured-products');
      el?.scrollIntoView({ behavior: 'smooth' });
    } else if (href.startsWith('#')) {
      const el = document.querySelector(href);
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="bg-white border-b border-slate-200 hidden lg:block shadow-sm relative z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          
          {/* Left: "Shop By Categories" Trigger Button */}
          <div className="relative">
            <button
              onClick={() => setIsCategoryDropdownOpen(!isCategoryDropdownOpen)}
              className="bg-navy-900 hover:bg-navy-850 text-white text-xs font-bold px-5 py-3 rounded-t-md flex items-center space-x-3 transition-colors duration-200 shadow-md"
            >
              <Menu className="w-4 h-4 text-gold-500" />
              <span>Shop By Categories</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-gold-500 transition-transform duration-250 ${
                  isCategoryDropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {/* Categories Flyout Menu */}
            <AnimatePresence>
              {isCategoryDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.2 }}
                  onMouseLeave={() => setIsCategoryDropdownOpen(false)}
                  className="absolute left-0 top-full w-64 bg-white rounded-b-lg shadow-2xl border border-slate-100 py-2 z-50"
                >
                  {categoriesData.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setSelectedCategory(cat.name);
                        setIsCategoryDropdownOpen(false);
                        const el = document.getElementById('category-slider');
                        el?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="w-full flex items-center justify-between px-4 py-2.5 text-xs text-slate-700 hover:bg-gold-50 hover:text-navy-900 transition-colors duration-150 font-medium text-left"
                    >
                      <span>{cat.name}</span>
                      <span className="text-[10px] text-slate-400 font-mono">({categoryCounts[cat.name] ?? 0})</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Center Links with Underline Growing from Center */}
          <div className="flex items-center space-x-8 text-xs font-semibold text-slate-700">
            {navLinks.map((link) => {
              const isActive = activeLink === link.name;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.name, link.href);
                  }}
                  className={`relative py-3 group cursor-pointer transition-colors duration-200 ${
                    isActive ? 'text-navy-900 font-bold' : 'text-slate-700 hover:text-navy-900'
                  }`}
                >
                  {link.name}
                  
                  {/* Underline expanding from center */}
                  <span
                    className={`absolute bottom-0 left-0 w-full h-[2px] bg-gold-500 rounded-full transform origin-center transition-transform duration-250 ease-out ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </div>

          {/* Right: Phone Hotline */}
          <div className="flex items-center space-x-2 font-bold text-xs">
            <PhoneCall className="w-4 h-4 text-gold-500" />
            <a
              href="tel:03116126344"
              className="text-gold-600 hover:text-gold-700 tracking-wide font-sans text-sm transition-colors duration-200"
            >
              0311 6126344
            </a>
          </div>

        </div>
      </div>
    </nav>
  );
};
