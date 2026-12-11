import React from 'react';
import { X, Heart, Check, ShieldCheck, MapPin, PhoneCall, CheckCircle2, MessageCircle } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { FALLBACK_PRODUCT_SVG } from '../../utils/productImage';

export const QuickViewModal: React.FC = () => {
  const { quickViewProduct, setQuickViewProduct, wishlist, toggleWishlist } = useShop();

  if (!quickViewProduct) return null;

  const isWishlisted = wishlist.includes(quickViewProduct.id);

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
    <div
      onClick={() => setQuickViewProduct(null)}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/70 backdrop-blur-sm animate-fadeIn"
    >
      <div
        className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 relative animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={() => setQuickViewProduct(null)}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-navy-900 flex items-center justify-center transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Image Left */}
          <div className="bg-slate-50 p-5 sm:p-8 flex items-center justify-center relative">
            <div className="absolute top-3 left-3 sm:top-4 sm:left-4 flex gap-1.5">
              <span
                className={`font-extrabold text-[10px] sm:text-xs px-2.5 sm:px-3 py-1 rounded-md ${
                  quickViewProduct.condition === 'New'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-amber-500 text-navy-950'
                }`}
              >
                {quickViewProduct.condition}
              </span>
              {quickViewProduct.status && (
                <span className="bg-navy-900 text-gold-400 font-bold text-[10px] sm:text-xs px-2.5 sm:px-3 py-1 rounded-md">
                  {quickViewProduct.status}
                </span>
              )}
            </div>
            <img
              src={quickViewProduct.image}
              alt={quickViewProduct.name}
              onError={(e) => {
                const target = e.currentTarget;
                if (target.src !== FALLBACK_PRODUCT_SVG) {
                  target.src = FALLBACK_PRODUCT_SVG;
                }
              }}
              className="max-h-48 sm:max-h-72 w-auto object-contain mix-blend-multiply"
            />
          </div>

          {/* Details Right */}
          <div className="p-5 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-bold text-gold-600 uppercase tracking-widest block">
                {quickViewProduct.brand} • {quickViewProduct.category}
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-navy-900 mt-1">
                {quickViewProduct.name}
              </h2>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                {quickViewProduct.subtitle}
              </p>

              {/* Live Stock Availability */}
              <div className="flex items-center space-x-2 mt-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span className="text-xs font-bold text-emerald-700">
                  In Stock — {quickViewProduct.stockQuantity}{' '}
                  {quickViewProduct.stockQuantity === 1 ? 'unit' : 'units'} available
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline space-x-3 mt-4">
                <span className="text-2xl font-extrabold text-navy-900">
                  {quickViewProduct.price > 0 ? formatPKR(quickViewProduct.price) : 'Call for Price'}
                </span>
              </div>

              {/* Description */}
              <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                {quickViewProduct.description}
              </p>

              {/* Key Details */}
              {quickViewProduct.specs && (
                <div className="mt-4 space-y-1.5 bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <span className="text-[11px] font-bold text-navy-900 uppercase block mb-1">
                    Product Summary
                  </span>
                  {quickViewProduct.specs.map((spec, idx) => (
                    <div key={idx} className="flex items-center space-x-2 text-xs text-slate-700">
                      <Check className="w-3.5 h-3.5 text-gold-500 flex-shrink-0" />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Read-Only Store Contact Actions */}
            <div className="mt-5 sm:mt-6 pt-4 border-t border-slate-100 space-y-3">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <a
                  href={`https://wa.me/923116126344?text=${encodeURIComponent(
                    `Assalam-o-Alaikum Unity Mobiles! I am interested in ${quickViewProduct.brand} ${quickViewProduct.name} (${quickViewProduct.condition}${
                      quickViewProduct.status ? ` - ${quickViewProduct.status}` : ''
                    }) listed at ${quickViewProduct.price > 0 ? formatPKR(quickViewProduct.price) : 'Call for Price'}. Is it available?`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-3 px-4 rounded-lg flex items-center justify-center space-x-2 transition-all shadow-md"
                >
                  <MessageCircle className="w-4 h-4 flex-shrink-0" />
                  <span>WhatsApp Inquiry</span>
                </a>

                <div className="flex items-center gap-2.5 sm:flex-1">
                  <a
                    href="tel:03116126344"
                    className="flex-1 bg-navy-900 hover:bg-gold-500 text-white hover:text-navy-950 text-xs font-bold py-3 px-4 rounded-lg flex items-center justify-center space-x-2 transition-all shadow-md"
                  >
                    <PhoneCall className="w-4 h-4 text-gold-400 flex-shrink-0" />
                    <span>Call Store</span>
                  </a>

                  <button
                    onClick={() => toggleWishlist(quickViewProduct.id)}
                    className={`p-3 rounded-lg border transition-colors flex-shrink-0 ${
                      isWishlisted
                        ? 'border-red-200 bg-red-50 text-red-500'
                        : 'border-slate-300 hover:bg-slate-100 text-slate-600'
                    }`}
                    aria-label="Save item"
                  >
                    <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-red-500' : ''}`} />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                <span className="flex items-center space-x-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-gold-500" />
                  <span>100% Verified Stock</span>
                </span>
                <span className="flex items-center space-x-1">
                  <MapPin className="w-3.5 h-3.5 text-gold-500" />
                  <span>Rehma Center, Multan</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
