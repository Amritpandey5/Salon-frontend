
import React from 'react';
import "material-icons/iconfont/material-icons.css";

const AdminBookingsPage = ({ onNavigate }) => {
  return (
    <div className="animate-in slide-in-from-bottom duration-500 pb-24 px-5">
      <header className="py-6 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold font-editorial italic">Bookings</h1>
          <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mt-1">Today • Oct 24, 2023</p>
        </div>
        <button className="w-12 h-12 rounded-2xl bg-primary text-white shadow-lg shadow-primary/30 flex items-center justify-center active:scale-95 transition-all">
          <span className="material-icons">add</span>
        </button>
      </header>

      <div className="relative mb-6">
        <span className="material-icons-round absolute left-3 top-1/2 -translate-y-1/2 text-stone-300">search</span>
        <input 
          className="w-full bg-white dark:bg-surface-dark pl-10 pr-4 py-3 rounded-2xl border-none ring-1 ring-primary/10 focus:ring-2 focus:ring-primary text-sm font-light italic shadow-sm" 
          placeholder="Search client or service..." 
          type="text" 
        />
      </div>

      <div className="flex space-x-2 overflow-x-auto no-scrollbar mb-8">
        {['All', 'Pending', 'Confirmed', 'Cancelled'].map((f, i) => (
          <button key={f} className={`flex-shrink-0 px-5 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${i === 0 ? 'bg-primary text-white shadow-md' : 'bg-white dark:bg-surface-dark border border-stone-100 dark:border-stone-800 text-stone-400'}`}>
            {f}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-[10px] font-bold text-stone-400 uppercase tracking-[0.2em]">Today's List</h3>
          <span className="text-[8px] font-bold text-primary bg-primary/10 px-2 py-1 rounded-full uppercase tracking-widest">4 Bookings</span>
        </div>

        <div className="space-y-4">
          <div className="bg-white dark:bg-surface-dark p-5 rounded-3xl border-l-4 border-l-primary shadow-sm border-stone-100 dark:border-stone-800">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex flex-col items-center justify-center text-primary">
                  <span className="text-sm font-bold">10:00</span>
                  <span className="text-[8px] font-bold uppercase">AM</span>
                </div>
                <div>
                  <h4 className="font-bold text-base font-editorial italic">Jane Doe</h4>
                  <p className="text-[10px] text-stone-500 font-bold uppercase tracking-widest flex items-center gap-1">
                    <span className="material-icons text-xs">content_cut</span> Full Highlights & Cut
                  </p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full text-[8px] font-bold uppercase tracking-widest bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">Confirmed</span>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-stone-50 dark:border-stone-800/50">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-gray-200 overflow-hidden">
                  <img src="https://picsum.photos/seed/stylist1/50" alt="stylist" className="w-full h-full object-cover" />
                </div>
                <span className="text-[10px] font-bold text-stone-400">Sarah M..</span>
              </div>
              <span className="text-sm font-bold text-stone-900 dark:text-white">$120.00</span>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-stone-50 dark:border-stone-800/50">
              <button className="flex flex-col items-center p-2 rounded-xl hover:bg-primary/5 transition-colors">
                <span className="material-icons text-primary text-sm mb-1">edit_calendar</span>
                <span className="text-[8px] font-bold uppercase text-stone-400">Move</span>
              </button>
              <button className="flex flex-col items-center p-2 rounded-xl hover:bg-primary/5 transition-colors">
                <span className="material-icons text-primary text-sm mb-1">chat</span>
                <span className="text-[8px] font-bold uppercase text-stone-400">Contact</span>
              </button>
              <button className="flex flex-col items-center p-2 rounded-xl hover:bg-red-50 transition-colors">
                <span className="material-icons text-red-500 text-sm mb-1">cancel</span>
                <span className="text-[8px] font-bold uppercase text-red-400">Cancel</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminBookingsPage;
