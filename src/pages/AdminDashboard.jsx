
import React from 'react';
import "material-icons/iconfont/material-icons.css";
const AdminDashboard = ({ onNavigate }) => {
  return (
    <div className="animate-in fade-in duration-500 pb-24 px-6">
      <header className="py-6 mb-6">
        <p className="text-[10px] text-primary uppercase font-bold tracking-[0.2em]">Insights • October 2023</p>
        <h1 className="text-3xl font-bold font-editorial italic">Business Pulse</h1>
      </header>

      <div className="grid grid-cols-1 gap-6 mb-8">
        <div className="bg-white dark:bg-surface-dark p-6 rounded-3xl shadow-sm border border-stone-100 dark:border-stone-800 flex items-center justify-between group cursor-pointer active:scale-95 transition-all">
          <div>
            <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-1">Monthly Revenue</p>
            <h3 className="text-3xl font-bold font-editorial">$12,405</h3>
            <span className="text-[10px] text-green-500 font-bold flex items-center gap-1 mt-1">
              <span className="material-icons text-sm">trending_up</span> +12% vs last month
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
            <span className="material-icons">payments</span>
          </div>
        </div>

        <div className="bg-white dark:bg-surface-dark p-6 rounded-3xl shadow-sm border border-stone-100 dark:border-stone-800 flex items-center justify-between group cursor-pointer active:scale-95 transition-all" onClick={() => onNavigate('admin-bookings')}>
          <div>
            <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-1">Active Bookings</p>
            <h3 className="text-3xl font-bold font-editorial">84</h3>
            <span className="text-[10px] text-green-500 font-bold flex items-center gap-1 mt-1">
              <span className="material-icons text-sm">event</span> 5 new today
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-stone-100 dark:bg-stone-800 flex items-center justify-center text-stone-400 group-hover:bg-primary group-hover:text-white transition-all">
            <span className="material-icons">calendar_month</span>
          </div>
        </div>
      </div>

      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold font-editorial">Revenue Trends</h2>
          <div className="flex bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
            <button className="text-[8px] font-bold px-3 py-1 rounded bg-white dark:bg-gray-700 shadow-sm">W</button>
            <button className="text-[8px] font-bold px-3 py-1 text-gray-500">M</button>
            <button className="text-[8px] font-bold px-3 py-1 text-gray-500">Y</button>
          </div>
        </div>
        <div className="bg-white dark:bg-surface-dark rounded-3xl p-6 border border-stone-100 dark:border-stone-800 shadow-sm h-64 flex items-end justify-between px-8">
          {[40, 60, 35, 75, 95, 70, 55].map((h, i) => (
            <div key={i} className="flex flex-col items-center gap-3 h-full justify-end">
              <div 
                className={`w-6 rounded-full transition-all duration-1000 ${i === 4 ? 'bg-primary shadow-[0_0_15px_rgba(236,164,19,0.4)]' : 'bg-primary/20 hover:bg-primary/40'}`} 
                style={{ height: `${h}%` }}
              />
              <span className={`text-[8px] font-bold ${i === 4 ? 'text-primary' : 'text-stone-400'}`}>MTWTFSS[i]</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold font-editorial">Recent Activity</h2>
          <button className="text-[10px] font-bold text-primary uppercase tracking-widest" onClick={() => onNavigate('admin-bookings')}>View All</button>
        </div>
        <div className="space-y-4">
          {[
            { user: 'Sarah Jenkins', type: 'Booking', msg: 'The Signature Cut with Marcus', time: '2m ago' },
            { user: 'System', type: 'Payment', msg: 'Payment received: $132.00', time: '15m ago' }
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-surface-dark border border-stone-100 dark:border-stone-800 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-stone-100 dark:bg-stone-800 flex items-center justify-center shrink-0">
                <span className="material-icons text-stone-400 text-sm">{item.type === 'Booking' ? 'person' : 'payments'}</span>
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h4 className="text-sm font-bold font-editorial italic">{item.user}</h4>
                  <span className="text-[8px] font-bold text-stone-400 uppercase tracking-widest">{item.time}</span>
                </div>
                <p className="text-[10px] text-stone-500 font-light">{item.msg}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AdminDashboard;
