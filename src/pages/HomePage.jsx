
import React from 'react';
import { SERVICES, STYLISTS } from '../constants';
import "material-icons/iconfont/material-icons.css";

const HomePage = ({ onNavigate }) => {
  return (
    <div className="pb-20 relative animate-in fade-in duration-700">
      {/* Immersive Hero Section */}
      <header className="relative w-full h-[85vh] overflow-hidden rounded-b-3xl shadow-xl">
        <div className="absolute inset-0 w-full h-full bg-charcoal">
          <img 
            alt="High fashion model with elegant hairstyle" 
            className="w-full h-full object-cover opacity-90 dark:opacity-80" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfr7_2ghmRCZgxtWipFWqQRqMzBUntsE3i8oS2QsMS6LD-uhqwRmreC-se1ipjaTLfjm0A2fQWz6DdsFKMyEVK10M8a1ne7Cgr5Y0UG2WVIKzIL1qiQAvXBbGGu-ERUVZh2j_Q4dyh0xmhZWXEad4kJp1y1zw7XUxKMvDxAZFw_zcCjZfiP4vP5FZXubsEEuj0CKCyKeezC4svQC2bbVmqFYkLmY7GkuUstJRNLHZjI2egiNBVLXsqyvid-dKzN5Y3mAYvwCtfQD5X" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background-dark/90 via-transparent to-transparent"></div>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 p-8 pb-12 flex flex-col items-center text-center">
          <span className="text-primary uppercase tracking-[0.3em] text-xs font-semibold mb-4 border-b border-primary/50 pb-1">Spring Collection 2024</span>
          <h1 className="text-4xl font-editorial italic text-white leading-tight mb-6 tracking-wide">
            Redefining <br /> <span className="font-medium italic text-primary">Elegance</span>
          </h1>
          <p className="text-white/80 font-light text-sm max-w-[280px] mb-8 leading-relaxed">
            Experience world-class hair and beauty treatments tailored to your unique essence.
          </p>
          <button 
            onClick={() => onNavigate('booking')}
            className="bg-primary hover:bg-primary/90 text-white px-8 py-4 w-full rounded uppercase tracking-widest text-xs font-bold transition-transform active:scale-95 shadow-lg shadow-primary/20"
          >
            Reserve Now
          </button>
        </div>
      </header>

      {/* Services Section */}
      <section className="mt-12 pl-6 overflow-hidden">
        <div className="flex items-center justify-between pr-6 mb-6">
          <h2 className="text-2xl font-light text-charcoal dark:text-white tracking-wide font-editorial">Services</h2>
          <button 
            onClick={() => onNavigate('services')}
            className="text-xs uppercase tracking-widest text-primary font-bold border-b border-transparent hover:border-primary transition-colors"
          >
            View All
          </button>
        </div>
        <div className="flex overflow-x-auto gap-4 pb-8 no-scrollbar pr-6 snap-x snap-mandatory">
          {SERVICES.map((service) => (
            <div 
              key={service.id} 
              className="flex-shrink-0 w-36 snap-start group cursor-pointer"
              onClick={() => onNavigate('booking', service)}
            >
              <div className="h-44 w-full rounded-xl overflow-hidden relative mb-3 shadow-sm group-hover:shadow-md transition-all">
                <img alt={service.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src={service.image} />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
              </div>
              <h3 className="font-medium text-charcoal dark:text-white text-sm tracking-wide">{service.name}</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">From ${service.price}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quote Block */}
      <section className="mx-6 mb-16 relative">
        <div className="bg-charcoal dark:bg-zinc-800 p-8 rounded-xl shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-4 -mt-4 text-primary/10 select-none">
            <span className="material-icons" style={{ fontSize: '8rem' }}>format_quote</span>
          </div>
          <div className="relative z-10 text-center">
            <span className="material-icons text-primary text-3xl mb-4">star</span>
            <blockquote className="text-white font-editorial text-lg italic leading-relaxed mb-6">
              "More than a salon, Lumier is a sanctuary. The attention to detail is unparalleled in the city."
            </blockquote>
            <cite className="not-italic text-primary text-xs uppercase tracking-widest font-bold block">
              Vogue Magazine
            </cite>
          </div>
        </div>
      </section>

      {/* Talent Section */}
      <section className="px-6 mb-16">
        <div className="text-center mb-8">
          <span className="text-primary uppercase tracking-widest text-xs font-semibold">The Talent</span>
          <h2 className="text-3xl font-light text-charcoal dark:text-white mt-2 font-editorial">Meet the Masters</h2>
          <div className="w-12 h-0.5 bg-primary mx-auto mt-4"></div>
        </div>
        <div className="grid grid-cols-1 gap-8">
          {STYLISTS.slice(0, 2).map((stylist) => (
            <div 
              key={stylist.id} 
              className="flex items-center gap-6 group cursor-pointer"
              onClick={() => onNavigate('stylist-profile', stylist)}
            >
              <div className="relative w-24 h-32 flex-shrink-0">
                <img alt={stylist.name} className="w-full h-full object-cover rounded-lg grayscale group-hover:grayscale-0 transition-all duration-500 shadow-md" src={stylist.image} />
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-background-light dark:bg-background-dark rounded-full flex items-center justify-center border border-primary/20 text-primary shadow-sm">
                  <span className="material-icons text-sm">content_cut</span>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-medium text-charcoal dark:text-white">{stylist.name}</h3>
                <p className="text-primary text-xs uppercase tracking-wider mb-2 font-semibold">{stylist.title}</p>
                <p className="text-gray-500 dark:text-gray-400 text-sm font-light line-clamp-2">{stylist.expertise.join(', ')} transformations.</p>
                <button className="mt-3 text-xs border-b border-gray-300 dark:border-gray-600 pb-0.5 hover:border-primary hover:text-primary transition-colors">Book with {stylist.name.split(' ')[0]}</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-primary/5 dark:bg-white/5 py-12 px-6 mb-8 rounded-xl mx-4">
        <div className="text-center mb-8">
          <span className="material-icons text-primary text-4xl mb-2">mark_email_unread</span>
          <h3 className="text-xl font-medium text-charcoal dark:text-white mb-2">Join the Inner Circle</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 font-light mb-6">Receive exclusive offers and beauty tips.</p>
          <div className="flex flex-col gap-3">
            <input 
              className="w-full px-4 py-3 bg-background-light dark:bg-background-dark border border-gray-200 dark:border-gray-700 rounded focus:ring-1 focus:ring-primary focus:border-primary outline-none text-sm" 
              placeholder="Your email address" 
              type="email" 
            />
            <button className="w-full bg-charcoal dark:bg-white text-white dark:text-charcoal py-3 rounded uppercase tracking-wider text-xs font-bold hover:opacity-90 transition-opacity">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Floating Action Button */}
      <button 
        onClick={() => onNavigate('booking')}
        className="fixed bottom-24 right-6 w-14 h-14 bg-primary text-white rounded-full shadow-xl shadow-primary/30 flex items-center justify-center z-40 transition-transform active:scale-95 hover:scale-110"
      >
        <span className="material-icons">edit_calendar</span>
      </button>
    </div>
  );
};

export default HomePage;
