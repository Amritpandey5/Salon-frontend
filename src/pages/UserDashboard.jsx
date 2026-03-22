import React, { useMemo } from 'react';
import "material-icons/iconfont/material-icons.css";

const UserDashboard = ({ onNavigate }) => {

  const recentVisits = useMemo(() => [
    { date: 'SEP 12', name: 'Marcus Davis', service: 'Mens Precision Cut', status: 'Completed' },
    { date: 'AUG 05', name: 'Sarah Jenkins', service: 'Extensions Refresh', status: 'Completed' }
  ], []);

  return (
    <div className="animate-in fade-in duration-500 pb-24">

      {/* HEADER */}
      <header className="px-6 py-6 border-b border-neutral-100 dark:border-neutral-800">
        <div className="flex items-center gap-4 mb-6">

          <div className="relative">
            <img
              alt="User"
              className="w-16 h-16 rounded-3xl object-cover border-4 border-primary/10"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDDKpKLnBJp1bZ9yG7odplK6CDbCnBACuetlnMnRHE9mxlrgvFpwtnBGmwK1A78QPJbp6GDrTgnKQh4F-ZiP47_M9osEdLp7ZWbNSs0wMbPxjakWXL0_6jvmvMaa6DZi10iGHkTPXt-d-LfODP-nVmr40hhXIkRT4olWlNoTRwuPkUqctFLYfXu_X6qbj-uht91UfitZJwZoyI-N_Jve-GQ1ff2PnouQbbUIzQjLFt8sestMDs90PPMIdhFu691STC4D76_-Lnqwh6"
            />
            <span className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-white dark:border-background-dark rounded-full"></span>
          </div>

          <div>
            <p className="text-xs text-neutral-500 uppercase tracking-widest font-bold">
              Welcome back,
            </p>
            <h1 className="text-2xl font-bold font-editorial italic text-neutral-900 dark:text-white">
              Alex Johnson
            </h1>
          </div>

        </div>
      </header>

      {/* MAIN */}
      <main className="px-6 py-6 space-y-8">

        {/* UPCOMING */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold font-editorial">Upcoming</h2>
            <button className="text-xs font-bold text-primary uppercase tracking-widest">
              See all
            </button>
          </div>

          <div className="bg-gradient-to-br from-neutral-900 to-neutral-800 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden group">

            <div className="absolute -right-6 -top-6 w-32 h-32 bg-primary/20 rounded-full blur-2xl"></div>

            <div className="relative z-10">

              <div className="flex justify-between items-start mb-6">
                <div className="bg-primary/20 px-3 py-1 rounded-lg border border-primary/30">
                  <span className="text-[10px] font-bold text-primary uppercase tracking-widest">
                    Confirmed
                  </span>
                </div>
                <span className="material-icons text-neutral-400">more_horiz</span>
              </div>

              <div className="mb-6">
                <h3 className="text-3xl font-bold mb-1 font-editorial italic">
                  2:00 PM
                </h3>
                <p className="text-neutral-400 text-xs font-bold uppercase tracking-widest">
                  Tomorrow • Oct 24, 2023
                </p>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/5 mb-6">
                <div className="w-10 h-10 rounded-full bg-neutral-700 flex items-center justify-center">
                  <span className="material-icons text-primary">medical_services</span>
                </div>
                <div>
                  <p className="font-bold text-sm">Elena Vance</p>
                  <p className="text-[10px] text-neutral-400 uppercase tracking-widest">
                    The Signature Cut
                  </p>
                </div>
              </div>

              <button className="w-full bg-primary text-white font-bold py-4 rounded-2xl shadow-lg active:scale-[0.98] transition-all uppercase tracking-widest text-[10px]">
                Add to Calendar
              </button>

            </div>
          </div>
        </section>

        {/* HISTORY */}
        <section>
          <h2 className="text-xl font-bold mb-4 font-editorial">Recent History</h2>

          <div className="space-y-4">
            {recentVisits.map((visit, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-surface-dark border border-neutral-100 dark:border-neutral-800 shadow-sm transition-transform active:scale-[0.99]"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-neutral-100 dark:bg-neutral-800 flex flex-col items-center justify-center">
                    <span className="text-[8px] font-bold text-neutral-400">
                      {visit.date.split(' ')[0]}
                    </span>
                    <span className="text-sm font-bold">
                      {visit.date.split(' ')[1]}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-bold text-sm">{visit.name}</h4>
                    <p className="text-[10px] text-neutral-500 uppercase tracking-widest">
                      {visit.service}
                    </p>
                  </div>
                </div>

                <span className="material-icons text-neutral-300">
                  chevron_right
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* RECOMMENDED */}
        <section>
          <h2 className="text-xl font-bold mb-4 font-editorial">
            Recommended for You
          </h2>

          <div className="flex overflow-x-auto gap-4 pb-4 no-scrollbar snap-x snap-mandatory">

            <div className="snap-start min-w-[260px] bg-white dark:bg-surface-dark rounded-3xl border border-neutral-100 dark:border-neutral-800 overflow-hidden shadow-sm">

              <div className="h-32 w-full relative">
                <img
                  alt="Tips"
                  className="w-full h-full object-cover"
                  src="https://picsum.photos/seed/hair1/400/200"
                />
                <div className="absolute top-2 right-2 bg-white/90 dark:bg-surface-dark text-[8px] font-bold px-2 py-1 rounded-full uppercase tracking-widest shadow-sm">
                  Article
                </div>
              </div>

              <div className="p-4">
                <h3 className="font-bold text-sm mb-1 font-editorial italic">
                  Managing Daily Hair Care
                </h3>
                <p className="text-[10px] text-neutral-500 leading-relaxed line-clamp-2">
                  Simple techniques to keep your locks looking salon-fresh at home.
                </p>

                <button
                  onClick={() => onNavigate('home')}
                  className="mt-4 text-[10px] text-primary font-bold uppercase tracking-widest flex items-center gap-1"
                >
                  Read Now
                  <span className="material-icons text-sm">arrow_forward</span>
                </button>
              </div>

            </div>

          </div>
        </section>

      </main>
    </div>
  );
};

export default UserDashboard;