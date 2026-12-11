import React, { useState, useEffect } from 'react';
import { Search, Heart, ChevronDown, Menu, X, MapPin } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { categoriesData } from '../../data/categories';
import { motion, AnimatePresence } from 'framer-motion';

export const MainHeader: React.FC = () => {
  const {
    wishlist,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
  } = useShop();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCategorySelect = (catName: string) => {
    setSelectedCategory(catName);
    setIsCategoryOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 bg-white/95 backdrop-blur-md transition-all duration-300 ${
        isScrolled ? 'shadow-md border-b border-slate-100 py-1.5' : 'py-2 border-b border-slate-200'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          
          {/* Mobile Menu Button & Brand Logo */}
          <div className="flex items-center space-x-3 lg:space-x-0">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-slate-700 hover:text-navy-900 focus:outline-none transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Unity Mobiles Logo (full uncropped logo) */}
            <a href="#" className="flex items-center group flex-shrink-0">
              <img
                src="/logo.jpg"
                alt="Unity Mobiles"
                className="h-14 sm:h-20 w-auto object-contain rounded-xl border border-gold-500/40 bg-navy-950 shadow-sm transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </a>
          </div>

          {/* Search Bar with Category Dropdown */}
          <div className="hidden md:flex flex-1 max-w-2xl items-center relative">
            <div
              className={`flex w-full rounded-md border-2 bg-slate-50 overflow-visible relative transition-all duration-200 ${
                isSearchFocused ? 'border-gold-500 shadow-md ring-2 ring-gold-500/20' : 'border-slate-200'
              }`}
            >
              {/* Category Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                  className="h-full px-3 py-2.5 text-xs font-semibold text-slate-700 hover:text-navy-900 bg-slate-100 hover:bg-slate-200/70 border-r border-slate-200 flex items-center space-x-1.5 min-w-[135px] justify-between transition-colors"
                >
                  <span className="truncate">{selectedCategory}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-slate-500 transition-transform duration-250 ${
                      isCategoryOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isCategoryOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-0 top-full mt-1 w-48 bg-white rounded-md shadow-xl border border-slate-100 py-1.5 z-50"
                    >
                      <button
                        onClick={() => handleCategorySelect('All Categories')}
                        className={`w-full text-left px-4 py-2 text-xs hover:bg-slate-50 transition-colors ${
                          selectedCategory === 'All Categories' ? 'font-bold text-gold-600 bg-gold-50/50' : 'text-slate-700'
                        }`}
                      >
                        All Categories
                      </button>
                      {categoriesData.map((cat) => (
                        <button
                          key={cat.id}
                          onClick={() => handleCategorySelect(cat.name)}
                          className={`w-full text-left px-4 py-2 text-xs hover:bg-slate-50 transition-colors ${
                            selectedCategory === cat.name ? 'font-bold text-gold-600 bg-gold-50/50' : 'text-slate-700'
                          }`}
                        >
                          {cat.name}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Search Input */}
              <input
                type="text"
                placeholder="Search for products..."
                value={searchQuery}
                onFocus={() => setIsSearchFocused(true)}
                aria-label="Search products"
                onBlur={() => setIsSearchFocused(false)}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 text-sm bg-transparent text-slate-800 focus:outline-none placeholder:text-slate-400"
              />

              {/* Search Submit Button */}
              <button
                type="button"
                className="bg-gold-500 hover:bg-gold-600 text-navy-950 font-bold px-6 py-2.5 text-xs flex items-center space-x-1.5 transition-all duration-200 shadow-sm active:scale-95 group/search"
              >
                <Search className="w-3.5 h-3.5 transition-transform duration-200 group-hover/search:scale-110" />
                <span>Search</span>
              </button>
            </div>
          </div>

          {/* User Actions Right (Read-Only Storefront) */}
          <div className="flex items-center space-x-4 sm:space-x-5">
            {/* Store Location Badge */}
            <a
              href="#footer-section"
              className="hidden sm:flex items-center space-x-2 text-slate-700 hover:text-gold-600 transition-colors duration-200 cursor-pointer"
            >
              <MapPin className="w-5 h-5 text-gold-500" />
              <div className="text-left hidden lg:block">
                <span className="block text-[10px] text-slate-500 leading-tight">Visit Our Store</span>
                <span className="block text-xs font-bold text-navy-900 leading-tight">Shop #14, Rehma Center</span>
              </div>
            </a>

            {/* Wishlist Link */}
            <button
              onClick={() => {
                const el = document.getElementById('featured-products');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="flex items-center space-x-1.5 bg-slate-100 hover:bg-navy-900 hover:text-white px-3.5 py-2 rounded-full transition-all duration-200 relative cursor-pointer group border border-slate-200/80"
            >
              <div className="relative">
                <Heart className="w-4 h-4 text-navy-900 group-hover:text-gold-400 group-hover:scale-110 transition-all duration-200" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-gold-500 text-navy-950 font-extrabold text-[10px] w-4 h-4 rounded-full flex items-center justify-center border border-white">
                    {wishlist.length}
                  </span>
                )}
              </div>
              <span className="hidden lg:inline text-xs font-bold">Saved</span>
            </button>
          </div>

        </div>

        {/* Mobile Search Bar */}
        <div className="mt-3 md:hidden">
          <div className="flex rounded-md border border-slate-300 focus-within:border-gold-500 bg-slate-50 overflow-hidden">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-transparent text-slate-800 focus:outline-none"
            />
            <button
              type="button"
              className="bg-gold-500 text-navy-950 font-bold px-4 text-xs flex items-center justify-center"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </header>
  );
};
