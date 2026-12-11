import React from 'react';
import { X, ChevronRight, PhoneCall, Smartphone, Tablet, Headphones } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { categoriesData } from '../../data/categories';

export const MobileMenu: React.FC = () => {
  const { isMobileMenuOpen, setIsMobileMenuOpen, setSelectedCategory } = useShop();

  if (!isMobileMenuOpen) return null;

  const iconMap: Record<string, React.ElementType> = {
    Smartphone,
    Tablet,
    Headphones,
  };

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Shop Products', href: '#featured-products' },
    { name: 'Top Brands', href: '#brands-section' },
    { name: 'New Arrivals', href: '#featured-products' },
    { name: 'Special Deals', href: '#featured-products' },
    { name: 'About Us', href: '#footer-section' },
    { name: 'Contact Us', href: '#footer-section' },
  ];

  const handleCategorySelect = (categoryName: string) => {
    setSelectedCategory(categoryName);
    setIsMobileMenuOpen(false);
    const el = document.getElementById('featured-products');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div
        onClick={() => setIsMobileMenuOpen(false)}
        className="absolute inset-0 bg-navy-950/70 backdrop-blur-xs transition-opacity animate-fadeIn"
      />

      <div className="fixed inset-y-0 left-0 max-w-xs w-full bg-white shadow-2xl flex flex-col justify-between animate-slideRight border-r border-slate-200">
        
        {/* Header */}
        <div className="p-4 bg-navy-950 text-white flex items-center justify-between">
          <img
            src="/logo.jpg"
            alt="Unity Mobiles"
            className="h-10 w-auto object-contain rounded-lg border border-gold-500/40 bg-navy-950"
          />
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="p-1 rounded-md hover:bg-navy-850 text-slate-300 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Links list */}
        <div className="flex-1 overflow-y-auto p-4 divide-y divide-slate-100">
          
          {/* Main Links */}
          <div className="py-2 space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2 px-2">
              Navigation
            </span>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-between px-3 py-2 text-xs font-bold text-navy-900 hover:bg-gold-50 hover:text-gold-600 rounded-md transition-colors"
              >
                <span>{link.name}</span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              </a>
            ))}
          </div>

          {/* Categories */}
          <div className="py-3 space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2 px-2">
              Categories
            </span>
            {categoriesData.map((cat) => {
              const Icon = iconMap[cat.iconName] || Smartphone;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategorySelect(cat.name)}
                  className="w-full flex items-center space-x-2.5 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-md transition-colors text-left"
                >
                  <Icon className="w-4 h-4 text-gold-500" />
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </div>

        </div>

        {/* Footer info inside mobile menu */}
        <div className="p-4 bg-slate-50 border-t border-slate-200">
          <div className="flex items-center space-x-2 text-xs font-bold text-navy-900">
            <PhoneCall className="w-4 h-4 text-gold-500" />
            <a href="tel:03116126344" className="text-gold-600 font-sans">
              0311 6126344
            </a>
          </div>
          <p className="text-[10px] text-slate-500 mt-1">
            Support: 24/7 Available in Pakistan
          </p>
        </div>

      </div>
    </div>
  );
};
