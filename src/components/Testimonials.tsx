import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, ChevronLeft, ChevronRight, Star, Sparkles } from 'lucide-react';
import { Testimonial } from '../types';

interface TestimonialsProps {
  testimonials: Testimonial[];
}

export default function Testimonials({ testimonials }: TestimonialsProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 8500);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const handlePrev = () => {
    setIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  const activeReview = testimonials[index];

  return (
    <section className="py-24 bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950 text-gold-50 overflow-hidden" id="testimonials">
      <div className="max-w-5xl mx-auto px-6 md:px-8">
        
        {/* Curated quote emblem decoration */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-full bg-gold-450/5 border border-gold-400/10 flex items-center justify-center">
            <Quote className="w-6 h-6 text-gold-450/70" />
          </div>
        </div>

        {/* Carousel view */}
        <div className="relative min-h-[350px] flex flex-col justify-center items-center text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeReview.id}
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -10 }}
              transition={{ duration: 0.55, ease: 'easeInOut' }}
              className="space-y-6 md:space-y-8 select-none"
              id={`review-slide-${activeReview.id}`}
            >
              {/* Star array layout */}
              <div className="flex justify-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < activeReview.rating ? 'fill-gold-400 text-gold-400' : 'text-gray-600'
                    }`}
                  />
                ))}
              </div>

              {/* Review Text quote */}
              <p className="font-serif italic text-2xl md:text-3xl lg:text-4xl text-gold-100 font-light leading-relaxed max-w-3xl mx-auto">
                "{activeReview.text}"
              </p>

              {/* Guest Meta specifications */}
              <div className="flex items-center justify-center gap-3">
                <img
                  src={activeReview.avatarUrl}
                  alt={activeReview.author}
                  className="w-11 h-11 rounded-full object-cover border border-gold-400/20"
                />
                
                <div className="text-left leading-normal">
                  <h4 className="font-sans text-sm font-semibold text-gold-200">
                    {activeReview.author}
                  </h4>
                  <p className="text-[11px] font-mono text-gray-400 uppercase tracking-widest flex items-center gap-2 mt-0.5">
                    <span>{activeReview.country}</span>
                    <span>•</span>
                    <span className="text-gold-400/80">{activeReview.stayDate} stay</span>
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Static Controls elements */}
          <div className="absolute inset-x-0 bottom-0 flex justify-between items-center px-4 md:px-12 pointer-events-none mt-10 md:mt-2">
            <button
              onClick={handlePrev}
              className="p-3 text-gold-400 hover:text-gold-100 bg-navy-950/60 rounded-full border border-gold-400/10 transition-colors cursor-pointer pointer-events-auto"
              id="testimonial-prev-carousel"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            {/* Visual Dot indicators */}
            <div className="flex gap-2 pointer-events-auto select-none">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    i === index ? 'bg-gold-450 w-6' : 'bg-gold-400/20'
                  }`}
                  aria-label={`Go to testimonial slider ${i + 1}`}
                  id={`dot-carousel-btn-${i}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="p-3 text-gold-400 hover:text-gold-100 bg-navy-950/60 rounded-full border border-gold-400/10 transition-colors cursor-pointer pointer-events-auto"
              id="testimonial-next-carousel"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="text-center pt-16 select-none flex items-center justify-center gap-2 text-xs font-mono text-gray-500">
          <Sparkles className="w-4 h-4 text-gold-500 animate-pulse" />
          <span>Verified Luxury Travel Leaders Memoir Compilation</span>
        </div>
      </div>
    </section>
  );
}
