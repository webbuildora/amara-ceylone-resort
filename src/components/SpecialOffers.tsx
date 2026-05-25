import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Calendar, Tag, TicketPercent, Check, ArrowRight, Hourglass } from 'lucide-react';
import { Offer, Room } from '../types';

interface SpecialOffersProps {
  offers: Offer[];
  rooms: Room[];
  onGrabOffer: (promoCode: string, roomType: string) => void;
}

export default function SpecialOffers({ offers, rooms, onGrabOffer }: SpecialOffersProps) {
  // Setup a global dynamic counting down timer (independent of constant offsets to keep runtime rendering stable and fluid)
  const [timeLeft, setTimeLeft] = useState<{ hours: number; minutes: number; seconds: number }>({
    hours: 23,
    minutes: 58,
    seconds: 42
  });

  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { hours: prev.hours, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          // Reset loop countdown for visual infinity playground simulation
          return { hours: 23, minutes: 59, seconds: 59 };
        }
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  const getTargetRoomIdForOffer = (offerId: string) => {
    if (offerId.includes('early-bird')) {
      return rooms[0]?.id || ''; // Reef sanctuary
    } else {
      return rooms[1]?.id || ''; // Overwater villa
    }
  };

  return (
    <section className="py-24 bg-navy-950 text-gold-50 border-t border-gold-400/10" id="offers">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="text-left space-y-3">
             <span className="font-mono text-xs uppercase tracking-[0.25em] text-gold-400">Limited Engagements</span>
             <h2 className="text-3xl md:text-5xl font-serif text-gold-100 tracking-wide font-normal">
               Exclusive Packages & Seasonal Allures
             </h2>
             <div className="w-16 h-[1px] bg-gold-400/40 mt-3" />
          </div>

          {/* Golden countdown clock visual wrapper */}
          <div className="flex items-center gap-3 bg-gold-400/5 px-4 py-3 rounded-xl border border-gold-400/15 shrink-0" id="global-offer-countdown">
            <Hourglass className="w-5 h-5 text-gold-400 animate-spin" />
            <div className="text-left leading-none font-mono">
              <span className="text-[9px] uppercase text-gray-500 tracking-widest block mb-1">PROMO OFFSETS EXPIRE IN:</span>
              <div className="flex text-gold-300 gap-1.5 text-base font-bold">
                <span className="w-6 text-center">{timeLeft.hours.toString().padStart(2, '0')}</span>
                <span>:</span>
                <span className="w-6 text-center">{timeLeft.minutes.toString().padStart(2, '0')}</span>
                <span>:</span>
                <span className="w-6 text-center">{timeLeft.seconds.toString().padStart(2, '0')}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Offers Grid display */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10">
          {offers.map((offer) => (
            <motion.div
              initial={{ opacity: 0, x: offer.id.includes('early') ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7 }}
              key={offer.id}
              className="group glass-effect rounded-2xl overflow-hidden border border-gold-400/10 hover:border-gold-450/30 flex flex-col sm:grid sm:grid-cols-12 flex-1 gold-glow-hover"
              id={`promo-card-${offer.id}`}
            >
              {/* Visual side */}
              <div className="sm:col-span-5 h-56 sm:h-full relative overflow-hidden">
                <img
                  src={offer.imageUrl}
                  alt={offer.title}
                  className="w-full h-full object-cover img-zoom-hover transform scale-100 group-hover:scale-105"
                />
                
                {/* Sale label tab */}
                <div className="absolute top-4 left-4 bg-gold-400 text-navy-950 px-3 py-1 text-[10px] font-mono font-bold uppercase rounded tracking-wider shadow">
                  {offer.discount}
                </div>
              </div>

              {/* Informative description specs side */}
              <div className="sm:col-span-7 p-6 flex flex-col justify-between text-left space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-1.5 text-[9px] font-mono tracking-widest uppercase text-gold-400">
                    <TicketPercent className="w-3.5 h-3.5" />
                    <span>{offer.tag}</span>
                  </div>

                  <h3 className="font-serif text-xl md:text-2xl text-gold-105 font-medium leading-tight">
                    {offer.title}
                  </h3>

                  <p className="text-gray-400 text-xs leading-relaxed font-sans font-light">
                    {offer.description}
                  </p>
                </div>

                {/* Interactive Promo code clip and redirect book triggers */}
                <div className="pt-4 border-t border-gold-400/10 space-y-3.5">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex flex-col text-left">
                      <span className="text-[9px] font-mono text-gray-500 uppercase leading-none mb-1">PROMO CODE</span>
                      <button
                        onClick={() => handleCopyCode(offer.promoCode)}
                        className="bg-navy-950 border border-gold-400/20 py-1.5 px-3 rounded text-[11px] font-mono text-gold-400 hover:text-gold-200 transition-colors flex items-center gap-1.5 cursor-pointer"
                        id={`copy-code-btn-${offer.promoCode}`}
                        title="Copy promo code"
                      >
                        <span>{offer.promoCode}</span>
                        {copiedCode === offer.promoCode ? (
                          <Check className="w-3.5 h-3.5 text-green-400 shrink-0" />
                        ) : (
                          <Tag className="w-3.5 h-3.5 opacity-60 shrink-0" />
                        )}
                      </button>
                    </div>

                    <button
                      onClick={() => onGrabOffer(offer.promoCode, getTargetRoomIdForOffer(offer.id))}
                      className="bg-gold-400 hover:bg-gold-500 text-navy-950 font-mono text-[10px] font-bold tracking-widest py-2.5 px-5 rounded-lg transition-transform hover:-translate-y-0.5 shadow-md flex items-center gap-1 cursor-pointer"
                      id={`grab-deal-btn-${offer.id}`}
                    >
                      Grab This Deal <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
