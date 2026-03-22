
import React from 'react';
import "material-icons/iconfont/material-icons.css";

const BottomNav = ({ currentView, onNavigate }) => {
  const tabs = [
    { id: 'home', icon: 'home', label: 'Home' },
    { id: 'services', icon: 'spa', label: 'Services' },
    { id: 'stylists', icon: 'people', label: 'Stylists' },
    { id: 'user-dashboard', icon: 'history', label: 'History' },
    { id: 'admin-dashboard', icon: 'admin_panel_settings', label: 'Admin' },
  ];

  return (
    <nav className="fixed bottom-0 w-full max-w-md bg-white/90 dark:bg-surface-dark/90 backdrop-blur-lg border-t border-stone-200 dark:border-stone-800 pb-safe pt-2 px-6 flex justify-between items-center z-50">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onNavigate(tab.id)}
          className={`flex flex-col items-center gap-1 p-2 transition-colors ${
            currentView === tab.id ? 'text-primary' : 'text-stone-400 dark:text-stone-500'
          }`}
        >
          <span className="material-icons text-2xl">{tab.icon}</span>
          <span className="text-[10px] font-sans font-medium">{tab.label}</span>
        </button>
      ))}
    </nav>
  );
};

export default BottomNav;
