import { Phone, MessageSquare, Heart } from "lucide-react";

export default function Footer() {
  const whatsappUrl = `https://wa.me/923705629244?text=Hi%20ENAAR,%20I%2520am%2520inquiring%2520about%25252520Velvet%25252520Bloom.`;

  return (
    <footer className="bg-stone-950 text-white pt-16 pb-12 font-sans border-t border-stone-850">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Brand signoff and phone highlights */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pb-12 border-b border-stone-900">
          
          <div className="md:col-span-4 flex flex-col gap-3">
            <div className="flex flex-col">
              <span className="text-2xl font-serif font-extrabold tracking-[0.22em] text-white">
                ENAAR
              </span>
              <span className="text-[10px] uppercase tracking-[0.35em] text-[#C29A4D] font-bold mt-0.5">
                VELVET BLOOM
              </span>
            </div>
            <p className="mt-2 text-xs text-stone-500 leading-relaxed text-justify">
              An interactive scroll-animated landing page showcasing the absolute apex of luxury unisex perfumery, inspired by exotic Tuscan Leather.
            </p>
          </div>

          <div className="md:col-span-4 flex flex-col gap-2">
            <span className="text-xs uppercase tracking-widest text-stone-400 font-bold mb-2">
              Sections Map
            </span>
            <div className="grid grid-cols-2 gap-2 text-xs text-stone-500 font-semibold">
              <a href="#hero" className="hover:text-amber-gold transition-colors">Hero Home</a>
              <a href="#about" className="hover:text-amber-gold transition-colors">Olfactory Scent</a>
              <a href="#notes" className="hover:text-amber-gold transition-colors">Scent Pyramids</a>
              <a href="#interactive" className="hover:text-amber-gold transition-colors">Craftsmanship</a>
              <a href="#reviews" className="hover:text-amber-gold transition-colors">Patron Reviews</a>
              <a href="#faq" className="hover:text-amber-gold transition-colors">FAQs Answers</a>
            </div>
          </div>

          <div className="md:col-span-4 flex flex-col gap-3">
            <span className="text-xs uppercase tracking-widest text-[#C29A4D] font-bold">
              Let's Connect Directly
            </span>
            <p className="text-xs text-stone-500">
              Immediate call coordinates and WhatsApp dispatch coordinator logs.
            </p>
            
            <div className="flex flex-col gap-2 text-sm mt-1">
              <a
                href="tel:+923705629244"
                className="text-stone-100 hover:text-amber-gold transition-colors font-mono font-bold flex items-center gap-2"
              >
                <Phone size={14} className="text-amber-gold" />
                +92 370 5629244
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-100 hover:text-amber-gold transition-colors font-mono font-bold flex items-center gap-2"
              >
                <MessageSquare size={14} className="text-[#C29A4D]" />
                WhatsApp Order Line
              </a>
            </div>
          </div>

        </div>

        {/* Legal Signoffs */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-600 font-semibold">
          <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-4">
            <span>© {new Date().getFullYear()} ENAAR Prestige. All rights reserved.</span>
            <span className="hidden sm:inline">|</span>
            <a href="#faq" className="hover:text-stone-400">T&C Policies</a>
            <span className="hidden sm:inline">|</span>
            <a href="#faq" className="hover:text-stone-400">Privacy Security</a>
          </div>

          <div className="flex items-center gap-1">
            <span>Formulated & Crafted for</span>
            <span className="font-extrabold text-[#C29A4D]">ENAAR Elite Patrons</span>
            <Heart size={10} className="text-amber-dark fill-amber-dark ml-1" />
          </div>
        </div>

      </div>
    </footer>
  );
}
