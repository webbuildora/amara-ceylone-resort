import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Rooms from './components/Rooms';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import SpecialOffers from './components/SpecialOffers';
import Location from './components/Location';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import BookingModal from './components/booking/BookingModal';

import { Currency, Language, Room, BookingDetails } from './types';
import { ROOMS, SERVICES, GALLERY_PHOTOS, TESTIMONIALS, OFFERS, CURRENCIES, LANGUAGES } from './data/mockData';

export default function App() {
  const [selectedCurrency, setSelectedCurrency] = useState<Currency>(CURRENCIES[0]); // Defaults to USD ($)
  const [selectedLanguage, setSelectedLanguage] = useState<Language>(LANGUAGES[0]); // Defaults to EN

  // Booking details configuration
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [activePromoCode, setActivePromoCode] = useState('');
  const [selectedRoomForBooking, setSelectedRoomForBooking] = useState<Room | null>(null);
  const [initialBookingState, setInitialBookingState] = useState<Partial<BookingDetails>>({});

  // Direct actions bindings
  const handleOpenGeneralBooking = () => {
    setSelectedRoomForBooking(ROOMS[0]);
    setInitialBookingState({});
    setIsBookingOpen(true);
  };

  const handleBookDirectRoom = (room: Room) => {
    setSelectedRoomForBooking(room);
    setInitialBookingState({});
    setIsBookingOpen(true);
  };

  const handleBookFromHeroSearch = (details: Partial<BookingDetails>) => {
    // Locate corresponding room details
    const targetRoom = ROOMS.find(r => r.id === details.roomType) || ROOMS[0];
    setSelectedRoomForBooking(targetRoom);
    setInitialBookingState(details);
    setIsBookingOpen(true);
  };

  const handleGrabSpecialDeal = (promoCode: string, roomTypeId: string) => {
    const targetRoom = ROOMS.find(r => r.id === roomTypeId) || ROOMS[0];
    setSelectedRoomForBooking(targetRoom);
    setInitialBookingState({
      extraRequests: `Applying Direct Promotional Code Offer: [${promoCode}]`
    });
    setActivePromoCode(promoCode);
    setIsBookingOpen(true);
  };

  return (
    <div className="min-h-screen text-gold-50 bg-navy-950 flex flex-col font-sans select-none antialiased relative">
      {/* Upper Glow Ambience backing */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-gold-400/5 rounded-full filter blur-[120px] pointer-events-none z-0" />
      <div className="absolute top-[200vh] left-10 w-[400px] h-[400px] bg-gold-450/5 rounded-full filter blur-[150px] pointer-events-none z-0" />

      {/* Main Sticky Navbar */}
      <Navbar
        onBookNow={handleOpenGeneralBooking}
        selectedCurrency={selectedCurrency}
        setSelectedCurrency={setSelectedCurrency}
        selectedLanguage={selectedLanguage}
        setSelectedLanguage={setSelectedLanguage}
      />

      {/* Immersive cinematic section header Slider */}
      <Hero
        rooms={ROOMS}
        onTriggerBooking={handleBookFromHeroSearch}
      />

      {/* Trust & USPs Highlights strip */}
      <WhyChooseUs />

      {/* Curated Rooms list Grid with category tabs */}
      <Rooms
        rooms={ROOMS}
        selectedCurrency={selectedCurrency}
        onBookRoom={handleBookDirectRoom}
      />

      {/* Indulgent Services and Spas showplace with overlays */}
      <Services
        services={SERVICES}
      />

      {/* Golden Promotion offers & dynamic countdown clock */}
      <SpecialOffers
        offers={OFFERS}
        rooms={ROOMS}
        onGrabOffer={handleGrabSpecialDeal}
      />

      {/* Masonry Picture Gallery with Lightboxes */}
      <Gallery
        galleryItems={GALLERY_PHOTOS}
      />

      {/* Testimonials Quote Slider */}
      <Testimonials
        testimonials={TESTIMONIALS}
      />

      {/* Seclusive Geographic Orientation & custom blueprint map */}
      <Location />

      {/* Chronicles Invite Dispatch banner */}
      <Newsletter />

      {/* Corporate Detailed Luxury Footer */}
      <Footer />

      {/* Persistent General Reservation Checkout overlay container */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => {
          setIsBookingOpen(false);
          setActivePromoCode('');
        }}
        selectedRoom={selectedRoomForBooking}
        rooms={ROOMS}
        initialBookingDetails={initialBookingState}
        selectedCurrency={selectedCurrency}
        activePromoCode={activePromoCode}
        setActivePromoCode={setActivePromoCode}
      />
    </div>
  );
}
