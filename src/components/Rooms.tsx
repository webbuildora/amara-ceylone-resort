import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, BedDouble, Expand, Users, Check, ArrowRight, X, Sparkles } from 'lucide-react';
import { Room, Currency } from '../types';

interface RoomsProps {
  rooms: Room[];
  selectedCurrency: Currency;
  onBookRoom: (room: Room) => void;
}

export default function Rooms({ rooms, selectedCurrency, onBookRoom }: RoomsProps) {
  const [filter, setFilter] = useState<'all' | 'suite' | 'villa' | 'residence'>('all');
  const [activeDetailRoom, setActiveDetailRoom] = useState<Room | null>(null);
  const [roomLightbox, setRoomLightbox] = useState<{ room: Room; index: number } | null>(null);

  const convertPrice = (usd: number) => {
    return Math.round(usd * selectedCurrency.rateToUsd);
  };

  const filteredRooms = rooms.filter(room => {
    if (filter === 'all') return true;
    return room.category === filter;
  });

  const categories = [
    { code: 'all', label: 'All Sanctuaries' },
    { code: 'suite', label: 'Panoramic Suites' },
    { code: 'villa', label: 'Tropical Villas' },
    { code: 'residence', label: 'Royal Residences' },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950 text-gold-50" id="rooms">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* curators tag & titles */}
        <div className="text-center space-y-3 mb-12">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-gold-400">Exclusive Accommodations</span>
          <h2 className="text-3xl md:text-5xl font-serif text-gold-100 tracking-wide font-normal">
            Island Hideaways & Ocean Sovereignties
          </h2>
          <div className="w-16 h-[1px] bg-gold-400/40 mx-auto mt-4" />
          <p className="text-xs md:text-sm text-gray-400 max-w-xl mx-auto font-sans leading-relaxed tracking-wider">
            Whether elevated atop historic cliffs or embedded deep within ocean sands, discover your highly private sanctuary crafted with organic luxury.
          </p>
        </div>

        {/* Categories Toolbar filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 md:mb-16 font-mono text-xs uppercase select-none">
          {categories.map((cat) => (
            <button
              key={cat.code}
              onClick={() => setFilter(cat.code as any)}
              className={`px-5 py-2.5 rounded-full border text-[11px] tracking-wider transition-all duration-300 cursor-pointer ${
                filter === cat.code
                  ? 'bg-gold-400 border-gold-400 text-navy-950 font-semibold shadow-md shadow-gold-500/10'
                  : 'bg-navy-950/60 border-gold-400/10 text-gray-400 hover:text-gold-300 hover:border-gold-400/30'
              }`}
              id={`cat-filter-${cat.code}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Rooms Grid display */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredRooms.map((room) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, cubicBezier: [0.16, 1, 0.3, 1] }}
                key={room.id}
                className="group rounded-2xl overflow-hidden bg-navy-900/60 border border-gold-400/10 hover:border-gold-400/30 transition-all flex flex-col justify-between gold-glow-hover"
                id={`room-card-${room.id}`}
              >
                {/* Visual Image container with micro zoom hover effects */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={room.images[0].replace('w=1200', 'w=600&q=75')}
                    alt={room.name}
                    className="w-full h-full object-cover img-zoom-hover"
                  />
                  
                  {/* Expand Image Lightbox launcher */}
                  <button
                    onClick={() => setRoomLightbox({ room, index: 0 })}
                    className="absolute top-4 left-4 bg-navy-950/80 hover:bg-gold-500/25 text-gold-300 hover:text-gold-100 p-2 border border-gold-400/20 rounded-md transition-all cursor-pointer z-10 hover:scale-105"
                    title="View Sanctuary Photo Gallery"
                    id={`room-expand-btn-${room.id}`}
                  >
                    <Expand className="w-3.5 h-3.5" />
                  </button>
                  
                  {/* Rating Tag overlay */}
                  <div className="absolute top-4 right-4 bg-navy-950/80 backdrop-blur-md px-3 py-1 border border-gold-400/25 rounded-md flex items-center gap-1.5 text-xs">
                    <Star className="w-3.5 h-3.5 fill-gold-400 text-gold-400" />
                    <span className="font-mono text-gold-100 font-bold">{room.rating}</span>
                  </div>

                  {/* SQFT Tag overlay */}
                  <div className="absolute bottom-4 left-4 bg-navy-950/80 backdrop-blur-md px-3 py-1 border border-gold-400/15 rounded text-[10px] font-mono uppercase text-gold-300">
                    {room.sqft} SQFT SANCTUARY
                  </div>
                </div>

                {/* Meta Core Content */}
                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-[9px] text-gold-400 tracking-widest uppercase mb-1 block">
                      {room.category} Accommodations
                    </span>
                    <h3 className="font-serif text-xl md:text-2xl text-gold-100 font-medium group-hover:text-gold-200 transition-colors">
                      {room.name}
                    </h3>
                    <p className="text-gray-400 text-xs mt-2 line-clamp-2 leading-relaxed">
                      {room.description}
                    </p>
                  </div>

                  {/* Attributes strip (Bed, Limit Capacity) */}
                  <div className="grid grid-cols-2 gap-2 border-t border-b border-gold-400/10 py-3.5 text-xs text-gray-300 font-mono">
                    <div className="flex items-center gap-2">
                      <BedDouble className="w-4 h-4 text-gold-400/80 shrink-0" />
                      <span className="truncate">{room.bedType}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-gold-400/80 shrink-0" />
                      <span>Max {room.capacityAdults} Guests</span>
                    </div>
                  </div>

                  {/* Booking Pricing and Controls */}
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-mono text-gray-500 uppercase">Per Night</span>
                      <span className="text-xl md:text-2xl font-serif font-bold text-gold-400 select-all font-mono">
                        {selectedCurrency.symbol}{convertPrice(room.pricePerNight).toLocaleString()}
                      </span>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => setActiveDetailRoom(room)}
                        className="bg-navy-950 hover:bg-gold-400/5 text-gold-450 border border-gold-400/20 py-2 px-3 rounded-lg text-xs font-mono transition-colors cursor-pointer"
                        id={`room-detail-btn-${room.id}`}
                      >
                        Architect Details
                      </button>
                      <button
                        onClick={() => onBookRoom(room)}
                        className="bg-gold-400 hover:bg-gold-500 text-navy-950 font-mono text-xs font-bold py-2.5 px-4 rounded-lg flex items-center gap-1 shadow-md shadow-gold-500/10 hover:-translate-y-0.5 transition-all cursor-pointer"
                        id={`room-book-btn-${room.id}`}
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Curated highlights footer note */}
        <div className="mt-16 text-center select-none">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-4 rounded-2xl bg-navy-900/40 border border-gold-400/10 max-w-2xl mx-auto text-xs text-gray-400">
            <span className="bg-gold-400/10 text-gold-300 border border-gold-400/20 px-2.5 py-1 rounded font-mono uppercase text-[9px] tracking-wider shrink-0">
              ALL-INCLUSIVE OPTION
            </span>
            <p className="leading-relaxed">
              Every Direct Villa booking comes fully inclusive of private butlering services, complimentary organic laundry, and scheduled premium catamaran sunrise cruises.
            </p>
          </div>
        </div>
      </div>

      {/* Deep Detail Visual Modal Screen */}
      <AnimatePresence>
        {activeDetailRoom && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveDetailRoom(null)}
              className="absolute inset-0 bg-navy-950/80 backdrop-blur-md"
              id="room-detail-backdrop"
            />

            {/* Panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-3xl glass-effect rounded-2xl overflow-hidden shadow-2xl border border-gold-400/20 z-10 max-h-[85vh] flex flex-col"
              id="room-detail-modal"
            >
              <div className="p-5 border-b border-gold-400/10 flex justify-between items-center bg-navy-900/80">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-gold-400 animate-spin" />
                  <span className="font-mono text-xs uppercase tracking-widest text-gold-400">Sanctuary Blueprint</span>
                </div>
                <button
                  onClick={() => setActiveDetailRoom(null)}
                  className="p-1.5 text-gold-300 hover:text-gold-100 bg-navy-950 border border-gold-400/10 rounded-full cursor-pointer hover:bg-gold-500/10 transition-all"
                  id="dismiss-room-detail-modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="overflow-y-auto flex-1">
                {/* Images gallery slide */}
                <div className="grid grid-cols-12 gap-3 p-4 bg-navy-950/40">
                  <div className="col-span-8 h-64 rounded-lg overflow-hidden border border-gold-400/10">
                    <img
                      src={activeDetailRoom.images[0].replace('w=1200', 'w=800&q=80')}
                      alt={activeDetailRoom.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="col-span-4 h-64 space-y-3 flex flex-col">
                    {activeDetailRoom.images[1] ? (
                      <div className="flex-1 rounded-lg overflow-hidden border border-gold-400/10">
                        <img
                          src={activeDetailRoom.images[1].replace('w=1200', 'w=800&q=80')}
                          alt={activeDetailRoom.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="flex-1 bg-navy-900 rounded-lg flex items-center justify-center border border-gold-400/10">
                        <span className="font-mono text-[9px] text-gray-500">Oceanfront view</span>
                      </div>
                    )}
                    {activeDetailRoom.images[2] ? (
                      <div className="flex-1 rounded-lg overflow-hidden border border-gold-400/10">
                        <img
                          src={activeDetailRoom.images[2].replace('w=1200', 'w=800&q=80')}
                          alt={activeDetailRoom.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="flex-1 bg-navy-900 rounded-lg flex items-center justify-center border border-gold-400/10">
                        <span className="font-mono text-[9px] text-gray-500">Master Bath</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Text Blueprint specs */}
                <div className="p-6 space-y-6">
                  <div>
                    <h3 className="font-serif text-2xl text-gold-100 font-medium mb-1.5">{activeDetailRoom.name}</h3>
                    <p className="font-mono text-xs text-gold-400 flex items-center gap-3">
                      <span>{activeDetailRoom.category.toUpperCase()} CATEGORY</span>
                      <span>•</span>
                      <span>{activeDetailRoom.sqft} SQFT LIVING ZONE</span>
                    </p>
                  </div>

                  <div className="border-t border-gold-400/10 pt-4">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-gold-300 mb-2">Architectural Philosophy</h4>
                    <p className="text-gray-300 text-xs leading-relaxed font-sans font-light">
                      {activeDetailRoom.longDescription}
                    </p>
                  </div>

                  {/* Split Amenities structures */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-gold-400/10 pt-4">
                    <div>
                      <h4 className="text-xs font-mono uppercase tracking-wider text-gold-300 mb-2.5">In-Sanctuary Accessories</h4>
                      <div className="grid grid-cols-1 gap-2 text-xs">
                        {activeDetailRoom.amenities.map(amenity => (
                          <div key={amenity} className="flex items-center gap-2 text-gray-300">
                            <Check className="w-3.5 h-3.5 text-gold-500 shrink-0" />
                            <span>{amenity}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-mono uppercase tracking-wider text-gold-300 mb-2.5">Heritage Comfort Signatures</h4>
                      <div className="grid grid-cols-1 gap-2 text-xs">
                        {activeDetailRoom.features.map(feat => (
                          <div key={feat} className="flex items-center gap-2 text-gray-300">
                            <Check className="w-3.5 h-3.5 text-gold-400/60 shrink-0" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Secure reservation footer */}
              <div className="p-5 border-t border-gold-400/10 bg-navy-900/90 flex justify-between items-center shrink-0">
                <div className="flex flex-col">
                  <span className="text-[9px] font-mono text-gray-500">RESERVATION RATE / Night</span>
                  <span className="text-lg md:text-xl font-serif text-gold-400 font-bold font-mono">
                    {selectedCurrency.symbol}{convertPrice(activeDetailRoom.pricePerNight).toLocaleString()}
                  </span>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => setActiveDetailRoom(null)}
                    className="bg-navy-950 border border-gold-400/20 hover:border-gold-400/40 text-gold-300 px-4 py-2 text-xs font-mono rounded-lg transition-colors cursor-pointer"
                    id="return-specs-btn"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      const r = activeDetailRoom;
                      setActiveDetailRoom(null);
                      onBookRoom(r);
                    }}
                    className="bg-gold-400 hover:bg-gold-500 text-navy-950 px-5 py-2.5 font-mono text-xs font-bold rounded-lg transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
                    id="modal-specs-book-now"
                  >
                    Confirm Booking <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Sanctuaries Full-Screen Photo Lightbox */}
      <AnimatePresence>
        {roomLightbox && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setRoomLightbox(null)}
              className="absolute inset-0 bg-black/95 backdrop-blur-md"
              id="room-lightbox-backdrop"
            />

            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="relative max-w-4xl w-full h-auto max-h-[80vh] flex flex-col justify-center items-center z-10"
              id="room-lightbox-container"
            >
              <button
                onClick={() => setRoomLightbox(null)}
                className="absolute -top-12 right-0 p-2 text-gold-300 hover:text-gold-100 bg-white/5 hover:bg-white/10 rounded-full transition-all cursor-pointer"
                id="room-lightbox-close-btn"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-gold-400/20 shadow-2xl">
                <img
                  src={roomLightbox.room.images[roomLightbox.index].replace('w=1200', 'w=800&q=80')}
                  alt={roomLightbox.room.name}
                  className="w-full h-full object-cover animate-fade-in"
                  id="room-lightbox-image"
                />

                {/* Left navigation arrow */}
                {roomLightbox.room.images.length > 1 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setRoomLightbox({
                        ...roomLightbox,
                        index: (roomLightbox.index - 1 + roomLightbox.room.images.length) % roomLightbox.room.images.length
                      });
                    }}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-black/60 border border-gold-400/20 text-gold-300 hover:text-gold-100 hover:bg-black/80 rounded-full transition-all cursor-pointer flex items-center justify-center"
                    id="room-lightbox-prev-btn"
                  >
                    ←
                  </button>
                )}

                {/* Right navigation arrow */}
                {roomLightbox.room.images.length > 1 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setRoomLightbox({
                        ...roomLightbox,
                        index: (roomLightbox.index + 1) % roomLightbox.room.images.length
                      });
                    }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-black/60 border border-gold-400/20 text-gold-300 hover:text-gold-100 hover:bg-black/80 rounded-full transition-all cursor-pointer flex items-center justify-center"
                    id="room-lightbox-next-btn"
                  >
                    →
                  </button>
                )}

                {/* Info and counter overlays */}
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-5 text-left font-mono">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gold-300 text-sm font-serif">{roomLightbox.room.name}</span>
                    <span className="text-gray-400">
                      Photo {roomLightbox.index + 1} of {roomLightbox.room.images.length}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
