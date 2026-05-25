import { MapPin, Compass, Plane, Ship, Map } from 'lucide-react';
import { motion } from 'motion/react';
import { NEARBY_ATTRACTIONS } from '../data/mockData';

export default function Location() {
  return (
    <section className="py-24 bg-navy-950 text-gold-50" id="location">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Information & Landmarks side */}
          <div className="lg:col-span-6 space-y-8 text-left">
            <div className="space-y-3">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-gold-400">Prime Coastal Estate</span>
              <h2 className="text-3xl md:text-5xl font-serif text-gold-100 tracking-wide font-normal">
                Southern Cove Heritage
              </h2>
              <div className="w-16 h-[1px] bg-gold-400/40 mt-3" />
            </div>

            <p className="text-gray-405 text-xs font-light leading-relaxed font-sans max-w-xl">
              Nestled on a highly private beach cove in Weligama-Galle coastal line, Southern Sri Lanka. Amara Ceylon is secluded from municipal corridors, yet offers direct helicopter and express tollway links to core historical ruins and wilderness parks.
            </p>

            {/* Travel metrics stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-2 border-t border-b border-gold-400/10 py-6">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-mono text-gold-300">
                  <Plane className="w-4 h-4 text-gold-400 shrink-0" />
                  <span>COLOMBO INTL</span>
                </div>
                <div className="font-serif text-base text-gold-100 font-semibold">2h by Maybach</div>
                <div className="text-[10px] text-gray-500 font-mono">Or 25 mins Heli Flight</div>
              </div>

              <div className="space-y-1.5 border-l border-gold-400/10 pl-5">
                <div className="flex items-center gap-2 text-xs font-mono text-gold-300">
                  <Ship className="w-4 h-4 text-gold-400 shrink-0" />
                  <span>PRIVATE COVE</span>
                </div>
                <div className="font-serif text-base text-gold-100 font-semibold">0 Steps - Direct</div>
                <div className="text-[10px] text-gray-500 font-mono">1.2 km Secluded sands</div>
              </div>

              <div className="space-y-1.5 border-l border-gold-400/10 pl-5 col-span-2 md:col-span-1">
                <div className="flex items-center gap-2 text-xs font-mono text-gold-300">
                  <Compass className="w-4 h-4 text-gold-400 shrink-0" />
                  <span>GALLE FORT</span>
                </div>
                <div className="font-serif text-base text-gold-100 font-semibold">15 mins drive</div>
                <div className="text-[10px] text-gray-500 font-mono">UNESCO Fortifications</div>
              </div>
            </div>

            {/* Attractions lists */}
            <div className="space-y-5">
              <h4 className="text-xs font-mono uppercase tracking-wider text-gold-400">Curated Day Expeditions</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {NEARBY_ATTRACTIONS.map(attract => (
                  <div key={attract.name} className="p-4 bg-navy-900/40 rounded-xl border border-gold-400/5 space-y-1 bg-gradient-to-tr from-navy-900/60 to-transparent">
                    <div className="flex items-start gap-1.5 justify-between">
                      <span className="font-serif text-sm font-medium text-gold-200">{attract.name}</span>
                      <span className="font-mono text-[9px] text-gold-400 shrink-0 bg-gold-400/5 border border-gold-400/10 px-1.5 rounded">{attract.distance}</span>
                    </div>
                    <p className="text-[10px] text-gray-400 leading-relaxed font-sans font-light">
                      {attract.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Blueprint Map Vector Side */}
          <div className="lg:col-span-6 h-[450px] relative glass-effect rounded-2xl p-6 border border-gold-400/15 overflow-hidden flex flex-col justify-between" id="blueprint-geopad">
            
            {/* Top map controls mock layout bar */}
            <div className="flex justify-between items-center bg-navy-950/80 border border-gold-400/10 rounded-lg p-2.5 text-xs text-gold-300 font-mono z-1 pointer-events-none select-none">
              <span className="flex items-center gap-1.5"><Map className="w-3.5 h-3.5" /> AMARA CEYLON BLUEPRINT NAVIGATION</span>
              <span className="text-[10px] text-gray-505 opacity-60">SOUTHERN PROVINCE GRID</span>
            </div>

            {/* Large background custom styled SVG representing coastal Sri Lanka shorelines */}
            <div className="absolute inset-x-0 top-16 bottom-0 z-0">
              <svg className="w-full h-full text-navy-800" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Coastal Island path drawing */}
                <path d="M 0 50 Q 80 80 180 50 T 350 40 T 400 90 L 400 300 L 0 300 Z" fill="#0f1424" stroke="rgba(193,160,98,0.15)" strokeWidth="1.5" />
                
                {/* Shallow ocean lines */}
                <path d="M 0 65 Q 80 95 180 65 T 350 55 T 400 105" stroke="rgba(193,160,98,0.06)" strokeWidth="1" strokeDasharray="4 4" />
                <path d="M 0 80 Q 80 110 180 80 T 350 70 T 400 120" stroke="rgba(193,160,98,0.03)" strokeWidth="1" />

                {/* Grid lines coordinates */}
                <line x1="100" y1="0" x2="100" y2="300" stroke="rgba(193,160,98,0.02)" strokeWidth="1" />
                <line x1="200" y1="0" x2="200" y2="300" stroke="rgba(193,160,98,0.02)" strokeWidth="1" />
                <line x1="300" y1="0" x2="300" y2="300" stroke="rgba(193,160,98,0.02)" strokeWidth="1" />
                <line x1="0" y1="100" x2="400" y2="100" stroke="rgba(193,160,98,0.02)" strokeWidth="1" />
                <line x1="0" y1="200" x2="400" y2="200" stroke="rgba(193,160,98,0.02)" strokeWidth="1" />

                {/* Major Markers icons circles and pulse rings */}
                {/* Amara Ceylon Resort Pin */}
                <g transform="translate(180, 110)">
                  <circle r="12" fill="rgba(173,131,67,0.15)" stroke="rgba(173,131,67,0.3)" strokeWidth="1">
                    <animate attributeName="r" values="8;16;8" dur="3s" repeatCount="indefinite" />
                  </circle>
                  <circle r="5" fill="#c1a062" />
                </g>

                {/* Galle UNESCO Fort markup */}
                <g transform="translate(100, 75)">
                  <circle r="3" fill="#604020" />
                  <text x="8" y="4" fill="#8e8e9c" fontSize="8" fontFamily="monospace">Galle Fort (UNESCO)</text>
                </g>

                {/* Mirissa Dolphin bay */}
                <g transform="translate(240, 130)">
                  <circle r="3" fill="#604020" />
                  <text x="8" y="4" fill="#8e8e9c" fontSize="8" fontFamily="monospace">Mirissa Whales</text>
                </g>

                {/* Tea estates highlands direction */}
                <g transform="translate(320, 60)">
                  <circle r="3" fill="#604020" />
                  <text x="8" y="4" fill="#8e8e9c" fontSize="8" fontFamily="monospace">Tea Estates</text>
                </g>

                {/* Yala wilderness boundary directions arrow */}
                <g transform="translate(350, 170)">
                  <path d="M 0 0 L 10 -5 L 15 5 Z" fill="rgba(193,160,98,0.25)" />
                  <text x="-80" y="4" fill="#8e8e9c" fontSize="8" fontFamily="monospace">Safari Boundary (Yala) →</text>
                </g>
              </svg>

              {/* Floating Address Tag */}
              <div className="absolute bottom-6 left-6 right-6 bg-navy-950/90 border border-gold-400/15 rounded-xl p-4 flex gap-3 text-xs leading-relaxed max-w-sm" id="geopad-address">
                <MapPin className="w-5 h-5 text-gold-400 shrink-0" />
                <div className="text-left font-mono">
                  <span className="text-gold-250 font-serif text-sm font-semibold block leading-none mb-1">Amara Ceylon Boutique Resort</span>
                  <p className="text-[10px] text-gray-400">Section 4, Coral cove road, Polhena beach, Weligama, southern Sri Lanka.</p>
                </div>
              </div>
            </div>

            {/* Coordinate markers in card margins */}
            <div className="flex justify-between items-center text-[9px] text-gray-500 font-mono z-1 bottom-4 h-6 w-full select-none">
              <span>LAT: 5.9549° N</span>
              <span>LON: 80.4549° E</span>
              <span>ALT: 8m MSL</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
