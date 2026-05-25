import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UtensilsCrossed, Sparkles, Waves, PlaneTakeoff, Compass, Wine, CheckCircle2, ChevronRight, X } from 'lucide-react';
import { Service } from '../types';

interface ServicesProps {
  services: Service[];
}

export default function Services({ services }: ServicesProps) {
  const [activeOverlayService, setActiveOverlayService] = useState<Service | null>(null);

  // Dynamic Lucide Map Icon engine
  const renderServiceIcon = (iconName: string) => {
    const props = { className: "w-6 h-6 text-gold-400 group-hover:scale-110 transition-transform duration-300" };
    switch (iconName) {
      case 'UtensilsCrossed': return <UtensilsCrossed {...props} />;
      case 'Sparkles': return <Sparkles {...props} />;
      case 'Waves': return <Waves {...props} />;
      case 'PlaneTakeoff': return <PlaneTakeoff {...props} />;
      case 'Compass': return <Compass {...props} />;
      case 'Wine': return <Wine {...props} />;
      default: return <Sparkles {...props} />;
    }
  };

  return (
    <section className="py-24 bg-navy-950 text-gold-50" id="services">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section title header */}
        <div className="text-center space-y-3 mb-16 select-none">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-gold-400">Refined Pleasures</span>
          <h2 className="text-3xl md:text-5xl font-serif text-gold-100 tracking-wide font-normal">
            Bespoke Sri Lankan Indulgences
          </h2>
          <div className="w-16 h-[1px] bg-gold-400/40 mx-auto mt-4" />
          <p className="text-xs md:text-sm text-gray-400 max-w-xl mx-auto font-sans leading-relaxed tracking-wider">
            Every moment in Amara Ceylon is customized to perfection. Gain full access to Michelin culinary, vintage tea, & airside transits.
          </p>
        </div>

        {/* Services interactive cards list */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((svc) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6 }}
              key={svc.id}
              onClick={() => setActiveOverlayService(svc)}
              className="group relative rounded-2xl p-6 bg-navy-900/40 border border-gold-400/5 hover:border-gold-450/20 transition-all duration-300 flex flex-col justify-between h-80 overflow-hidden cursor-pointer gold-glow-hover"
              id={`service-card-${svc.id}`}
            >
              {/* Card backgrounds ambient picture loop */}
              <div className="absolute inset-0 z-0 bg-cover bg-center opacity-10 group-hover:opacity-20 transition-opacity duration-500 scale-100 group-hover:scale-105" style={{ backgroundImage: `url(${svc.imageUrl})` }} />
              
              <div className="relative z-10 space-y-4">
                {/* Icon header space */}
                <div className="flex justify-between items-start">
                  <div className="w-12 h-12 rounded-xl bg-gold-400/5 border border-gold-400/15 flex items-center justify-center bg-navy-900 group-hover:bg-gold-500/10 transition-colors">
                    {renderServiceIcon(svc.iconName)}
                  </div>
                  
                  {svc.badge && (
                    <span className="bg-gold-400/15 text-gold-300 font-mono text-[9px] uppercase tracking-widest px-2.5 py-1 rounded border border-gold-400/10 scale-95 leading-none">
                      {svc.badge}
                    </span>
                  )}
                </div>

                {/* Text desc */}
                <div className="space-y-1.5">
                  <h3 className="font-serif text-xl text-gold-100 font-medium group-hover:text-gold-200 transition-colors">
                    {svc.title}
                  </h3>
                  <p className="text-gray-400 text-xs leading-relaxed font-light line-clamp-3">
                    {svc.description}
                  </p>
                </div>
              </div>

              {/* Action triggering layout */}
              <div className="relative z-10 pt-4 border-t border-gold-400/5 flex items-center justify-between text-xs font-mono text-gold-400/80 group-hover:text-gold-200 transition-colors">
                <span>REQUEST DETAILED GUIDE</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Service details overlay dialog sheet */}
        <AnimatePresence>
          {activeOverlayService && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveOverlayService(null)}
                className="absolute inset-0 bg-navy-950/85 backdrop-blur-md"
                id="service-overlay-backdrop"
              />

              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                className="relative w-full max-w-xl glass-effect rounded-2xl overflow-hidden shadow-2xl border border-gold-400/20 z-10"
                id="service-overlay-modal"
              >
                {/* Large high-res image backdrop */}
                <div className="h-56 relative bg-cover bg-center border-b border-gold-400/15" style={{ backgroundImage: `url(${activeOverlayService.imageUrl})` }}>
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/40 to-transparent" />
                  
                  {/* Close details button */}
                  <button
                    onClick={() => setActiveOverlayService(null)}
                    className="absolute top-4 right-4 p-2 text-gold-300 hover:text-gold-100 bg-navy-900/80 border border-gold-400/10 rounded-full cursor-pointer hover:bg-gold-500/10 transition-all"
                    id="close-service-overlay-btn"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <div className="absolute bottom-4 left-5">
                    {activeOverlayService.badge && (
                      <span className="bg-gold-400 text-navy-950 font-mono text-[9px] uppercase tracking-widest px-2.5 py-0.5 rounded font-bold mb-1.5 inline-block">
                        {activeOverlayService.badge}
                      </span>
                    )}
                    <h3 className="font-serif text-2xl text-gold-100 font-medium leading-none">
                      {activeOverlayService.title}
                    </h3>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <p className="text-gray-300 text-xs leading-relaxed font-sans font-light">
                    {activeOverlayService.detailedDescription}
                  </p>

                  <div className="bg-gold-400/5 border border-gold-400/10 rounded-lg p-3 text-[11px] text-gold-300 flex items-start gap-2.5 leading-normal">
                    <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                    <div>
                      <span>Every service is fully scalable & adaptable before check-in or upon hotel entry. Request special diet cards, customized flight numbers trackers, or high security chauffeurs inside the booking system.</span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => {
                        setActiveOverlayService(null);
                        const bookEl = document.querySelector('#rooms');
                        if (bookEl) {
                          bookEl.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="w-full bg-gold-400 hover:bg-gold-500 text-navy-950 font-mono text-xs font-bold py-3 px-4 rounded-lg transition-transform hover:-translate-y-0.5 shadow-md uppercase select-none text-center cursor-pointer"
                      id="service-overlay-reserve-cta"
                    >
                      Book Sanctuary Pavilion To Request
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
