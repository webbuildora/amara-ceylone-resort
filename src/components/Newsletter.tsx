import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Check, Sparkles, ArrowRight } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setIsSubmitting(true);
    // Simulate luxury mailer integrations latency
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubscribed(true);
      setEmail('');
    }, 1200);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-navy-950 to-navy-900 border-t border-gold-400/10 text-gold-50">
      <div className="max-w-4xl mx-auto px-6 md:px-8 text-center select-none">
        
        {/* Glow ambient circle backings */}
        <div className="glass-effect rounded-3xl p-8 md:p-12 border border-gold-400/15 relative overflow-hidden space-y-6 md:space-y-8 gold-glow">
          <div className="absolute top-0 left-1/4 w-72 h-72 bg-gold-400/5 rounded-full filter blur-[100px] pointer-events-none" />
          
          <div className="space-y-3.5 max-w-xl mx-auto relative z-10">
            <div className="w-10 h-10 rounded-full bg-gold-400/10 border border-gold-400/20 flex items-center justify-center mx-auto text-gold-400">
              <Mail className="w-5 h-5" />
            </div>

            <span className="font-mono text-xs uppercase tracking-[0.25em] text-gold-400 block mt-2">Bespoke Circulars</span>
            <h2 className="text-2xl md:text-4xl font-serif text-gold-100 font-normal">
              Subscribe to the Amara Chronicle
            </h2>
            <p className="text-[11px] md:text-xs text-gray-400 font-sans tracking-wide leading-relaxed">
              Gain exclusive first-look privileges for off-season villa sales, helicopter transfers upgrades, wellness workshop itineraries, & rare Sri Lankan spice recipes.
            </p>
          </div>

          <div className="max-w-md mx-auto relative z-10" id="newsletter-form-container">
            <AnimatePresence mode="wait">
              {!isSubscribed ? (
                <motion.form
                  key="subscribe-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col sm:flex-row gap-2.5"
                >
                  <div className="relative flex-1">
                    <input
                      type="email"
                      required
                      placeholder="Enter your email for private invites"
                      value={email}
                      disabled={isSubmitting}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-navy-950/80 text-gold-100 border border-gold-400/20 rounded-lg py-3 px-4 pl-5 text-xs focus:outline-none focus:border-gold-400 transition-all font-mono disabled:opacity-55"
                      id="newsletter-email-input"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-gold-400 hover:bg-gold-500 text-navy-950 font-mono text-[10px] font-bold tracking-widest uppercase py-3 px-6 rounded-lg transition-transform hover:-translate-y-0.5 cursor-pointer flex items-center justify-center gap-1.5 shrink-0 select-none disabled:opacity-50"
                    id="newsletter-subscribe-btn"
                  >
                    {isSubmitting ? (
                      <div className="w-4 h-4 border-2 border-navy-950 border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        Request Invite <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="subscribe-success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-gold-400/10 border border-gold-400/20 rounded-xl p-4 text-xs text-gold-300 flex items-center gap-2 max-w-sm mx-auto justify-center"
                  id="newsletter-success-note"
                >
                  <div className="w-5 h-5 bg-gold-400/20 rounded-full flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-gold-400" />
                  </div>
                  <div className="text-left font-mono">
                    <span className="font-semibold block">CHRONICLE MEMBERSHIP SAVED</span>
                    <p className="text-[10px] text-gray-400 mt-0.5">Invite coordinates were dispatched to your inbox.</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <span className="text-[10px] font-mono text-gray-600 block relative z-10 select-none uppercase">
            No spam guarantees • Direct unsubscriptions made instantly available • Zero advertiser metrics sharing
          </span>
        </div>

      </div>
    </section>
  );
}
