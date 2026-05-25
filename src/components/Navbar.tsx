import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Globe, DollarSign, Sparkles, ChevronDown } from 'lucide-react';
import { Currency, Language } from '../types';
import { CURRENCIES, LANGUAGES } from '../data/mockData';

interface NavbarProps {
  onBookNow: () => void;
  selectedCurrency: Currency;
  setSelectedCurrency: (curr: Currency) => void;
  selectedLanguage: Language;
  setSelectedLanguage: (lang: Language) => void;
}

export default function Navbar({
  onBookNow,
  selectedCurrency,
  setSelectedCurrency,
  selectedLanguage,
  setSelectedLanguage
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showCurrencyDropdown, setShowCurrencyDropdown] = useState(false);
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);

  const currencyRef = useRef<HTMLDivElement>(null);
  const languageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Dropdown outside click handler
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        currencyRef.current &&
        !currencyRef.current.contains(event.target as Node)
      ) {
        setShowCurrencyDropdown(false);
      }
      if (
        languageRef.current &&
        !languageRef.current.contains(event.target as Node)
      ) {
        setShowLanguageDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const menuItems = [
    { label: 'Sanctuaries', href: '#rooms' },
    { label: 'Indulgences', href: '#services' },
    { label: 'Exclusive Deals', href: '#offers' },
    { label: 'Curated Gallery', href: '#gallery' },
    { label: 'Location & Heritage', href: '#location' },
  ];

  const handleScrollToSegment = (href: string) => {
    setIsMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = 80; // height of the navbar
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-navy-900/95 backdrop-blur-md border-b border-gold-400/10 shadow-lg py-3'
            : 'bg-gradient-to-b from-navy-950/80 to-transparent py-5'
        }`}
        id="navbar-widget"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-8 flex justify-between items-center">
          {/* Branding Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 group select-none"
            id="brand-logo-btn"
          >
            <div className="w-10 h-10 border border-gold-400/40 rounded-full flex items-center justify-center bg-navy-900 group-hover:scale-105 transition-all">
              <Sparkles className="w-[18px] h-[18px] text-gold-400" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg tracking-widest text-gold-300 uppercase leading-none font-bold group-hover:text-gold-200 transition-colors">AMARA</span>
              <span className="font-mono text-[9px] tracking-[0.25em] text-gray-400 leading-none mt-1">CEYLON RESORT</span>
            </div>
          </a>

          {/* Desktop Navigation Link options */}
          <div className="hidden lg:flex items-center gap-8 text-xs font-mono tracking-widest text-gray-300 uppercase">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleScrollToSegment(item.href);
                }}
                className="hover:text-gold-300 transition-colors py-2 relative group cursor-pointer"
                id={`nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold-400 transition-all group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Desktop Utility switches and booking triggering */}
          <div className="hidden lg:flex items-center gap-6">
            {/* Currency selector drops */}
            <div className="relative" ref={currencyRef}>
              <button
                onClick={() => {
                  setShowCurrencyDropdown(!showCurrencyDropdown);
                  setShowLanguageDropdown(false);
                }}
                className="flex items-center gap-1.5 text-xs text-gray-300 font-mono tracking-wider hover:text-gold-400 transition-colors cursor-pointer"
                id="currency-switch-trigger"
              >
                <DollarSign className="w-3.5 h-3.5 text-gold-400/80" />
                <span>{selectedCurrency.code}</span>
                <ChevronDown className="w-3 h-3 opacity-60" />
              </button>

              <AnimatePresence>
                {showCurrencyDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-3 w-40 glass-effect bg-navy-900 rounded-lg p-2 shadow-xl border border-gold-400/20 z-50 text-xs"
                    id="currency-dropdown-list"
                  >
                    <div className="font-mono text-[10px] text-gold-400 uppercase tracking-widest p-2 border-b border-gold-400/10 mb-1 leading-none">Currency</div>
                    {CURRENCIES.map((curr) => (
                      <button
                        key={curr.code}
                        onClick={() => {
                          setSelectedCurrency(curr);
                          setShowCurrencyDropdown(false);
                        }}
                        className={`w-full text-left py-2 px-3 hover:bg-gold-500/10 rounded-md transition-colors flex justify-between items-center cursor-pointer ${
                          selectedCurrency.code === curr.code ? 'text-gold-400 bg-gold-400/5 font-semibold' : 'text-gray-300'
                        }`}
                      >
                        <span>{curr.label}</span>
                        <span className="font-mono text-[10px] opacity-60">{curr.symbol}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Language selector drops */}
            <div className="relative" ref={languageRef}>
              <button
                onClick={() => {
                  setShowLanguageDropdown(!showLanguageDropdown);
                  setShowCurrencyDropdown(false);
                }}
                className="flex items-center gap-1.5 text-xs text-gray-300 font-mono tracking-wider hover:text-gold-400 transition-colors cursor-pointer"
                id="language-switch-trigger"
              >
                <Globe className="w-3.5 h-3.5 text-gold-400/80" />
                <span>{selectedLanguage.code}</span>
                <ChevronDown className="w-3 h-3 opacity-60" />
              </button>

              <AnimatePresence>
                {showLanguageDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-3 w-40 glass-effect bg-navy-900 rounded-lg p-2 shadow-xl border border-gold-400/20 z-50 text-xs"
                    id="language-dropdown-list"
                  >
                    <div className="font-mono text-[10px] text-gold-400 uppercase tracking-widest p-2 border-b border-gold-400/10 mb-1 leading-none">Language</div>
                    {LANGUAGES.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setSelectedLanguage(lang);
                          setShowLanguageDropdown(false);
                        }}
                        className={`w-full text-left py-2 px-3 hover:bg-gold-500/10 rounded-md transition-colors flex items-center gap-2 cursor-pointer ${
                          selectedLanguage.code === lang.code ? 'text-gold-400 bg-gold-400/5 font-semibold' : 'text-gray-300'
                        }`}
                      >
                        <span className="text-base leading-none">{lang.flag}</span>
                        <span>{lang.label}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Gold primary reservation button */}
            <button
              onClick={onBookNow}
              className="bg-gold-400 hover:bg-gold-500 text-navy-950 font-mono text-[10px] tracking-[0.16em] uppercase font-bold py-2.5 px-5 rounded border border-gold-300/40 shadow-md shadow-gold-500/15 cursor-pointer hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
              id="top-book-now-cta"
            >
              Reserve Sanctuary
            </button>
          </div>

          {/* Mobile menu and navigation toggle button */}
          <div className="flex lg:hidden items-center gap-4">
            <button
              onClick={onBookNow}
              className="bg-gold-400 text-navy-950 text-[9px] font-mono font-bold uppercase tracking-wider py-1.5 px-3 rounded shadow"
              id="mobile-quick-book-cta"
            >
              Reserve
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-1.5 text-gold-300 hover:text-gold-100 bg-navy-900/60 rounded border border-gold-400/20 focus:outline-none cursor-pointer"
              id="mobile-menu-trigger"
              aria-label="Navigation mobile menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Screen Mobile drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.35 }}
            className="fixed inset-y-0 right-0 w-80 max-w-full z-50 bg-navy-900/98 backdrop-blur-xl border-l border-gold-400/10 p-6 shadow-2xl flex flex-col justify-between"
            id="mobile-navigation-canvas"
          >
            <div className="space-y-8">
              {/* Logo drawer brand */}
              <div className="flex justify-between items-center border-b border-gold-400/10 pb-5">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-[18px] h-[18px] text-gold-400" />
                  <span className="font-serif text-base tracking-widest text-gold-300 uppercase leading-none font-bold">AMARA CLN</span>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1 text-gold-300 hover:text-gold-100 cursor-pointer"
                  id="mobile-drawer-close-btn"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile menu list */}
              <div className="flex flex-col gap-6 text-sm font-mono tracking-widest text-gray-300 uppercase">
                {menuItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleScrollToSegment(item.href);
                    }}
                    className="hover:text-gold-300 transition-colors py-1.5 px-1 block border-b border-gold-400/5"
                    id={`mobile-nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {item.label}
                  </a>
                ))}
              </div>

              {/* Currency and Language selector combinations in Mobile */}
              <div className="pt-4 grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <span className="block text-[10px] font-mono text-gold-400 uppercase tracking-widest">CURRENCY</span>
                  <select
                    value={selectedCurrency.code}
                    onChange={(e) => {
                      const found = CURRENCIES.find(c => c.code === e.target.value);
                      if (found) setSelectedCurrency(found);
                    }}
                    className="w-full bg-navy-950/80 text-gold-100 border border-gold-400/20 rounded p-2 text-xs font-mono focus:outline-none"
                    id="mobile-currency-select"
                  >
                    {CURRENCIES.map(c => (
                      <option key={c.code} value={c.code}>{c.label}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <span className="block text-[10px] font-mono text-gold-400 uppercase tracking-widest">LANGUAGE</span>
                  <select
                    value={selectedLanguage.code}
                    onChange={(e) => {
                      const found = LANGUAGES.find(l => l.code === e.target.value);
                      if (found) setSelectedLanguage(found);
                    }}
                    className="w-full bg-navy-950/80 text-gold-100 border border-gold-400/20 rounded p-2 text-xs font-mono focus:outline-none"
                    id="mobile-language-select"
                  >
                    {LANGUAGES.map(l => (
                      <option key={l.code} value={l.code}>{l.label}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Mobile Footer booking activation */}
            <div className="space-y-4">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onBookNow();
                }}
                className="w-full bg-gold-400 hover:bg-gold-500 text-navy-950 font-mono text-[11px] font-semibold py-3 px-4 rounded shadow-xl tracking-widest uppercase transition-all duration-300 text-center cursor-pointer"
                id="mobile-drawer-book-cta"
              >
                BOOK SECURED SANCTUARY
              </button>
              <div className="text-center font-mono text-[9px] text-gray-500 leading-normal">
                AMARA CEYLON RESORT & SPA
                <br />
                SOUTHERN COVE, SRI LANKA
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
