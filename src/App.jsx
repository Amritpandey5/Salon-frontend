import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import StylistsPage from './pages/StylistsPage';
import StylistProfilePage from './pages/StylistProfilePage';
import BookingFlow from './pages/BookingFlow';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';
import AdminBookingsPage from './pages/AdminBookingsPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import { getServices } from "./services/serviceService";

function App() {
  const [currentView, setCurrentView] = useState('login');
  const [selectedStylist, setSelectedStylist] = useState(null);
  const [selectedService, setSelectedService] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // ✅ Auto login if token exists
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setCurrentView("home");
    }
  }, []);



  // Theme load
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  // ✅ Navigation handler
  const navigateTo = (view, payload) => {
    if (view === 'stylist-profile' && payload) {
      setSelectedStylist(payload);
    }
    if (view === 'booking' && payload) {
      setSelectedService(payload);
    }

    setCurrentView(view);
    window.scrollTo(0, 0);
  };

  // ✅ Render views
  const renderView = () => {
    switch (currentView) {
      case 'login':
        return <LoginPage onNavigate={navigateTo} />;

      case 'register':
        return <RegisterPage onNavigate={navigateTo} />;

      case 'home':
        return <HomePage onNavigate={navigateTo} />;

      case 'services':
        return <ServicesPage onNavigate={navigateTo} />;

      case 'stylists':
        return <StylistsPage onNavigate={navigateTo} />;

      case 'stylist-profile':
        return <StylistProfilePage stylist={selectedStylist} onNavigate={navigateTo} />;

      case 'booking':
        return <BookingFlow initialService={selectedService} onNavigate={navigateTo} />;

      case 'user-dashboard':
        return <UserDashboard onNavigate={navigateTo} />;

      case 'admin-dashboard':
        return <AdminDashboard onNavigate={navigateTo} />;

      case 'admin-bookings':
        return <AdminBookingsPage onNavigate={navigateTo} />;

      default:
        return <HomePage onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto relative bg-background-light dark:bg-background-dark text-stone-800 dark:text-stone-200 transition-colors duration-500 shadow-2xl">

      {/* Navbar */}
      <Navbar
        onNavigate={navigateTo}
        isDarkMode={isDarkMode}
        onToggleDark={() => setIsDarkMode(prev => !prev)}
      />

      {/* Main Content */}
      <main className="flex-grow pt-16">
        {renderView()}
      </main>

      {/* Bottom Nav */}
      {!['admin-dashboard', 'admin-bookings', 'booking'].includes(currentView) && (
        <BottomNav currentView={currentView} onNavigate={navigateTo} />
      )}
    </div>
  );
}

export default App;