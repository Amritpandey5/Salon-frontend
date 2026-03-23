
import React, { useEffect, useState } from 'react';
import { getServices } from '../services/serviceService';
import { getStylist } from '../services/stylistService';
import { getBookedSlots } from '../services/bookingsService';

const BookingFlow = ({ initialService, onNavigate }) => {
  const [step, setStep] = useState(1);

  const [services, setServices] = useState([]);
  const [stylist, setStylist] = useState([]);

  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const [selectedServices, setSelectedServices] = useState(initialService ? [initialService] : []);

  const [selectedStylistId, setSelectedStylistId] = useState(null);

  const [selectedDate, setSelectedDate] = useState(new Date().toISOString());
  const [selectedTime, setSelectedTime] = useState('10:00 AM');

  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  // console.log(stylist);



  useEffect(() => {
    const fetchData = async () => {
      try {
        const servicesData = await getServices();
        const stylistData = await getStylist();
        // console.log(stylistData);

        setServices(servicesData || []);
        setStylist(stylistData || []);
      } catch (error) {
        console.error('Error in fetching data:', error);
      }
      finally {
        setLoading(false)
      }
    };
    fetchData();
  }, []);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const bookingsData = getBookedSlots();
        // console.log(bookingsData);
        setBookings(bookingsData);
      } catch (error) {
        console.error("Error in fetching data :", error);
      }
    }
    fetchBookings();
  }, [selectedDate])

  const isSlotAvailable = (time) => {
    if (!bookings.length) return true;

    // no stylist selected → check if ANY stylist is free
    if (!selectedStylistId) {
      const stylists = stylist;
      // console.log('stylistArry:', stylists);

      return stylists.some(stylist =>
        !bookings.some(
          b => b.time === time && b.stylist._id === stylist
        )
      );
    }


    // stylist selected → check only that stylist
    return !bookings.some(
      b => b.time === time && b.stylist._id === selectedStylistId
    );
  };

  const filterServices = services.filter((s) =>
    s.name?.toLowerCase().includes(search.toLowerCase())
  );

  const totalPrice = selectedServices.reduce((sum, s) => sum + (s.price || 0), 0);

  const toggleService = (service) => {
    const exists = selectedServices.find(
      (s) => (s.id || s._id) === (service.id || service._id)
    );

    if (exists) {
      setSelectedServices(
        selectedServices.filter(
          (s) => (s.id || s._id) !== (service.id || service._id)
        )
      );
    } else {
      setSelectedServices([...selectedServices, service]);
    }
  };

  const nextStep = () => setStep((s) => Math.min(s + 1, 3));
  const prevStep = () => {
    if (step === 1) onNavigate('home');
    else setStep(s => s - 1);
  };

  if (loading) {
    return <div className='p-6 text-center'>Loading...</div>
  }



  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-8 animate-in slide-in-from-right duration-300">
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold">Select Stylist</h2>
                <button className="text-sm font-medium text-primary">View Bios</button>
              </div>
              <div className="flex overflow-x-auto gap-4 hide-scrollbar pb-2 snap-x">
                <div
                  onClick={() => setSelectedStylistId('none')}
                  className={`snap-start flex-shrink-0 w-24 flex flex-col items-center gap-2 cursor-pointer transition-all ${selectedStylistId === 'none' ? 'scale-110' : 'opacity-60'}`}
                >
                  <div className={`relative w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-all ${selectedStylistId === 'none' ? 'bg-primary ring-4 ring-primary/20' : 'bg-gray-200'}`}>
                    <span className="material-icons text-white text-3xl">people</span>
                    {selectedStylistId === 'none' && <div className="absolute bottom-1 right-1 bg-white rounded-full p-1 shadow-sm"><span className="material-icons text-primary text-xs font-bold">check</span></div>}
                  </div>

                  <span className={`text-[10px] font-bold uppercase tracking-widest text-center ${selectedStylistId === 'none' ? 'text-primary' : ''}`}>No Preference</span>
                </div>

                {stylist.map((s) => (
                  <div
                    key={s._id}
                    onClick={() => setSelectedStylistId(s._id)}
                    className={`snap-start flex-shrink-0 w-24 flex flex-col items-center gap-2 cursor-pointer transition-all ${selectedStylistId === s._id ? 'scale-110' : 'opacity-60'}`}
                  >
                    <div className={`relative w-16 h-16 rounded-full overflow-hidden transition-all ${selectedStylistId === s._id ? 'ring-4 ring-primary ring-offset-2' : ''}`}>
                      <img alt={s.name} className="w-full h-full object-cover" src={s.image} />
                    </div>
                    <span className={`text-[10px] font-bold uppercase tracking-widest text-center ${selectedStylistId === s._id ? 'text-primary' : ''}`}>{s.name.split(' ')[0]}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-6">
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="material-icons text-gray-400">search</span>
                </span>
                <input value={search} onChange={(e) => setSearch(e.target.value)} className="block w-full pl-10 pr-3 py-3 border-none rounded-2xl bg-white dark:bg-surface-dark text-stone-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-primary/50 shadow-sm" placeholder="Search services..." type="text" />
              </div>
              <div className="space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-4 flex items-center gap-2">
                  <span className="material-icons text-primary text-lg">star</span>
                  Popular Services
                </h3>
                {filterServices.map((service) => {
                  const isSelected = selectedServices.find(
                    (s) => (s.id || s._id) === (service.id || service._id)
                  );
                  return (
                    <div
                      key={service._id}
                      onClick={() => toggleService(service)}
                      className={`rounded-2xl p-4 shadow-sm border-2 transition-all cursor-pointer relative overflow-hidden ${isSelected ? 'bg-white dark:bg-surface-dark border-primary' : 'bg-gray-50 dark:bg-surface-dark/40 border-transparent hover:border-gray-200'}`}
                    >
                      <div className="flex justify-between items-start gap-4">
                        <div className="flex-1">
                          <h4 className="font-bold text-gray-900 dark:text-white text-base mb-1 font-editorial italic">{service.name}</h4>
                          <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed">{service.description}</p>
                          <div className="mt-3 flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                            <span className="flex items-center gap-1"><span className="material-icons text-sm">schedule</span> {service.duration} min</span>
                            <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                            <span className={`${isSelected ? 'text-primary' : 'text-gray-900 dark:text-white'}`}>${service.price}</span>
                          </div>
                        </div>
                        <button className={`w-8 h-8 rounded-full flex items-center justify-center shadow-md transition-all ${isSelected ? 'bg-primary text-white scale-110' : 'bg-white dark:bg-gray-800 text-gray-400'}`}>
                          <span className="material-icons text-lg">{isSelected ? 'check' : 'add'}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        );

      case 2:
        const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
        const today = new Date();
        today.setHours(0, 0, 0, 0); // normalize time
        const timeSlots = ['09:00 AM', '10:00 AM', '11:30 AM', '01:00 PM', '02:30 PM', '04:00 PM'];
        return (
          <div className="space-y-8 animate-in slide-in-from-right duration-300">
            <section className="bg-white dark:bg-surface-dark rounded-3xl p-6 shadow-xl border border-primary/10">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold font-editorial">{monthNames[currentMonth]} {currentYear}</h2>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      if (currentMonth === 0) {
                        setCurrentMonth(11);
                        setCurrentYear((y) => y - 1);
                      } else {
                        setCurrentMonth((m) => m - 1)
                      }
                    }}
                    className='p-2 rounded-full hover:bg-gray-100 transition-colors'
                  >
                    <span className="material-icons">chevron_left</span>
                  </button>
                  <button
                    onClick={() => {
                      if (currentMonth === 11) {
                        setCurrentMonth(0);
                        setCurrentYear((y) => y + 1);
                      } else {
                        setCurrentMonth((m) => m + 1);
                      }
                    }}
                    className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                  >
                    <span className="material-icons">chevron_right</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-y-4 text-center">
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                  <span key={i} className="text-[10px] font-bold text-gray-400">{d}</span>
                ))}
                {[...Array(daysInMonth)].map((_, i) => {
                  const day = i + 1;

                  const currentDateObj = new Date(currentYear, currentMonth, day);

                  const isPast = currentDateObj < today;

                  // ✅ FIX
                  const isSelected =
                    selectedDate === `${monthNames[currentMonth]} ${day}`;

                  return (
                    <button
                      key={day}
                      disabled={isPast}
                      onClick={() =>
                        setSelectedDate(`${monthNames[currentMonth]} ${day}`)
                      }
                      className={`aspect-square flex items-center justify-center rounded-xl text-sm font-bold transition-all 
                         ${isPast
                          ? 'text-gray-300 cursor-not-allowed' // ❌ past dates style
                          : isSelected
                            ? 'bg-primary text-white scale-110 shadow-lg shadow-primary/30'
                            : 'hover:bg-primary/10 text-stone-700 dark:text-stone-300'
                        }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </section>


            <section>
              <h3 className="text-lg font-bold mb-4 font-editorial">Available Slots</h3>
              <div className="grid grid-cols-2 gap-3">
                {timeSlots.map(time => {
                  const available = isSlotAvailable(time);

                  return (
                    <button
                      key={time}
                      disabled={!available}
                      onClick={() => available && setSelectedTime(time)}
                      className={`py-4 rounded-2xl font-bold text-xs uppercase tracking-widest border-2 transition-all ${!available
                          ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                          : selectedTime === time
                            ? 'bg-primary border-primary text-white'
                            : 'bg-white dark:bg-surface-dark border-stone-100 dark:border-stone-800 text-stone-600'
                        }`}
                    >
                      {time}
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        );

      case 3:
        return (
          <div className="space-y-8 animate-in zoom-in duration-300">
            <div className="bg-white dark:bg-surface-dark rounded-3xl p-6 shadow-xl border border-primary/10 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
              <h2 className="text-2xl font-bold mb-6 font-editorial italic">Final Review</h2>

              <div className="space-y-6 relative z-10">
                <div className="flex justify-between items-center pb-4 border-b border-gray-100 dark:border-gray-800">
                  <div>
                    <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-1">Date & Time</p>
                    <p className="text-sm font-bold">{selectedDate}, 2023 • {selectedTime}</p>
                  </div>
                  <button onClick={() => setStep(2)} className="material-icons text-primary text-sm">edit</button>
                </div>

                <div className="pb-4 border-b border-gray-100 dark:border-gray-800">
                  <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-3">Selected Services</p>
                  <div className="space-y-3">
                    {selectedServices.map(s => (
                      <div key={s._id} className="flex justify-between text-sm font-bold">
                        <span className="font-editorial italic font-medium">{s.name}</span>
                        <span>${s.price}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 space-y-2">
                  <div className="flex justify-between text-xs text-gray-500 font-bold uppercase tracking-widest">
                    <span>Subtotal</span>
                    <span>${totalPrice}</span>
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 font-bold uppercase tracking-widest">
                    <span>Tax (10%)</span>
                    <span>${(totalPrice * 0.1).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between pt-4 text-2xl font-bold text-primary border-t border-gray-100 dark:border-gray-800">
                    <span className="font-editorial">Total</span>
                    <span>${(totalPrice * 1.1).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest ml-1">Special Requests</p>
              <textarea
                className="w-full bg-white dark:bg-surface-dark rounded-2xl border-none focus:ring-2 focus:ring-primary/50 shadow-sm p-4 text-sm font-light italic"
                placeholder="Any special requests or notes for the stylist..."
                rows={3}
              />
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark pb-32">
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md px-6 py-4 flex items-center justify-between border-b border-stone-100 dark:border-stone-800 max-w-md mx-auto">
        <button onClick={prevStep} className="p-2 -ml-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-all">
          <span className="material-icons">arrow_back</span>
        </button>
        <div className="text-center">
          <h1 className="text-xs uppercase font-bold tracking-[0.2em] text-gray-400">Step {step} of 3</h1>
          <p className="text-sm font-bold font-editorial italic">
            {step === 1 ? 'Select Services' : step === 2 ? 'Date & Time' : 'Final Review'}
          </p>
        </div>
        <button className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-red-500 transition-colors" onClick={() => onNavigate('home')}>Cancel</button>
      </header>

      <main className="px-6 pt-24">
        {renderStep()}
      </main>

      <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-white via-white dark:from-background-dark dark:via-background-dark to-transparent z-40 max-w-md mx-auto">
        <div className="bg-charcoal dark:bg-surface-dark rounded-3xl p-5 flex items-center justify-between shadow-2xl border border-white/5 group overflow-hidden">
          <div className="relative z-10">
            <p className="text-[10px] uppercase font-bold text-primary tracking-widest mb-1">Estimated Total</p>
            <p className="text-xl font-bold text-white">${(totalPrice).toFixed(2)}</p>
          </div>
          <button
            disabled={selectedServices.length === 0}
            onClick={step === 3 ? () => onNavigate('user-dashboard') : nextStep}
            className={`px-8 py-4 rounded-2xl font-bold text-xs uppercase tracking-widest transition-all relative z-10 flex items-center gap-2 ${selectedServices.length === 0
              ? 'bg-gray-700 text-gray-400 cursor-not-allowed opacity-50'
              : 'bg-primary text-white hover:bg-primary-dark active:scale-95 shadow-lg shadow-primary/20'
              }`}
          >
            {step === 3 ? 'Confirm Booking' : 'Continue'}
            <span className="material-icons text-sm">arrow_forward</span>
          </button>
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>
        </div>
      </div>
    </div>
  );
};

export default BookingFlow;
