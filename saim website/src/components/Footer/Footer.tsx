import React from 'react';
import { Facebook, Instagram, PhoneCall, Youtube } from 'lucide-react';
import { motion } from 'framer-motion';

export const Footer: React.FC = () => {
  return (
    <motion.footer
      id="footer-section"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="bg-white border-t border-slate-200 py-6"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top App download & Store info section */}
        <div className="flex flex-col md:flex-row items-center justify-between pb-6 mb-6 border-b border-slate-200 gap-4">
          <div className="flex items-center">
            <img
              src="/logo.jpg"
              alt="Unity Mobiles"
              className="h-16 sm:h-20 w-auto object-contain rounded-xl border border-gold-500/40 bg-navy-950 shadow-sm"
            />
          </div>

          {/* App store buttons */}
          <div className="flex items-center space-x-3">
            <span className="text-xs font-bold text-slate-700 hidden sm:inline">
              DOWNLOAD OUR APP
            </span>
            <motion.a
              href="#app-download"
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.2 }}
              className="bg-navy-950 text-white px-3 py-1.5 rounded-md flex items-center space-x-2 text-[10px] hover:bg-gold-500 hover:text-navy-950 transition-colors duration-200 shadow-sm"
            >
              <div className="text-left font-sans">
                <span className="block text-[8px] opacity-75 leading-none">GET IT ON</span>
                <span className="block text-[11px] font-extrabold leading-none mt-0.5">Google Play</span>
              </div>
            </motion.a>
            <motion.a
              href="#app-download"
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.2 }}
              className="bg-navy-950 text-white px-3 py-1.5 rounded-md flex items-center space-x-2 text-[10px] hover:bg-gold-500 hover:text-navy-950 transition-colors duration-200 shadow-sm"
            >
              <div className="text-left font-sans">
                <span className="block text-[8px] opacity-75 leading-none">Download on the</span>
                <span className="block text-[11px] font-extrabold leading-none mt-0.5">App Store</span>
              </div>
            </motion.a>
          </div>
        </div>

        {/* Bottom copyright & social media icons */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-medium">
          <div>
            © {new Date().getFullYear()} Unity Mobiles. All Rights Reserved.
          </div>

          <div className="flex items-center space-x-4">
            <a href="#facebook" className="w-8 h-8 rounded-full bg-slate-100 hover:bg-gold-500 hover:text-navy-950 text-slate-600 flex items-center justify-center transition-colors duration-200">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="#instagram" className="w-8 h-8 rounded-full bg-slate-100 hover:bg-gold-500 hover:text-navy-950 text-slate-600 flex items-center justify-center transition-colors duration-200">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#whatsapp" className="w-8 h-8 rounded-full bg-slate-100 hover:bg-gold-500 hover:text-navy-950 text-slate-600 flex items-center justify-center transition-colors duration-200">
              <PhoneCall className="w-4 h-4" />
            </a>
            <a href="#youtube" className="w-8 h-8 rounded-full bg-slate-100 hover:bg-gold-500 hover:text-navy-950 text-slate-600 flex items-center justify-center transition-colors duration-200">
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>
    </motion.footer>
  );
};
