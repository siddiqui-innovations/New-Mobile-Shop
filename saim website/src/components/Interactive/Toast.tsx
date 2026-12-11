import React from 'react';
import { useShop } from '../../context/ShopContext';
import { ShoppingBag, Heart, Mail, Info, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export const Toast: React.FC = () => {
  const { toasts, removeToast } = useShop();

  const getIcon = (type: string) => {
    switch (type) {
      case 'cart':
        return <ShoppingBag className="w-4 h-4 text-emerald-600" />;
      case 'wishlist':
        return <Heart className="w-4 h-4 text-red-500 fill-red-500" />;
      case 'newsletter':
        return <Mail className="w-4 h-4 text-gold-600" />;
      default:
        return <Info className="w-4 h-4 text-blue-600" />;
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 space-y-2 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            className="pointer-events-auto bg-navy-950 text-white p-4 rounded-xl shadow-2xl border border-navy-800 flex items-start space-x-3"
          >
            <div className="p-2 rounded-lg bg-navy-900 border border-navy-800 flex-shrink-0 mt-0.5">
              {getIcon(toast.type)}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-bold text-white">{toast.title}</h4>
              <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">{toast.message}</p>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-slate-400 hover:text-white transition-colors p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
