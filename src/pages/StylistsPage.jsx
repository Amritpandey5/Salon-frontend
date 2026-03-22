
import React from 'react';
import { STYLISTS } from '../constants';
import "material-icons/iconfont/material-icons.css";

const StylistsPage = ({ onNavigate }) => {
  return (
    <div className="animate-in slide-in-from-right duration-500 pb-24">
      <div className="px-6 pt-12 pb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 tracking-tight font-editorial">Meet Our Artists</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs mx-auto font-light">
          Discover the expert hands behind our signature looks. Select a stylist to view their portfolio.
        </p>
      </div>

      <div className="px-6 grid grid-cols-1 gap-8">
        {STYLISTS.map((stylist) => (
          <div 
            key={stylist.id} 
            className="group relative bg-white dark:bg-gray-800/40 rounded-2xl overflow-hidden shadow-md border border-gray-100 dark:border-gray-800 transition-all hover:shadow-xl"
            onClick={() => onNavigate('stylist-profile', stylist)}
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <img alt={stylist.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src={stylist.image} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90"></div>
              
              <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
                <span className="material-icons text-primary text-sm">star</span>
                <span className="text-white text-xs font-bold">{stylist.rating}</span>
              </div>

              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-2xl font-bold mb-1">{stylist.name}</h3>
                <p className="text-gray-300 text-sm font-medium">{stylist.title} • {stylist.experience} Yrs Exp</p>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-6">
                {stylist.expertise.map(exp => (
                  <span key={exp} className="text-[10px] uppercase tracking-widest font-bold text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700/50 px-2.5 py-1.5 rounded-lg border border-gray-200/50 dark:border-gray-600/50">
                    {exp}
                  </span>
                ))}
              </div>
              <button className="w-full py-3 bg-primary text-white font-bold text-xs uppercase tracking-widest rounded-xl shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all flex items-center justify-center gap-2 group">
                View Portfolio
                <span className="material-icons text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StylistsPage;
