import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Users, Coffee, PlaneTakeoff, ShieldCheck, Heart, CreditCard, Sparkles, Check } from 'lucide-react';
import { Room, BookingDetails, Currency } from '../../types';
import { CURRENCIES } from '../../data/mockData';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedRoom: Room | null;
  rooms: Room[];
  initialBookingDetails?: Partial<BookingDetails>;
  selectedCurrency: Currency;
  activePromoCode?: string;
  setActivePromoCode?: (code: string) => void;
}

export default function BookingModal({
  isOpen,
  onClose,
  selectedRoom,
  rooms,
  initialBookingDetails,
  selectedCurrency,
  activePromoCode = '',
  setActivePromoCode
}: BookingModalProps) {
  const [activeRoom, setActiveRoom] = useState<Room | null>(selectedRoom);
  const [step, setStep] = useState<1 | 2 | 3>(1);

  const [form, setForm] = useState<BookingDetails>({
    checkIn: initialBookingDetails?.checkIn || new Date().toISOString().split('T')[0],
    checkOut: initialBookingDetails?.checkOut || new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
    adults: initialBookingDetails?.adults || 2,
    children: initialBookingDetails?.children || 0,
    roomType: selectedRoom?.id || rooms[0]?.id || '',
    extraRequests: '',
    fullName: '',
    email: '',
    phone: '',
    hasBreakfast: true,
    airportPickup: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Custom validations and promotional tracking
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // Reset states on open transition
  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setIsSuccess(false);
      setErrors({});
      setPromoError('');
      setForm({
        checkIn: initialBookingDetails?.checkIn || new Date().toISOString().split('T')[0],
        checkOut: initialBookingDetails?.checkOut || new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
        adults: initialBookingDetails?.adults || 2,
        children: initialBookingDetails?.children || 0,
        roomType: selectedRoom?.id || rooms[0]?.id || '',
        extraRequests: initialBookingDetails?.extraRequests || '',
        fullName: '',
        email: '',
        phone: '',
        hasBreakfast: true,
        airportPickup: false
      });
      setPromoInput(activePromoCode || '');
    }
  }, [isOpen]);

  // Sync active room if the rooms trigger changes
  useEffect(() => {
    if (selectedRoom) {
      setActiveRoom(selectedRoom);
      setForm(prev => ({ ...prev, roomType: selectedRoom.id }));
    }
  }, [selectedRoom]);

  // Sync active room when building selections inside the modal dropdown
  useEffect(() => {
    const room = rooms.find(r => r.id === form.roomType);
    if (room) {
      setActiveRoom(room);
    }
  }, [form.roomType, rooms]);

  if (!isOpen) return null;

  // Promotion code discounts map
  const promoDiscountPct = () => {
    if (!activePromoCode) return 0;
    const code = activePromoCode.toUpperCase().trim();
    if (code === 'CEYLON20') return 0.20;
    if (code === 'HONEYMOON15') return 0.15;
    if (code === 'EARLYBIRD10') return 0.10;
    return 0;
  };

  const handleApplyPromo = () => {
    setPromoError('');
    const code = promoInput.toUpperCase().trim();
    if (!code) {
      setPromoError('Please specify a promotion code.');
      return;
    }
    if (['CEYLON20', 'HONEYMOON15', 'EARLYBIRD10'].includes(code)) {
      if (setActivePromoCode) {
        setActivePromoCode(code);
      }
    } else {
      setPromoError('Invalid Ceylon promotional code. Seek our offer cards under Special Offers.');
    }
  };

  // Pricing math
  const nightsCount = () => {
    const start = new Date(form.checkIn);
    const end = new Date(form.checkOut);
    const diff = end.getTime() - start.getTime();
    const nights = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return nights > 0 ? nights : 1;
  };

  const calculateBaseCostBeforeDiscount = () => {
    const priceUsd = activeRoom ? activeRoom.pricePerNight : 300;
    return priceUsd * nightsCount();
  };

  const calculateBaseCost = () => {
    const subtotal = calculateBaseCostBeforeDiscount();
    const discount = subtotal * promoDiscountPct();
    return subtotal - discount;
  };

  const calculateDiscountAmount = () => {
    const subtotal = calculateBaseCostBeforeDiscount();
    return subtotal * promoDiscountPct();
  };

  const calculateAddonsCost = () => {
    let cost = 0;
    const nights = nightsCount();
    if (form.hasBreakfast) {
      cost += 35 * (form.adults + form.children) * nights; // $35/person per day
    }
    if (form.airportPickup) {
      cost += 90; // $90 fixed luxury transit fee
    }
    return cost;
  };

  const calculateTotalUsd = () => {
    return calculateBaseCost() + calculateAddonsCost();
  };

  const convertPrice = (usdVal: number) => {
    return Math.round(usdVal * selectedCurrency.rateToUsd);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    
    if (step < 2) {
      // Step 1 Validation
      const start = new Date(form.checkIn);
      const end = new Date(form.checkOut);
      if (end <= start) {
        setErrors({ date: 'Check-out date must be strictly after check-in date.' });
        return;
      }
      setStep(2);
    } else if (step === 2) {
      // Step 2 Validation
      const errs: { [key: string]: string } = {};
      if (form.fullName.trim().length < 3) {
        errs.fullName = 'Full guest name must be at least 3 characters.';
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        errs.email = 'Please provide a valid email format for Ceylon receipt dispatches.';
      }
      if (form.phone.trim().length < 8) {
        errs.phone = 'Please provide a valid primary cell telephone number.';
      }
      
      if (Object.keys(errs).length > 0) {
        setErrors(errs);
        return;
      }

      setIsSubmitting(true);
      // Simulate real-time API latency
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSuccess(true);
        setStep(3);
      }, 1800);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-navy-950/80 backdrop-blur-md"
          id="booking-backdrop"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: 'spring', damping: 25, stiffness: 350 }}
          className="relative w-full max-w-4xl text-left glass-effect rounded-2xl overflow-hidden shadow-2xl border border-gold-400/20 max-h-[90vh] flex flex-col z-10"
          id="booking-modal-container"
        >
          {/* Header */}
          <div className="p-6 border-b border-gold-400/10 flex justify-between items-center bg-navy-900/90 shrink-0">
            <div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-gold-400 animate-pulse" />
                <span className="font-mono text-xs uppercase tracking-widest text-gold-400">Amara Ceylon Boutique Reservation</span>
              </div>
              <h2 className="text-2xl font-serif text-gold-100 font-medium tracking-wide">
                {step === 3 ? 'Booking Confirmed' : 'Configure Your Luxury Escape'}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-gold-300 hover:text-gold-100 bg-navy-900 hover:bg-gold-500/10 rounded-full border border-gold-400/10 transition-all cursor-pointer"
              aria-label="Close booking modal"
              id="close-booking-btn"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Stepper indicators */}
          {step < 3 && (
            <div className="bg-navy-900/40 border-b border-gold-400/5 py-3 px-6 flex justify-center gap-8 text-xs font-mono tracking-wider text-gray-400 shrink-0 select-none">
              <span className={`flex items-center gap-2 ${step >= 1 ? 'text-gold-400 font-medium' : ''}`}>
                <span className="w-5 h-5 rounded-full flex items-center justify-center border border-gold-400/40 text-xs bg-navy-950">1</span>
                SANCTUARY CONFIG
              </span>
              <span className="text-gold-500/30">/</span>
              <span className={`flex items-center gap-2 ${step >= 2 ? 'text-gold-400 font-medium' : ''}`}>
                <span className="w-5 h-5 rounded-full flex items-center justify-center border border-gold-400/40 text-xs bg-navy-950">2</span>
                GUEST CREATION
              </span>
            </div>
          )}

          {/* Content dynamic zones */}
          <div className="flex-1 overflow-y-auto p-6 md:p-8 shrink-1">
            {step === 1 && (
              <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Options panel */}
                <div className="lg:col-span-7 space-y-6">
                  {/* Select Room type custom option */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-gold-300 mb-2">Select Your Sanctuary Pavilion</label>
                    <select
                      value={form.roomType}
                      onChange={(e) => setForm({ ...form, roomType: e.target.value })}
                      className="w-full bg-navy-900/90 text-gold-100 border border-gold-400/20 rounded-lg p-3 text-sm focus:outline-none focus:border-gold-400 transition-all font-serif"
                      id="room-selector-dropdown"
                    >
                      {rooms.map(r => (
                        <option key={r.id} value={r.id}>
                          {r.name} — from {selectedCurrency.symbol}{convertPrice(r.pricePerNight)} / Night
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Dates schedule */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-gold-300 mb-2 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-gold-400" />
                        Check-In Date
                      </label>
                      <input
                        type="date"
                        required
                        value={form.checkIn}
                        min={new Date().toISOString().split('T')[0]}
                        onChange={(e) => setForm({ ...form, checkIn: e.target.value })}
                        className="w-full bg-navy-900/90 text-gold-100 border border-gold-400/20 rounded-lg p-3 text-sm focus:outline-none focus:border-gold-400 transition-all font-mono"
                        id="form-check-in-date"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-gold-300 mb-2 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-gold-400" />
                        Check-Out Date
                      </label>
                      <input
                        type="date"
                        required
                        value={form.checkOut}
                        min={form.checkIn || new Date().toISOString().split('T')[0]}
                        onChange={(e) => setForm({ ...form, checkOut: e.target.value })}
                        className="w-full bg-navy-900/90 text-gold-100 border border-gold-400/20 rounded-lg p-3 text-sm focus:outline-none focus:border-gold-400 transition-all font-mono"
                        id="form-check-out-date"
                      />
                    </div>
                  </div>

                  {/* Guests counter */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-gold-300 mb-2 flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-gold-400" />
                        Adults ({activeRoom?.capacityAdults} max)
                      </label>
                      <select
                        value={form.adults}
                        onChange={(e) => setForm({ ...form, adults: parseInt(e.target.value) })}
                        className="w-full bg-navy-900/90 text-gold-100 border border-gold-400/20 rounded-lg p-3 text-sm focus:outline-none focus:border-gold-400 transition-all font-mono"
                        id="form-adults-count"
                      >
                        {[1, 2, 3, 4, 5, 6].map(num => (
                          <option key={num} value={num}>{num} Adult{num > 1 ? 's' : ''}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-gold-300 mb-2 flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-gold-500" />
                        Children
                      </label>
                      <select
                        value={form.children}
                        onChange={(e) => setForm({ ...form, children: parseInt(e.target.value) })}
                        className="w-full bg-navy-900/90 text-gold-100 border border-gold-400/20 rounded-lg p-3 text-sm focus:outline-none focus:border-gold-400 transition-all font-mono"
                        id="form-children-count"
                      >
                        {[0, 1, 2, 3, 4].map(num => (
                          <option key={num} value={num}>{num} Clildren</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Enhancements Add-ons */}
                  <div className="border-t border-gold-400/10 pt-5 space-y-3">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-gold-400 mb-2">Bespoke Enhancements</h4>
                    
                    <label className="flex items-start gap-3 p-3 rounded-lg bg-navy-900/40 border border-gold-400/5 hover:border-gold-500/20 transition-all cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={form.hasBreakfast}
                        onChange={(e) => setForm({ ...form, hasBreakfast: e.target.checked })}
                        className="mt-1 accent-gold-500"
                        id="breakfast-addon-checkbox"
                      />
                      <div>
                        <div className="text-xs font-semibold text-gold-200 flex items-center gap-1">
                          <Coffee className="w-3.5 h-3.5 text-gold-400" /> Gourmet Champagne Breakfast Bedside
                        </div>
                        <p className="text-[11px] text-gray-400 mt-0.5">Organic fresh bakers, Ceylon premium light brew, & caviar selections. (+{selectedCurrency.symbol}{convertPrice(35)} per guest daily)</p>
                      </div>
                    </label>

                    <label className="flex items-start gap-3 p-3 rounded-lg bg-navy-900/40 border border-gold-400/5 hover:border-gold-500/20 transition-all cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={form.airportPickup}
                        onChange={(e) => setForm({ ...form, airportPickup: e.target.checked })}
                        className="mt-1 accent-gold-500"
                        id="airport-addon-checkbox"
                      />
                      <div>
                        <div className="text-xs font-semibold text-gold-200 flex items-center gap-1">
                          <PlaneTakeoff className="w-3.5 h-3.5 text-gold-400" /> Executive Chauffeur Airport Pickup
                        </div>
                        <p className="text-[11px] text-gray-400 mt-0.5">Seamless climate-controlled Wi-Fi luxury sedan pickup directly from Colombo Airport (BIA). (+{selectedCurrency.symbol}{convertPrice(90)} flat upgrade)</p>
                      </div>
                    </label>
                  </div>

                  {/* Promotional Code Segment */}
                  <div className="border-t border-gold-400/10 pt-5 space-y-3">
                    <label className="block text-xs font-mono uppercase tracking-wider text-gold-300">Promotional Code</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => {
                          setPromoInput(e.target.value);
                          setPromoError('');
                        }}
                        placeholder="e.g. CEYLON20, HONEYMOON15"
                        className="flex-1 bg-navy-900/95 text-gold-100 border border-gold-400/20 rounded-lg p-3 text-xs focus:outline-none focus:border-gold-400 transition-all font-mono uppercase"
                        id="form-promo-input"
                      />
                      <button
                        type="button"
                        onClick={handleApplyPromo}
                        className="bg-navy-950 hover:bg-gold-500/10 text-gold-400 border border-gold-400/30 px-5 py-2 rounded-lg text-xs font-mono transition-all cursor-pointer hover:border-gold-400"
                        id="apply-promo-btn"
                      >
                        Apply Code
                      </button>
                    </div>

                    {promoError && (
                      <p className="text-[11px] text-red-400 font-mono" id="promo-error-msg">{promoError}</p>
                    )}

                    {activePromoCode && (
                      <div className="flex items-center justify-between p-3 bg-gold-400/10 border border-gold-400/35 rounded-lg text-xs text-gold-300" id="active-promo-badge">
                        <span className="flex items-center gap-1.5 font-mono">
                          <Check className="w-[18px] h-[18px] text-green-400" /> CODE: <strong className="text-gold-200">{activePromoCode}</strong> APPLIED
                        </span>
                        <span className="font-semibold text-gold-200 font-mono">
                          ({promoDiscountPct() * 100}% DIRECT OFF)
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            if (setActivePromoCode) setActivePromoCode('');
                            setPromoInput('');
                          }}
                          className="text-gray-400 hover:text-gold-200 underline font-mono text-[10px] cursor-pointer"
                          id="btn-remove-promo"
                        >
                          Remove
                        </button>
                      </div>
                    )}
                  </div>

                  {errors.date && (
                    <p className="text-[11px] text-red-400 font-mono mt-2" id="checkout-date-error-msg">{errors.date}</p>
                  )}
                </div>

                {/* Right Summary column */}
                <div className="lg:col-span-12 xl:col-span-5 bg-navy-900/60 border border-gold-400/15 rounded-xl p-5 md:p-6 space-y-5 flex flex-col justify-between">
                  <div className="space-y-4">
                    <h3 className="text-xs font-mono uppercase tracking-wider text-gold-400 border-b border-gold-400/10 pb-2">Your Sanctuary Summary</h3>
                    
                    {activeRoom && (
                      <div className="space-y-3">
                        <img
                          src={activeRoom.images[0].replace('w=1200', 'w=600&q=75')}
                          alt={activeRoom.name}
                          className="w-full h-32 object-cover rounded-lg border border-gold-550/10"
                        />
                        <div className="space-y-1">
                          <h4 className="font-serif text-lg text-gold-100 font-medium">{activeRoom.name}</h4>
                          <p className="text-xs text-gray-400 flex items-center gap-2">
                            <span>{activeRoom.sqft} SQFT</span>
                            <span>•</span>
                            <span>{activeRoom.bedType}</span>
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="border-t border-gold-400/10 pt-4 space-y-2.5 text-xs text-gray-300">
                      <div className="flex justify-between">
                        <span>Duration:</span>
                        <span className="font-mono">{nightsCount()} Night{nightsCount() > 1 ? 's' : ''}</span>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <span>Base Lodge:</span>
                        {activePromoCode ? (
                          <div className="flex items-center gap-2 font-mono">
                            <span className="line-through text-gray-500 font-light text-[11px]">
                              {selectedCurrency.symbol}{convertPrice(calculateBaseCostBeforeDiscount()).toLocaleString()}
                            </span>
                            <span className="text-gold-200">
                              {selectedCurrency.symbol}{convertPrice(calculateBaseCost()).toLocaleString()}
                            </span>
                          </div>
                        ) : (
                          <span className="font-mono text-gold-200">
                            {selectedCurrency.symbol}{convertPrice(calculateBaseCostBeforeDiscount()).toLocaleString()}
                          </span>
                        )}
                      </div>

                      {activePromoCode && (
                        <div className="flex justify-between text-[11px] text-green-400 font-mono">
                          <span>• Promo Code Discount ({activePromoCode}):</span>
                          <span>-{selectedCurrency.symbol}{convertPrice(calculateDiscountAmount()).toLocaleString()}</span>
                        </div>
                      )}
                      
                      {form.hasBreakfast && (
                        <div className="flex justify-between text-[11px] text-gray-400">
                          <span>+ Premium Breakfasts:</span>
                          <span className="font-mono">
                            {selectedCurrency.symbol}{convertPrice(35 * (form.adults + form.children) * nightsCount()).toLocaleString()}
                          </span>
                        </div>
                      )}

                      {form.airportPickup && (
                        <div className="flex justify-between text-[11px] text-gray-400">
                          <span>+ VIP Airside Chauffeur:</span>
                          <span className="font-mono">{selectedCurrency.symbol}{convertPrice(90).toLocaleString()}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="border-t border-gold-400/15 pt-4 mt-4 space-y-4">
                    <div className="flex justify-between items-baseline">
                      <span className="text-xs uppercase tracking-wider text-gold-300">Total Price:</span>
                      <span className="text-2xl font-serif font-bold text-gold-400 font-mono">
                        {selectedCurrency.symbol}{convertPrice(calculateTotalUsd()).toLocaleString()}
                      </span>
                    </div>

                    <p className="text-[10px] text-gray-500 leading-relaxed flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-gold-500 shrink-0" />
                      Cancellation is entirely free up to 72 hours prior to flight check-ins.
                    </p>

                    <button
                      type="submit"
                      className="w-full bg-gold-400 hover:bg-gold-500 text-navy-950 font-semibold py-3 px-4 rounded-lg text-xs tracking-widest uppercase transition-all shadow-lg shadow-gold-500/15 cursor-pointer hover:-translate-y-0.5 active:translate-y-0"
                      id="proceed-to-guest-steps"
                    >
                      Configure Guests Info →
                    </button>
                  </div>
                </div>
              </form>
            )}

            {step === 2 && (
              <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto">
                <div className="p-4 bg-navy-900/40 rounded-xl border border-gold-400/10 mb-6 flex items-center justify-between text-xs">
                  <div className="text-gray-400">
                    <div>SANCTUARY: <span className="text-gold-200 font-semibold">{activeRoom?.name}</span></div>
                    <div className="mt-0.5">DATES: <span className="font-mono text-gold-200">{form.checkIn} to {form.checkOut}</span> ({nightsCount()} nights)</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-gold-400 underline cursor-pointer hover:text-gold-200"
                    id="back-to-step-one-btn"
                  >
                    Modify
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-gold-300 mb-1.5">Full Guest Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Lady Charlotte Vane"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className="w-full bg-navy-900/90 text-gold-100 border border-gold-400/20 rounded-lg p-3 text-sm focus:outline-none focus:border-gold-400 transition-all font-serif"
                      id="form-full-name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-gold-300 mb-1.5">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. charlotte@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-navy-900/90 text-gold-100 border border-gold-400/20 rounded-lg p-3 text-sm focus:outline-none focus:border-gold-400 transition-all font-mono"
                      id="form-email-address"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-gold-300 mb-1.5">Contact Telephone</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +44 7911 123456"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full bg-navy-900/90 text-gold-100 border border-gold-400/20 rounded-lg p-3 text-sm focus:outline-none focus:border-gold-400 transition-all font-mono"
                      id="form-phone-number"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-gold-300 mb-1.5">Spoken Language Preference</label>
                    <select
                      className="w-full bg-navy-900/90 text-gold-100 border border-gold-400/20 rounded-lg p-3 text-sm focus:outline-none focus:border-gold-400 transition-all"
                      id="form-language-preference"
                    >
                      <option>English</option>
                      <option>German (Deutsch)</option>
                      <option>French (Français)</option>
                      <option>Japanese (日本語)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-gold-300 mb-1.5">Special Dietary & Escapade Requests</label>
                  <textarea
                    rows={3}
                    placeholder="Describe allergen details, honeymoon requests, private dining requests, pillow requirements..."
                    value={form.extraRequests}
                    onChange={(e) => setForm({ ...form, extraRequests: e.target.value })}
                    className="w-full bg-navy-900/90 text-gold-100 border border-gold-400/20 rounded-lg p-3 text-xs focus:outline-none focus:border-gold-400 transition-all"
                    id="form-special-requests text"
                  />
                </div>

                <div className="border-t border-gold-400/15 pt-6 space-y-4">
                  <div className="flex items-center gap-3 p-3.5 rounded-xl bg-gold-400/5 border border-gold-400/10 text-xs">
                    <CreditCard className="w-5 h-5 text-gold-400" />
                    <p className="text-gray-400 leading-relaxed">
                      Payment is <span className="text-gold-200">completely modular upon arrival</span>. No deposits will be debited. Credit cards are secured strictly for reservation hold.
                    </p>
                  </div>

                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="w-1/3 bg-transparent text-gold-400 border border-gold-400/30 hover:bg-gold-550/5 font-semibold py-3 px-4 rounded-lg text-xs tracking-widest uppercase transition-all cursor-pointer"
                      id="inner-modal-back-btn"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-2/3 bg-gold-400 hover:bg-gold-500 text-navy-950 font-semibold py-3 px-4 rounded-lg text-xs tracking-widest uppercase transition-all shadow-lg shadow-gold-500/15 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                      id="form-submit-btn"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-navy-950 border-t-transparent rounded-full animate-spin" />
                          Securing Amara Slate Room...
                        </>
                      ) : (
                        `Confirm Booking • ${selectedCurrency.symbol}${convertPrice(calculateTotalUsd()).toLocaleString()}`
                      )}
                    </button>
                  </div>
                </div>
              </form>
            )}

            {step === 3 && isSuccess && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8 px-4 max-w-md mx-auto space-y-6"
                id="booking-success-view"
              >
                <div className="w-20 h-20 bg-gold-400/10 border border-gold-400/30 rounded-full flex items-center justify-center mx-auto text-gold-400">
                  <Check className="w-10 h-10 animate-bounce" />
                </div>

                <div className="space-y-2">
                  <span className="font-mono text-xs uppercase tracking-widest text-gold-400">Escapade Secured</span>
                  <h3 className="text-2xl font-serif text-gold-100 font-medium">Ayubowan, {form.fullName.split(' ')[0]}!</h3>
                  <p className="text-xs text-gray-400 leading-relaxed font-sans">
                    Your luxury Ceylon sanctuary is fully saved. A confirmation receipt with helicopter arrival guides, luxury menu templates, & visa forms has been sent to <span className="text-gold-200">{form.email}</span>.
                  </p>
                </div>

                <div className="bg-navy-900/60 border border-gold-400/10 rounded-xl p-4 text-left space-y-3 font-mono text-xs">
                  <div className="flex justify-between border-b border-gold-400/5 pb-2 text-[10px] text-gray-400">
                    <span>RESERVATION ID:</span>
                    <span className="text-gold-400 font-bold">#AMR-{Math.floor(100000 + Math.random() * 900000)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>LODGING:</span>
                    <span className="text-gold-100 font-serif">{activeRoom?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>SCHEDULE:</span>
                    <span>{form.checkIn} to {form.checkOut}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>TOTAL PRICE:</span>
                    <span className="text-gold-400 font-bold font-sans">
                      {selectedCurrency.symbol}{convertPrice(calculateTotalUsd()).toLocaleString()}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="w-full bg-gold-400 hover:bg-gold-500 text-navy-950 font-semibold py-3 px-4 rounded-lg text-xs tracking-widest uppercase transition-all shadow-lg cursor-pointer"
                  id="success-dismiss-btn"
                >
                  Return to Sanctuary Explore
                </button>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
