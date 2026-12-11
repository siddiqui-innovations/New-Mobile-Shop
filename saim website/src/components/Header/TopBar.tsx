import React from 'react';
import { ShieldCheck, MapPin, PhoneCall, RefreshCw } from 'lucide-react';

export const TopBar: React.FC = () => {
  return (
    <div className="bg-navy-950 text-slate-300 text-xs py-2 px-4 border-b border-navy-800/60 font-medium">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
        {/* Left Side */}
        <div className="flex items-center space-x-6 overflow-x-auto no-scrollbar py-0.5">
          <div className="flex items-center space-x-1.5 whitespace-nowrap">
            <MapPin className="w-3.5 h-3.5 text-gold-500" />
            <span>Shop #14, Rehma Center, Kachery Road, Multan</span>
          </div>
          <div className="hidden md:flex items-center space-x-1.5 whitespace-nowrap">
            <ShieldCheck className="w-3.5 h-3.5 text-gold-500" />
            <span>100% Verified Devices</span>
          </div>
          <div className="hidden lg:flex items-center space-x-1.5 whitespace-nowrap">
            <RefreshCw className="w-3.5 h-3.5 text-gold-500" />
            <span>Live Store Inventory</span>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex items-center space-x-6 text-xs">
          <a
            href="tel:03116126344"
            className="flex items-center space-x-1.5 hover:text-gold-400 transition-colors cursor-pointer"
          >
            <PhoneCall className="w-3.5 h-3.5 text-gold-500" />
            <span>0311 6126344</span>
          </a>
        </div>
      </div>
    </div>
  );
};
