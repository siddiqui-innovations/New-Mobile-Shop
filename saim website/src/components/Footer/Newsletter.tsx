import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { motion } from 'framer-motion';

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const { addToast } = useShop();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      addToast('Invalid Email', 'Please enter a valid email address.', 'info');
      return;
    }
    addToast(
      'Subscribed Successfully!',
      'Thank you for subscribing to Unity Mobiles updates.',
      'newsletter'
    );
    setEmail('');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="bg-slate-100 py-12 border-t border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Newsletter Box Left */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-sm font-extrabold text-navy-900 tracking-wider uppercase">
              STAY UPDATED
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
            </p>
            <form onSubmit={handleSubscribe} className="flex items-center space-x-2 pt-1">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-md border border-slate-300 focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 bg-white transition-all duration-200"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.2 }}
                className="bg-gold-500 hover:bg-gold-600 text-navy-950 font-extrabold text-xs px-5 py-2.5 rounded-md transition-colors shadow-sm whitespace-nowrap"
              >
                Subscribe
              </motion.button>
            </form>
          </div>

          {/* Quick Info Grid Right */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs text-slate-600">
            {/* Customer Service */}
            <div>
              <h4 className="font-extrabold text-navy-900 uppercase tracking-wider mb-3 text-xs">
                CUSTOMER SERVICE
              </h4>
              <ul className="space-y-2 font-medium">
                <li><a href="#about" className="hover:text-gold-600 transition-colors duration-200">About Us</a></li>
                <li><a href="#contact" className="hover:text-gold-600 transition-colors duration-200">Contact Us</a></li>
                <li><a href="#track" className="hover:text-gold-600 transition-colors duration-200">Track Order</a></li>
                <li><a href="#return" className="hover:text-gold-600 transition-colors duration-200">Return Policy</a></li>
                <li><a href="#faqs" className="hover:text-gold-600 transition-colors duration-200">FAQs</a></li>
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-extrabold text-navy-900 uppercase tracking-wider mb-3 text-xs">
                QUICK LINKS
              </h4>
              <ul className="space-y-2 font-medium">
                <li><a href="#featured-products" className="hover:text-gold-600 transition-colors duration-200">Shop</a></li>
                <li><a href="#featured-products" className="hover:text-gold-600 transition-colors duration-200">Deals</a></li>
                <li><a href="#featured-products" className="hover:text-gold-600 transition-colors duration-200">New Arrivals</a></li>
                <li><a href="#brands-section" className="hover:text-gold-600 transition-colors duration-200">Brands</a></li>
                <li><a href="#blog" className="hover:text-gold-600 transition-colors duration-200">Blog</a></li>
              </ul>
            </div>

            {/* Information */}
            <div>
              <h4 className="font-extrabold text-navy-900 uppercase tracking-wider mb-3 text-xs">
                INFORMATION
              </h4>
              <ul className="space-y-2 font-medium">
                <li><a href="#privacy" className="hover:text-gold-600 transition-colors duration-200">Privacy Policy</a></li>
                <li><a href="#terms" className="hover:text-gold-600 transition-colors duration-200">Terms & Conditions</a></li>
                <li><a href="#warranty" className="hover:text-gold-600 transition-colors duration-200">Warranty Policy</a></li>
                <li><a href="#payments" className="hover:text-gold-600 transition-colors duration-200">Payment Methods</a></li>
                <li><a href="#shipping" className="hover:text-gold-600 transition-colors duration-200">Shipping Policy</a></li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </motion.div>
  );
};
