import React, { useState, useEffect } from 'react';
import { getServices } from '../services/serviceService';

const ServicesPage = ({ onNavigate }) => {
  const [filter, setFilter] = useState('All');
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  const categories = ['All', 'Hair Cut', 'Color & Balayage', 'Facials', 'Nails', 'Bridal'];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getServices();
        setServices(data || []); // safety fallback
      } catch (error) {
        console.error('Error fetching services:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const filteredServices =
    filter === 'All'
      ? services
      : services.filter((s) => s.category === filter);

  if (loading) {
    return <div className="p-6 text-center">Loading...</div>;
  }

  if (!services.length) {
    return <div className="p-6 text-center">No services found</div>;
  }

  return (
    <div className="animate-in slide-in-from-bottom duration-500 pb-24">
      {/* Search + Filters */}
      <div className="pt-6 pb-2 px-6">
        <div className="relative mb-6">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <span className="material-icons text-stone-400">search</span>
          </span>
          <input
            className="block w-full pl-10 pr-3 py-3 border-none rounded-xl bg-surface-light dark:bg-surface-dark text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-primary/50 shadow-sm text-sm"
            placeholder="Find a service..."
            type="text"
          />
        </div>

        {/* Categories */}
        <div className="flex space-x-3 overflow-x-auto no-scrollbar pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`flex-none px-5 py-2 rounded-full text-sm font-medium shadow-sm transition-all whitespace-nowrap ${
                filter === cat
                  ? 'bg-primary text-white scale-105'
                  : 'bg-surface-light dark:bg-surface-dark border border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Services List */}
      <div className="px-4 space-y-6 mt-4">
        {filteredServices.map((service, index) => (
          <article
            key={service.id || service._id || index}  // ✅ FIXED KEY
            className="group relative overflow-hidden rounded-2xl bg-surface-light dark:bg-surface-dark shadow-lg transition-all active:scale-[0.98] cursor-pointer"
            onClick={() => onNavigate('booking', service)}
          >
            {/* Image */}
            <div className="aspect-[16/9] w-full overflow-hidden relative">
              <img
                alt={service.name}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                src={service.image}
              />
              {service.bestseller && (
                <div className="absolute top-4 left-4 bg-primary/90 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">
                  Bestseller
                </div>
              )}
            </div>

            {/* Content */}
            <div className="p-5">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h2 className="text-xl font-bold text-stone-900 dark:text-white mb-1">
                    {service.name}
                  </h2>
                  <p className="text-stone-500 dark:text-stone-400 text-xs flex items-center gap-1">
                    <span className="material-icons text-sm">schedule</span>
                    {service.duration} min
                  </p>
                </div>
                <span className="text-lg font-bold text-primary">
                  ${service.price}
                </span>
              </div>

              <p className="text-stone-600 dark:text-stone-300 text-sm italic mb-5 leading-relaxed line-clamp-2">
                {service.description}
              </p>

              <button className="w-full bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 py-3 rounded-lg font-bold text-xs uppercase tracking-widest hover:bg-primary hover:text-white transition-colors">
                Book Appointment
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default ServicesPage;