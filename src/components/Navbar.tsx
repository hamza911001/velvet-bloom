import { useState, useEffect } from "react";
import { Phone, MessageSquare, Menu, X, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const phoneNumberEncoded = "%2B923705629244";
  const whatsappUrl = `https://wa.me/923705629244?text=Hi%20ENAAR,%20I%20am%20interested%20in%20the%20Velvet%20Bloom%20fragrance.%20Please%20tell%20me%20more%20details!`;

  return (
    <>
      {/* Top Banner indicating priority service */}
      <div 
        id="navbar-top-bar" 
        className="w-full bg-amber-dark text-white text-[11px] uppercase tracking-[0.25em] text-center py-2 px-4 flex items-center justify-center gap-2 z-50 font-sans"
      >
        <Sparkles size={12} className="text-amber-gold animate-pulse" />
        <span>Luxury Unisex Fragrance — Inspired by Tuscan Leather</span>
        <span className="hidden md:inline">|</span>
        <span className="hidden md:flex items-center gap-1.5 font-medium">
          Order Helpline: <a href="tel:+923705629244" className="hover:underline text-amber-gold font-bold">+92 370 5629244</a>
        </span>
      </div>

      <header
        id="app-navbar"
        className={`sticky top-0 left-0 w-full z-40 transition-all duration-500 font-sans ${
          scrolled
            ? "bg-luxury-cream/90 backdrop-blur-md shadow-sm border-b border-amber-gold/10 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          
          {/* Brand Logo - Minimalist Luxury Signage */}
          <a href="#hero" className="flex flex-col group gap-0.5">
            <span className="text-2xl font-serif font-extrabold tracking-[0.18em] text-stone-900 group-hover:text-amber-gold transition-colors duration-300">
              ENAAR
            </span>
            <span className="text-[9px] uppercase tracking-[0.34em] font-medium text-stone-500 group-hover:text-amber-dark transition-colors duration-300 -mt-0.5">
              VELVET BLOOM
            </span>
          </a>

          {/* Nav Links - Desktop */}
          <nav className="hidden md:flex items-center gap-8 text-[13px] uppercase tracking-[0.18em] text-stone-600 font-semibold">
            <a href="#about" className="hover:text-amber-gold transition-colors duration-200">The Scent</a>
            <a href="#notes" className="hover:text-amber-gold transition-colors duration-200">Olfactory Pyramid</a>
            <a href="#interactive" className="hover:text-amber-gold transition-colors duration-200">The Craft</a>
            <a href="#reviews" className="hover:text-amber-gold transition-colors duration-200">Reviews</a>
            <a href="#faq" className="hover:text-amber-gold transition-colors duration-200">FAQ</a>
          </nav>

          {/* Core Contact Widget - High Contrast Callout */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="flex flex-col items-end">
              <span className="text-[10px] uppercase tracking-wider text-amber-dark font-bold">
                Order Helpline 24/7
              </span>
              <a
                id="navbar-phone-hyperlink"
                href="tel:+923705629244"
                className="text-stone-905 text-base font-bold tracking-wide hover:text-amber-gold transition-colors flex items-center gap-1.5"
              >
                <Phone size={14} className="text-amber-gold animate-bounce" />
                +92 370 5629244
              </a>
            </div>
            
            <a
              id="navbar-whatsapp-cta"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-stone-900 hover:bg-amber-gold text-white hover:text-stone-950 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-widest flex items-center gap-2 transition-all duration-300 shadow-md border border-stone-800 hover:border-amber-gold"
            >
              <MessageSquare size={13} />
              <span>WhatsApp Order</span>
            </a>
          </div>

          {/* Contact & Hamburger - Tablets & Mobile */}
          <div className="flex items-center gap-3 md:gap-4 lg:hidden">
            {/* Quick dial icon */}
            <a
              href="tel:+923705629244"
              className="p-2.5 rounded-full bg-amber-gold/15 text-amber-dark hover:bg-amber-gold/30 transition-colors"
              title="Call Helpline"
            >
              <Phone size={16} />
            </a>
            
            {/* Quick WhatsApp icon */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-stone-900 text-white hover:bg-amber-gold hover:text-stone-950 transition-colors"
              title="WhatsApp Order"
            >
              <MessageSquare size={16} />
            </a>

            <button
              id="navbar-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-stone-800 hover:text-amber-gold transition-colors focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </header>

      {/* Floating Widget indicating hotline - bottom corner on mobile */}
      <div className="fixed bottom-6 right-6 z-50 pointer-events-none flex flex-col items-end gap-3 filter drop-shadow-xl font-sans lg:hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="pointer-events-auto bg-stone-950/90 text-white flex items-center gap-3 py-3 px-4 rounded-full border border-stone-800 backdrop-blur-md"
        >
          <div className="flex flex-col">
            <span className="text-[8px] uppercase tracking-wider text-amber-gold font-semibold">Immediate Order</span>
            <a href="tel:+923705629244" className="text-xs font-extrabold">+92 370 5629244</a>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 bg-emerald-600 hover:bg-emerald-500 rounded-full text-white transition-colors flex ml-1"
          >
            <MessageSquare size={14} />
          </a>
        </motion.div>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-[88px] bg-luxury-cream border-b border-amber-gold/20 shadow-xl z-30 py-6 px-8 flex flex-col gap-5 md:hidden font-sans"
          >
            <div className="flex flex-col gap-4 text-sm font-semibold uppercase tracking-widest text-stone-700">
              <a
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-amber-gold transition-colors py-2 border-b border-stone-100"
              >
                The Scent
              </a>
              <a
                href="#notes"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-amber-gold transition-colors py-2 border-b border-stone-100"
              >
                Olfactory Pyramid
              </a>
              <a
                href="#interactive"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-amber-gold transition-colors py-2 border-b border-stone-100"
              >
                The Craft
              </a>
              <a
                href="#reviews"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-amber-gold transition-colors py-2 border-b border-stone-100"
              >
                Reviews
              </a>
              <a
                href="#faq"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-amber-gold transition-colors py-2 border-b border-stone-100"
              >
                FAQ
              </a>
            </div>

            <div className="flex flex-col gap-3 pt-2">
              <span className="text-xs uppercase tracking-widest text-amber-dark font-medium text-center">
                Contact & Direct Ordering:
              </span>
              <a
                href="tel:+923705629244"
                className="flex items-center justify-center gap-2 bg-amber-gold/10 text-amber-dark py-3 rounded-xl text-sm font-bold border border-amber-gold/20"
              >
                <Phone size={15} />
                <span>Call +92 370 5629244</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-stone-900 text-white py-3 rounded-xl text-sm font-bold hover:bg-stone-850"
              >
                <MessageSquare size={15} />
                <span>WhatsApp Instant Order</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
