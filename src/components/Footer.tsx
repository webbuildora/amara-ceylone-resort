import { Mail, Phone, MapPin, Sparkles, Instagram, Facebook, Youtube, CreditCard, ShieldCheck } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-navy-950 border-t border-gold-400/10 text-gold-50 pt-20 pb-8" id="footer-widget">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Core grids split */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-16 pb-16 border-b border-gold-400/10 text-left">
          
          {/* Logo & Narrative Branding */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 border border-gold-400/30 rounded-full flex items-center justify-center bg-navy-900">
                <Sparkles className="w-[18px] h-[18px] text-gold-400" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg tracking-widest text-gold-300 uppercase leading-none font-bold">AMARA</span>
                <span className="font-mono text-[9px] tracking-[0.25em] text-gray-500 leading-none mt-1">CEYLON RESORT</span>
              </div>
            </div>

            <p className="text-gray-400 text-xs leading-relaxed font-sans font-light">
              Amara Ceylon is a private shoreline sanctuary in Sri Lanka. Blending historic volcanic rock formations, premium spice-infused cuisine, and modern luxury design into bespoke Indian Ocean holidays.
            </p>

            {/* Social handles links */}
            <div className="space-y-3">
              <span className="block text-[10px] font-mono text-gold-400 uppercase tracking-widest">Connect with our shores</span>
              <div className="flex gap-4">
                <a href="#instagram" className="w-8 h-8 rounded-lg bg-navy-900 border border-gold-400/5 hover:border-gold-400/30 text-gold-400 hover:text-gold-200 transition-all flex items-center justify-center">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="#facebook" className="w-8 h-8 rounded-lg bg-navy-900 border border-gold-400/5 hover:border-gold-400/30 text-gold-400 hover:text-gold-200 transition-all flex items-center justify-center">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href="#youtube" className="w-8 h-8 rounded-lg bg-navy-900 border border-gold-400/5 hover:border-gold-400/30 text-gold-400 hover:text-gold-200 transition-all flex items-center justify-center">
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Column Quick Links Navigation */}
          <div className="lg:col-span-2 space-y-5">
            <h3 className="font-mono text-[11px] text-gold-300 uppercase tracking-widest border-b border-gold-400/10 pb-2.5">
              Discover Sanctuary
            </h3>
            <div className="flex flex-col gap-3 text-xs text-gray-400 font-sans">
              <button onClick={() => handleLinkClick('#rooms')} className="text-left hover:text-gold-300 transition-colors cursor-pointer">Pavilions & Suites</button>
              <button onClick={() => handleLinkClick('#services')} className="text-left hover:text-gold-300 transition-colors cursor-pointer">Bespoke Gastronomy</button>
              <button onClick={() => handleLinkClick('#services')} className="text-left hover:text-gold-300 transition-colors cursor-pointer">Wellness & Spa</button>
              <button onClick={() => handleLinkClick('#gallery')} className="text-left hover:text-gold-300 transition-colors cursor-pointer">Cinematic Gallery</button>
              <button onClick={() => handleLinkClick('#offers')} className="text-left hover:text-gold-300 transition-colors cursor-pointer">Direct Promo Rates</button>
            </div>
          </div>

          {/* Column Curated Expeditions */}
          <div className="lg:col-span-3 space-y-5">
            <h3 className="font-mono text-[11px] text-gold-300 uppercase tracking-widest border-b border-gold-400/10 pb-2.5">
              Ceylon Highlights
            </h3>
            <div className="flex flex-col gap-3 text-xs text-gray-400 font-sans">
              <span className="block hover:text-gold-300 transition-colors cursor-default">Galle Fortress Safari</span>
              <span className="block hover:text-gold-300 transition-colors cursor-default">Whale Canyon Safaris</span>
              <span className="block hover:text-gold-300 transition-colors cursor-default">Organic White Tea Estates</span>
              <span className="block hover:text-gold-300 transition-colors cursor-default">Yala National Leos Safaris</span>
              <span className="block hover:text-gold-300 transition-colors cursor-default">Sustainable Corals Preservation</span>
            </div>
          </div>

          {/* Column Core Contacts */}
          <div className="lg:col-span-3 space-y-5">
            <h3 className="font-mono text-[11px] text-gold-300 uppercase tracking-widest border-b border-gold-400/10 pb-2.5">
              The Southern Cove
            </h3>
            <div className="space-y-3.5 text-xs text-gray-400 font-sans leading-normal">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <span>Polhena Cove Shorelines, Weligama, Galle, Southern Sri Lanka.</span>
              </div>
              
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                <span className="font-mono">+94 41 228 4549 (Intl Res)</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold-400 shrink-0" />
                <span className="font-mono">ambassador@amaraceylon.com</span>
              </div>
            </div>
          </div>

        </div>

        {/* Lower row details (Legals, payment methods, direct holds) */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-6 font-mono text-[10px] text-gray-500">
          <div className="space-y-1 text-center md:text-left">
            <div>
              <span>© {currentYear} Amara Ceylon Resort & Spa Private Ltd. All sovereign rights reserved.</span>
            </div>
            <div className="flex justify-center md:justify-start gap-4">
              <a href="#privacy" className="hover:text-gold-400 transition-colors">Privacy Charter</a>
              <span>•</span>
              <a href="#terms" className="hover:text-gold-400 transition-colors">Terms of Sanctuary Entry</a>
              <span>•</span>
              <a href="#cookies" className="hover:text-gold-400 transition-colors">Cookies Registry</a>
            </div>
          </div>

          {/* Badges payments cards */}
          <div className="flex flex-wrap items-center gap-4 bg-navy-900/60 p-2.5 border border-gold-400/5 rounded-xl">
             <div className="flex items-center gap-1">
               <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
               <span className="uppercase text-[9px] text-gold-300">SECURE DISPATCH HOLD</span>
             </div>
             <div className="h-4 w-[1px] bg-gold-400/10" />
             <div className="flex items-center gap-1.5 text-xs">
                <CreditCard className="w-4 h-4 text-gray-400" />
                <span>VISA</span>
                <span>•</span>
                <span>MASTERCARD</span>
                <span>•</span>
                <span>AMEX</span>
             </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
