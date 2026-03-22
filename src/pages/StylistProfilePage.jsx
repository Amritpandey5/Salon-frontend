
import React from 'react';
import { SERVICES } from '../constants';
import "material-icons/iconfont/material-icons.css";


const StylistProfilePage = ({ stylist, onNavigate }) => {
  return (
    <div className="animate-in fade-in duration-500 pb-32">
      <header className="relative w-full h-[45vh]">
        <img alt={stylist.name} className="w-full h-full object-cover" src={stylist.image} />
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background-dark via-background-dark/80 to-transparent"></div>
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2">
          <div className="w-6 h-1 bg-primary rounded-full"></div>
          <div className="w-1.5 h-1 bg-white/50 rounded-full"></div>
          <div className="w-1.5 h-1 bg-white/50 rounded-full"></div>
        </div>
      </header>

      <main className="relative z-10 -mt-10 px-5 space-y-8">
        <div className="bg-white dark:bg-surface-dark p-5 rounded-2xl shadow-xl border border-gray-100 dark:border-white/5 backdrop-blur-sm">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white font-editorial">{stylist.name}</h1>
              <p className="text-primary font-bold text-sm mt-0.5 tracking-wider uppercase">{stylist.title}</p>
            </div>
            <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
              Top Rated
            </div>
          </div>
          <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-100 dark:border-white/5">
            <div className="flex items-center gap-1.5">
              <span className="material-icons text-yellow-400 text-sm">star</span>
              <span className="text-sm font-bold">{stylist.rating}</span>
              <span className="text-[10px] text-gray-500">({stylist.reviewsCount})</span>
            </div>
            <div className="w-px h-4 bg-gray-200 dark:bg-white/10"></div>
            <div className="text-[10px] text-gray-500 font-bold uppercase">
              <span className="text-gray-900 dark:text-white">{stylist.experience}</span> Years Exp.
            </div>
            <div className="w-px h-4 bg-gray-200 dark:bg-white/10"></div>
            <div className="text-[10px] text-gray-500 font-bold uppercase truncate">
              {stylist.location.split(',')[0]}
            </div>
          </div>
        </div>

        <section>
          <h3 className="text-lg font-bold mb-3 flex items-center gap-2 font-editorial italic">
            About {stylist.name.split(' ')[0]}
            <span className="block w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
          </h3>
          <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed font-light">
            {stylist.bio}
          </p>
          <div className="flex flex-wrap gap-2 mt-4">
            {stylist.expertise.map(exp => (
              <span key={exp} className="px-3 py-1.5 rounded-full bg-gray-100 dark:bg-white/5 text-[10px] font-bold uppercase tracking-widest border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300">
                {exp}
              </span>
            ))}
          </div>
        </section>

        <section>
          <div className="flex justify-between items-end mb-4">
            <h3 className="text-lg font-bold font-editorial">Portfolio</h3>
            <button className="text-[10px] text-primary font-bold uppercase tracking-widest flex items-center gap-1">
              View All <span className="material-icons text-sm">arrow_forward</span>
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-3">
              <img className="aspect-[3/4] rounded-2xl overflow-hidden object-cover shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtoU0lS2mQ_zMkzfwPZWgwbZTR8bY09eflDP36bIh5VE5oMWEEfQZuTGT6Xm4YqlCp41tJp_j2yS_rs5iXklNzWth9Wv3jVr9PErP6UH6Wdx4I2ClIN88XiaNwFArVjDManv5UdgpyOKWxgf9NWRkNPP99c24hhd7Jwub6U3eHmwcZwZ2UeU0Fn0PgKCEOt6RClGWr7_BetJS5foD9nz_uqivekUngR26H95dGVbThlyqEbZ6ZS88Yzl0_M1rmGxtLdOA6WByha73n" alt="work 1" />
              <img className="aspect-square rounded-2xl overflow-hidden object-cover shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNyCH1W1mK7WfaLCNpgJ4rHaMXxyfaFSUPv9mgoJBVPpemsdwaBbfoTMXB_aoAv0OYNksZAID3LDdyluKYQaQPnknu3NXkkAjubnTvir0fQt1ST7sShN_KQviILvgIdJSEvzg3U2qaozutVBki2NOG3DfuJ7NSNMaOK75lrouTycVVp9xgksI2N_BItHphkKgoICGEtZgp9gTw3j261LZt3lEprf-l8mFA2Vgc2RAzKoZzxhH826nFyjUZfKS6dfXWWlxuqKQ_VYgA" alt="work 2" />
            </div>
            <div className="space-y-3 pt-6">
              <img className="aspect-square rounded-2xl overflow-hidden object-cover shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAusPNaChoB6z6y5kLOvPYmqB2RPsycl4LrX1QPvCUqIn0NyD4Nf2jt-kyZ6bc_ex3ZU25rBz3ZYssi5ov3Wa5adCnyYjdDfC8eq6GjHQtM33MMUaSTiiSMEC9pEBsHgibeKkOwV-Xq0SLIAkj7tIiIJKgJsGU7Sg2baZmpyOowf2GraGVTNROXss1fwnmza0cqONARuLCgqLhwD39MPhxdn-2lrnN4Z1m7jEvIHSxnP8otg6PMEeQILeA131tNv474akoZtWTzW2aO" alt="work 3" />
              <img className="aspect-[3/4] rounded-2xl overflow-hidden object-cover shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA1DMia8VZ1YU2nXPkgX8Ya8hl6Um9aeYj7L9wLeCqQRG0io88f93GsN7IlwiLWqc99u_tYcSPt3b57SPC0DlEoh4J62_r34C8Bnie3H1FDcIliZg3xWIfFf5roQ3-rwJ0Q61kpms5lMpuXEPhg8VO2dTbmdPsaz70G1oaKFrjpp5OcmxFyoBLcMu9cmMgvfMowBMVA044X9TGX8J4Rk0H9vgi5587MysstPmIp_dm9obeQ4p_vnXH4KXAMM7AmDPSNUpkfAWUsdzmG" alt="work 4" />
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-bold mb-4 font-editorial">Specialized Services</h3>
          <div className="space-y-3">
            {SERVICES.slice(0, 3).map(service => (
              <div 
                key={service.id} 
                onClick={() => onNavigate('booking', service)}
                className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-transparent hover:border-primary/30 transition-all cursor-pointer group shadow-sm active:scale-[0.98]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <span className="material-icons text-lg">spa</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-900 dark:text-white">{service.name}</h4>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest">{service.duration} mins</p>
                  </div>
                </div>
                <span className="text-sm font-bold text-primary">${service.price}+</span>
              </div>
            ))}
          </div>
        </section>
      </main>

      <div className="fixed bottom-0 left-0 w-full z-40 px-5 py-4 bg-white/80 dark:bg-background-dark/80 backdrop-blur-lg border-t border-gray-200 dark:border-white/10 flex items-center justify-between max-w-md mx-auto right-0 shadow-2xl">
        <div className="flex flex-col">
          <span className="text-[10px] text-gray-500 dark:text-gray-400 uppercase tracking-widest font-bold">Availability</span>
          <span className="text-sm font-bold text-gray-900 dark:text-white">Tomorrow, 10:00 AM</span>
        </div>
        <button 
          onClick={() => onNavigate('booking')}
          className="bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-primary/25 active:scale-95 transition-all text-xs uppercase tracking-widest flex items-center gap-2"
        >
          Book {stylist.name.split(' ')[0]}
          <span className="material-icons text-sm">calendar_month</span>
        </button>
      </div>
    </div>
  );
};

export default StylistProfilePage;
