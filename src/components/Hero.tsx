import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calendar, Users, Home, Sparkles, SlidersHorizontal, ArrowDown } from 'lucide-react';
import { Room, BookingDetails } from '../types';

interface HeroProps {
  rooms: Room[];
  onTriggerBooking: (details: Partial<BookingDetails>) => void;
}

export default function Hero({ rooms, onTriggerBooking }: HeroProps) {
  const [formData, setFormData] = useState({
    checkIn: new Date().toISOString().split('T')[0],
    checkOut: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
    adults: 2,
    children: 0,
    roomType: rooms[0]?.id || ''
  });

  const [activeSlide, setActiveSlide] = useState(0);

  const heroBackgrounds = [
    'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1600&q=80', // Aman resort style
    'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1600&q=80', // Overwater villa style
    'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1600&q=80'  // Pool night style
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroBackgrounds.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroBackgrounds.length]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onTriggerBooking({
      checkIn: formData.checkIn,
      checkOut: formData.checkOut,
      adults: formData.adults,
      children: formData.children,
      roomType: formData.roomType
    });
  };

  const scrollDownToSanctuaries = () => {
    const targetElement = document.querySelector('#rooms');
    if (targetElement) {
      const offset = 85;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden" id="hero-arena">
      {/* Dynamic Background Image crossfade Slider */}
      {heroBackgrounds.map((bg, idx) => (
        <motion.div
          key={bg}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{
            opacity: idx === activeSlide ? 1 : 0,
            scale: idx === activeSlide ? 1 : 1.05,
          }}
          transition={{ duration: 1.8, cubicBezier: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${bg})` }}
        />
      ))}

      {/* Luxury Dark Radial Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/45 to-navy-950/70 z-1" />

      {/* Grid Pattern overlays */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#ad8343_1px,transparent_1px)] [background-size:16px_16px] z-1 pointer-events-none" />

      {/* Hero Core Content Layout */}
      <div className="relative w-full max-w-7xl mx-auto px-6 md:px-8 pt-24 pb-12 z-10 flex flex-col justify-center min-h-screen text-center">
        
        {/* Cinematic Header Text panel */}
        <div className="space-y-4 md:space-y-6 max-w-3xl mx-auto mb-10 select-none">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-gold-400/10 border border-gold-400/20 rounded-full text-gold-300 font-mono text-[10px] tracking-[0.25em] uppercase"
          >
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            An Uncompromising Sanctuary on the Indian Ocean
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.9 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-gold-50 tracking-wide font-normal leading-tight"
          >
            Where Ancient Spice <br />
            <span className="font-serif italic text-gold-350">Meets Modern Sovereignty</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-xs sm:text-sm md:text-base text-gray-300 max-w-2xl mx-auto font-sans font-light leading-relaxed tracking-wider"
          >
            Amara Ceylon stands gracefully on Sri Lanka's pristine southern cliffs. Discover custom beachfront villas, warm Ayurvedic waters, and premium Michelin-starred beachside bistros.
          </motion.p>
        </div>

        {/* Floating Booking Reservation Card (Responsive Engine) */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="w-full max-w-6xl mx-auto glass-effect rounded-2xl p-6 md:p-8 shadow-2xl border border-gold-400/20 gold-glow"
          id="hero-floating-booking-card"
        >
          <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5 text-left">
            
            {/* Check-In input field */}
            <div className="lg:col-span-3">
              <label className="block text-[10px] font-mono font-medium text-gold-300 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-gold-400" /> Check-In
              </label>
              <input
                type="date"
                required
                value={formData.checkIn}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => setFormData({ ...formData, checkIn: e.target.value })}
                className="w-full bg-navy-950/70 border border-gold-400/15 text-gold-100 rounded-lg p-3 text-xs md:text-sm focus:outline-none focus:border-gold-400/60 font-mono"
                id="hero-input-check-in"
              />
            </div>

            {/* Check-Out input field */}
            <div className="lg:col-span-3">
              <label className="block text-[10px] font-mono font-medium text-gold-300 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-gold-400" /> Check-Out
              </label>
              <input
                type="date"
                required
                value={formData.checkOut}
                min={formData.checkIn || new Date().toISOString().split('T')[0]}
                onChange={(e) => setFormData({ ...formData, checkOut: e.target.value })}
                className="w-full bg-navy-950/70 border border-gold-400/15 text-gold-100 rounded-lg p-3 text-xs md:text-sm focus:outline-none focus:border-gold-400/60 font-mono"
                id="hero-input-check-out"
              />
            </div>

            {/* Guests selection field */}
            <div className="lg:col-span-2">
              <label className="block text-[10px] font-mono font-medium text-gold-300 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-gold-500" /> Adults
              </label>
              <select
                value={formData.adults}
                onChange={(e) => setFormData({ ...formData, adults: parseInt(e.target.value) })}
                className="w-full bg-navy-950/70 border border-gold-400/15 text-gold-100 rounded-lg p-3 text-xs md:text-sm focus:outline-none focus:border-gold-400/60 font-mono transition-all cursor-pointer"
                id="hero-input-adults"
              >
                {[1, 2, 3, 4, 5, 6].map(num => (
                  <option className="bg-navy-900" key={num} value={num}>{num} Adult{num > 1 ? 's' : ''}</option>
                ))}
              </select>
            </div>

            {/* Children dropdown field */}
            <div className="lg:col-span-2">
              <label className="block text-[10px] font-mono font-medium text-gold-300 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-gold-500" /> Children
              </label>
              <select
                value={formData.children}
                onChange={(e) => setFormData({ ...formData, children: parseInt(e.target.value) })}
                className="w-full bg-navy-950/70 border border-gold-400/15 text-gold-100 rounded-lg p-3 text-xs md:text-sm focus:outline-none focus:border-gold-400/60 font-mono transition-all cursor-pointer"
                id="hero-input-children"
              >
                {[0, 1, 2, 3, 4].map(num => (
                  <option className="bg-navy-900" key={num} value={num}>{num} Child{num !== 1 ? 'ren' : ''}</option>
                ))}
              </select>
            </div>

            {/* Room choice dropdown */}
            <div className="lg:col-span-2">
              <label className="block text-[10px] font-mono font-medium text-gold-300 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                <Home className="w-3.5 h-3.5 text-gold-400" /> Sanctuary Pavilion
              </label>
              <div className="grid grid-cols-12 gap-2">
                <select
                  value={formData.roomType}
                  onChange={(e) => setFormData({ ...formData, roomType: e.target.value })}
                  className="col-span-12 w-full bg-navy-950/70 border border-gold-400/15 text-gold-100 rounded-lg p-3 text-xs md:text-sm focus:outline-none focus:border-gold-400/60 font-serif transition-all cursor-pointer"
                  id="hero-input-room-type"
                >
                  {rooms.map(room => (
                    <option className="bg-navy-900 text-gold-100" key={room.id} value={room.id}>
                      {room.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Availability button action */}
            <div className="lg:col-span-12 mt-2 lg:mt-3 border-t border-gold-400/5 pt-4 flex flex-col md:flex-row justify-between items-center gap-4">
              <span className="text-[10px] text-gray-400 font-mono flex items-center gap-2">
                <SlidersHorizontal className="w-3.5 h-3.5 text-gold-400/60" /> Pre-order custom options (inclusive helicopter transfers, spa slots) inside.
              </span>
              <button
                type="submit"
                className="w-full md:w-auto bg-gradient-to-r from-gold-400 to-gold-500 hover:from-gold-500 hover:to-gold-600 text-navy-950 font-mono text-xs tracking-wider uppercase font-bold py-3.5 px-8 rounded-lg shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 cursor-pointer"
                id="hero-search-availability-btn"
              >
                Secure Sanctuary Availability
              </button>
            </div>
          </form>
        </motion.div>

        {/* Scroll down mouse indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          onClick={scrollDownToSanctuaries}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-pointer z-10 select-none text-[10px] font-mono text-gold-400/70 hover:text-gold-300 transition-colors"
          id="scroll-indicator-btn"
        >
          <span>EXPLORE SANCTUARY</span>
          <ArrowDown className="w-4 h-4 text-gold-400" />
        </motion.div>
      </div>
    </div>
  );
}
