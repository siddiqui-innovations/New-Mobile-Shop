import React from 'react';
import { Heart, Eye, CheckCircle2, Tag } from 'lucide-react';
import { Product } from '../../types';
import { useShop } from '../../context/ShopContext';
import { FALLBACK_PRODUCT_SVG } from '../../utils/productImage';
import { motion } from 'framer-motion';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, index = 0 }) => {
  const { wishlist, toggleWishlist, setQuickViewProduct } = useShop();

  const isWishlisted = wishlist.includes(product.id);

  const formatPKR = (amount: number) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      maximumFractionDigits: 0,
    })
      .format(amount)
      .replace('PKR', 'Rs.');
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay: Math.min(index, 8) * 0.05, ease: 'easeOut' }}
      whileHover={{ y: -6 }}
      className="bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-luxury transition-all duration-250 flex flex-col justify-between overflow-hidden group relative"
    >
      {/* Top Media Container */}
      <div className="relative aspect-square w-full p-3 sm:p-4 bg-slate-50 flex items-center justify-center overflow-hidden">
        {/* Condition & Status Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1">
          <span
            className={`font-extrabold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md shadow-sm ${
              product.condition === 'New'
                ? 'bg-emerald-600 text-white'
                : 'bg-amber-500 text-navy-950'
            }`}
          >
            {product.condition}
          </span>
          {product.status && (
            <span className="bg-navy-900 text-gold-400 font-bold text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-md shadow-sm">
              {product.status}
            </span>
          )}
        </div>

        {/* Wishlist Heart Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className={`absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center shadow-md transition-all duration-250 group/heart ${
            isWishlisted
              ? 'bg-red-50 text-red-500 scale-110'
              : 'bg-white/90 text-slate-400 hover:text-red-500 hover:bg-white'
          }`}
          aria-label="Save item"
        >
          <Heart
            className={`w-4 h-4 transition-transform duration-250 group-hover/heart:rotate-15 ${
              isWishlisted ? 'fill-red-500 text-red-500' : ''
            }`}
          />
        </button>

        {/* Quick View Hover Overlay */}
        <div className="absolute inset-0 bg-navy-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-250 flex items-center justify-center z-10">
          <button
            onClick={() => setQuickViewProduct(product)}
            className="bg-white text-navy-900 font-bold text-xs px-3.5 py-2 rounded-full shadow-lg flex items-center space-x-1.5 hover:bg-gold-500 hover:text-navy-950 transition-colors duration-200 transform translate-y-2 group-hover:translate-y-0"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Quick View</span>
          </button>
        </div>

        {/* Product Image */}
        <img
          src={product.image}
          alt={product.name}
          onError={(e) => {
            const target = e.currentTarget;
            if (target.src !== FALLBACK_PRODUCT_SVG) {
              target.src = FALLBACK_PRODUCT_SVG;
            }
          }}
          className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-250 ease-out"
          loading="lazy"
        />
      </div>

      {/* Product Content Body */}
      <div className="p-3 sm:p-4 flex flex-col flex-1 justify-between bg-white">
        <div>
          <span className="text-[10px] font-bold text-gold-600 uppercase tracking-wider">
            {product.brand} • {product.category}
          </span>

          {/* Title */}
          <h3
            onClick={() => setQuickViewProduct(product)}
            className="text-xs sm:text-sm font-extrabold text-navy-900 hover:text-gold-600 line-clamp-1 cursor-pointer transition-colors duration-200 mt-0.5"
          >
            {product.name}
          </h3>

          {/* Availability */}
          <div className="flex items-center space-x-1.5 mt-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
            <span className="text-[11px] font-semibold text-emerald-700">
              In Stock ({product.stockQuantity} available)
            </span>
          </div>

          {/* Pricing */}
          <div className="flex items-baseline space-x-2 mt-3">
            <span className="text-sm sm:text-base font-extrabold text-navy-900">
              {product.price > 0 ? formatPKR(product.price) : 'Call for Price'}
            </span>
          </div>
        </div>

        {/* Read-Only View Details Button */}
        <div className="mt-4 pt-2 border-t border-slate-100">
          <button
            onClick={() => setQuickViewProduct(product)}
            className="w-full bg-navy-900 hover:bg-gold-500 text-white hover:text-navy-950 text-xs font-bold py-2.5 rounded-lg flex items-center justify-center space-x-2 transition-all duration-250 shadow-sm active:scale-95 group/btn"
          >
            <Tag className="w-3.5 h-3.5 text-gold-400 group-hover/btn:text-navy-950 transition-colors duration-200" />
            <span>View Details</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};
