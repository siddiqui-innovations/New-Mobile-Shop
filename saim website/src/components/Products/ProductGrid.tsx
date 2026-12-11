import React from 'react';
import { useShop } from '../../context/ShopContext';
import { ProductCard } from './ProductCard';
import { Tabs } from './Tabs';
import { FilterX, RefreshCw, AlertCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export const ProductGrid: React.FC = () => {
  const {
    filteredProducts,
    isLoading,
    error,
    refreshProducts,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    activeTab,
    setActiveTab,
  } = useShop();

  const handleResetFilters = () => {
    setSelectedCategory('All Categories');
    setSearchQuery('');
    setActiveTab('All');
  };

  return (
    <motion.section
      id="featured-products"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      {/* Section Heading */}
      <div className="text-center mb-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-900 tracking-tight uppercase">
          AVAILABLE INVENTORY
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Live stock synced directly from Unity Mobiles store inventory
        </p>
        <div className="w-12 h-1 bg-gold-500 mx-auto mt-2 rounded-full" />
      </div>

      {/* Tabs */}
      <Tabs />

      {/* Active Filter Notice */}
      {(selectedCategory !== 'All Categories' || searchQuery !== '' || activeTab !== 'All') && (
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 bg-gold-100/70 border border-gold-300 text-navy-900 text-xs px-4 py-2.5 rounded-lg mb-6 max-w-2xl mx-auto shadow-sm">
          <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>Filtering by:</span>
            {activeTab !== 'All' && (
              <strong className="text-gold-800 font-bold">Condition: {activeTab}</strong>
            )}
            {selectedCategory !== 'All Categories' && (
              <strong className="text-gold-800 font-bold">Category: {selectedCategory}</strong>
            )}
            {searchQuery && (
              <strong className="text-gold-800 font-bold">Search: "{searchQuery}"</strong>
            )}
          </span>
          <button
            onClick={handleResetFilters}
            className="flex items-center space-x-1 text-gold-800 hover:text-navy-900 font-bold underline cursor-pointer flex-shrink-0"
          >
            <FilterX className="w-3.5 h-3.5" />
            <span>Reset Filters</span>
          </button>
        </div>
      )}

      {/* Loading State */}
      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-6">
          {[...Array(5)].map((_, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200/80 p-4 animate-pulse space-y-4"
            >
              <div className="aspect-square bg-slate-100 rounded-xl" />
              <div className="h-3 bg-slate-200 rounded w-1/2" />
              <div className="h-4 bg-slate-200 rounded w-3/4" />
              <div className="h-5 bg-slate-200 rounded w-1/3" />
              <div className="h-9 bg-slate-100 rounded-lg w-full" />
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="bg-white rounded-2xl border border-red-200 p-10 text-center max-w-md mx-auto my-8 shadow-sm">
          <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-4 text-red-500">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-navy-900">Unable to Load Live Inventory</h3>
          <p className="text-xs text-slate-500 mt-1 mb-6">{error}</p>
          <button
            onClick={refreshProducts}
            className="bg-navy-900 hover:bg-gold-500 text-white hover:text-navy-950 text-xs font-bold px-6 py-2.5 rounded-lg inline-flex items-center space-x-2 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Retry</span>
          </button>
        </div>
      ) : filteredProducts.length > 0 ? (
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory + searchQuery + activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-6"
          >
            {filteredProducts.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </motion.div>
        </AnimatePresence>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-md mx-auto my-8 shadow-sm">
          <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4 text-slate-400">
            <FilterX className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-navy-900">No Products Available</h3>
          <p className="text-xs text-slate-500 mt-1 mb-6">
            No in-stock products match your current search or category filter.
          </p>
          <button
            onClick={handleResetFilters}
            className="bg-navy-900 hover:bg-gold-500 text-white hover:text-navy-950 text-xs font-bold px-6 py-2.5 rounded-lg transition-colors"
          >
            Clear Search & Filters
          </button>
        </div>
      )}
    </motion.section>
  );
};
