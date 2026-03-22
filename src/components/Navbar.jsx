
import React from 'react';

import "material-icons/iconfont/material-icons.css";

const Navbar = ({ onNavigate, isDarkMode, onToggleDark }) => {

    
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-primary/10 dark:border-primary/20 transition-all duration-300">
      <div className="px-6 h-16 flex items-center justify-between max-w-md mx-auto w-full">
        <button 
          onClick={onToggleDark}
          className="p-2 -ml-2 text-charcoal dark:text-ivory hover:text-primary transition-colors"
        >
          <span className="material-icons text-2xl">{isDarkMode ? 'light_mode' : 'dark_mode'}</span>
        </button>
        
        <button 
          onClick={() => onNavigate('home')}
          className="text-xl tracking-widest font-light uppercase text-center flex-1 text-charcoal dark:text-white"
        >
          LUMIER<span className="text-primary font-bold">.</span>
        </button>
        
        <button 
          onClick={() => onNavigate('user-dashboard')}
          className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all"
        >
          <span className="material-icons text-xl">account_circle</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
