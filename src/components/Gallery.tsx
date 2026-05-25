import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Maximize2, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryItem } from '../types';

interface GalleryProps {
  galleryItems: GalleryItem[];
}

export default function Gallery({ galleryItems }: GalleryProps) {
  const [filter, setFilter] = useState<'all' | 'rooms' | 'dining' | 'pool' | 'events'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = galleryItems.filter(item => {
    if (filter === 'all') return true;
    return item.category === filter;
  });

  const filterTabs = [
    { code: 'all', label: 'All Artifacts' },
    { code: 'rooms', label: 'Sanctuaries' },
    { code: 'dining', label: 'Culinary Pavilions' },
    { code: 'pool', label: 'Wet Lagoons' },
    { code: 'events', label: 'Memories & Celebrations' }
  ];

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev === 0 ? filteredItems.length - 1 : (prev ?? 0) - 1));
  };

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev === filteredItems.length - 1 ? 0 : (prev ?? 0) + 1));
  };

  const activeLightboxItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section className="py-24 bg-navy-950 text-gold-50" id="gallery">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Curated headers */}
        <div className="text-center space-y-3 mb-12 select-none">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-gold-400">Cinematic Artifacts</span>
          <h2 className="text-3xl md:text-5xl font-serif text-gold-100 tracking-wide font-normal">
            Glimpses of Southern Ceylon
          </h2>
          <div className="w-16 h-[1px] bg-gold-400/40 mx-auto mt-4" />
          <p className="text-xs md:text-sm text-gray-400 max-w-xl mx-auto font-sans leading-relaxed tracking-wider">
            Sip premium cocktails by our vanishing pools or read fine logs beneath our wild timber structures. Explore the true visual spirit of our shores.
          </p>
        </div>

        {/* Categories filters menu bar */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 font-mono text-xs uppercase select-none">
          {filterTabs.map((tab) => (
            <button
              key={tab.code}
              onClick={() => {
                setFilter(tab.code as any);
                setLightboxIndex(null);
              }}
              className={`px-4 py-2 border text-[10px] tracking-wider transition-all duration-300 rounded ${
                filter === tab.code
                  ? 'bg-gold-500/10 border-gold-400 text-gold-300 font-medium'
                  : 'bg-transparent border-gold-400/5 text-gray-500 hover:text-gold-400 hover:border-gold-400/25'
              } cursor-pointer`}
              id={`gallery-filter-${tab.code}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Masonry / Responsive Grid layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.93 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.93 }}
                transition={{ duration: 0.5, cubicBezier: [0.16, 1, 0.3, 1] }}
                key={item.id}
                onClick={() => setLightboxIndex(index)}
                className="group relative h-72 rounded-2xl overflow-hidden cursor-pointer border border-gold-400/5 bg-navy-900 shadow-md"
                id={`gallery-card-${item.id}`}
              >
                {/* Image background block */}
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-full object-cover img-zoom-hover transform scale-100 group-hover:scale-[1.06]"
                />

                {/* Overlying gradient reveal screen */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

                {/* Info and Expand items overlay */}
                <div className="absolute inset-0 p-5 flex flex-col justify-end text-left translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="space-y-1 select-none">
                    <span className="font-mono text-[9px] text-gold-400 uppercase tracking-widest leading-none">
                      {item.category}
                    </span>
                    <h4 className="font-serif text-base text-gold-100 font-medium leading-tight">
                      {item.title}
                    </h4>
                  </div>

                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-3 pt-3 border-t border-gold-400/15 flex items-center justify-between text-xs text-gray-400 font-mono">
                    <span>VIEW IMAGE Spec</span>
                    <Maximize2 className="w-3.5 h-3.5 text-gold-400" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* curations stats */}
        <div className="text-center pt-10">
          <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
            {filteredItems.length} of {galleryItems.length} curated captures displayed • Authentic, non-retouched photography
          </span>
        </div>

        {/* Intricate full-screen Lightbox with metadata summary */}
        <AnimatePresence>
          {activeLightboxItem && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setLightboxIndex(null)}
                className="absolute inset-0 bg-navy-950/95 backdrop-blur-md"
                id="lightbox-backdrop"
              />

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="relative w-full max-w-4xl text-left bg-navy-900 border border-gold-400/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col md:grid md:grid-cols-12 z-10"
                id="lightbox-frame-container"
              >
                {/* Visual side */}
                <div className="md:col-span-8 bg-black h-[40vh] md:h-[65vh] relative flex items-center justify-center">
                  <img
                    src={activeLightboxItem.url}
                    alt={activeLightboxItem.title}
                    className="w-full h-full object-contain"
                  />

                  {/* Nav controls */}
                  <div className="absolute inset-x-4 flex justify-between items-center z-10">
                    <button
                      onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                      className="p-2 text-gold-300 bg-navy-950/80 hover:bg-gold-500/20 rounded-full border border-gold-400/10 hover:text-gold-100 transition-colors cursor-pointer"
                      id="lightbox-prev-btn"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); handleNext(); }}
                      className="p-2 text-gold-300 bg-navy-950/80 hover:bg-gold-500/20 rounded-full border border-gold-400/10 hover:text-gold-100 transition-colors cursor-pointer"
                      id="lightbox-next-btn"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Narrative side */}
                <div className="md:col-span-4 p-6 md:p-8 flex flex-col justify-between bg-navy-900 max-h-[65vh] overflow-y-auto border-t md:border-t-0 md:border-l border-gold-400/10">
                  <div className="space-y-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="font-mono text-[9px] text-gold-400 uppercase tracking-widest block mb-1">Ceylon Collection</span>
                        <span className="bg-gold-400/10 border border-gold-400/25 text-gold-300 text-[9px] font-mono uppercase px-2.5 py-0.5 rounded leading-none">
                          {activeLightboxItem.category}
                        </span>
                      </div>

                      <button
                        onClick={() => setLightboxIndex(null)}
                        className="p-1 text-gold-300 hover:text-gold-100 cursor-pointer border border-gold-400/10 rounded-full bg-navy-950 hover:bg-gold-500/10 transition-colors"
                        id="lightbox-close-btn"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-serif text-2xl text-gold-100 font-medium leading-tight">
                        {activeLightboxItem.title}
                      </h3>
                      <p className="text-gray-400 text-xs leading-relaxed font-sans font-light">
                        {activeLightboxItem.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-8 border-t border-gold-400/5 mt-6 space-y-4">
                    <div className="flex items-center gap-2.5 text-[10px] text-gray-500 font-mono">
                      <Sparkles className="w-3.5 h-3.5 text-gold-500" />
                      <span>AMARA SHORES RECOGNITION</span>
                    </div>

                    <button
                      onClick={() => {
                        setLightboxIndex(null);
                        const rEl = document.querySelector('#rooms');
                        if (rEl) rEl.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="w-full bg-gold-450 hover:bg-gold-500 text-navy-950 text-xs font-mono font-bold py-3 rounded-lg shadow-md transition-all uppercase hover:-translate-y-0.5 text-center cursor-pointer"
                      id="lightbox-book-now-cta"
                    >
                      Select Sanctuary Pavilion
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
