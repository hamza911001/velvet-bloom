import { motion } from "motion/react";
import { Phone, MessageSquare, Flame, Sparkles, ChevronDown } from "lucide-react";
import bottleImg from "../assets/images/velvet_bloom_bottle_1780294351153.png";
import wavesImg from "../assets/images/golden_scent_waves_1780294378082.png";

export default function Hero() {
  const whatsappUrl = `https://wa.me/923705629244?text=Hi%20ENAAR,%20I%20am%20viewing%20your%20website%20and%20want%20to%20order%20the%20Velvet%20Bloom%20perfume.`;

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] w-full bg-gradient-to-b from-luxury-cream to-luxury-beige flex items-center overflow-hidden pt-12 pb-24 md:py-0 font-sans"
    >
      {/* Background golden wave decorations */}
      <div className="absolute right-0 top-0 w-full md:w-3/5 h-full opacity-10 md:opacity-[0.14] pointer-events-none mix-blend-screen">
        <img
          src={wavesImg}
          alt="Golden fluid motion background"
          className="w-full h-full object-cover object-left"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 items-center relative z-10 w-full">
        
        {/* Left Side: Editorial Typography Column */}
        <div className="md:col-span-7 flex flex-col justify-center">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-1.5 text-amber-dark uppercase tracking-[0.25em] text-xs font-bold font-sans mb-6"
          >
            <Sparkles size={14} className="text-[#C29A4D]" />
            <span>The Art of High Perfumery</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-serif text-stone-900 font-extrabold tracking-tight leading-none"
          >
            VELVET <br />
            <span className="text-[#8E5A1B] italic font-medium font-serif">BLOOM</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-[13px] uppercase tracking-[0.38em] text-stone-500 font-bold mt-3 pl-1"
          >
            UNISEX EXTRAIT DE PARFUM
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-6 text-base text-stone-600 leading-relaxed max-w-lg font-sans text-justify"
          >
            A hypnotic olfactory journey inspired by the wild magnetism of <strong>Tuscan Leather</strong>. Rich, velvety dark suede harmonizes with succulent wild raspberries and warm, opulent Spanish saffron. An indelible signature scent that commands authority and demands soft, sensual intrigue.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          >
            {/* Primary Action Button */}
            <a
              id="hero-order-cta"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-stone-950 hover:bg-[#8E5A1B] text-white font-semibold uppercase tracking-widest text-xs px-8 py-4 rounded-xl text-center shadow-lg transition-all duration-300 flex items-center justify-center gap-2 border border-stone-800"
            >
              <MessageSquare size={14} />
              <span>Order via WhatsApp</span>
            </a>

            {/* Direct dial badge */}
            <a
              id="hero-call-cta"
              href="tel:+923705629244"
              className="bg-white/80 hover:bg-white text-stone-900 border border-stone-200/80 hover:border-amber-gold/50 font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-xl text-center shadow-sm transition-all duration-300 flex items-center justify-center gap-2.5"
            >
              <Phone size={14} className="text-amber-gold animate-pulse" />
              <span>Helpline: +92 370 5629244</span>
            </a>
          </motion.div>

          {/* Quick specs / tags */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-10 pt-8 border-t border-stone-200/80 max-w-md flex flex-wrap gap-x-6 gap-y-3 text-xs font-semibold text-stone-600 font-sans"
          >
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-gold" />
              <span>Premium Oil Imports</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-gold" />
              <span>Exceptional Sillage & Trail</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-gold" />
              <span>Beautiful Wood Packaging</span>
            </div>
          </motion.div>

        </div>

        {/* Right Side: Showcase image & Floating components */}
        <div id="hero-graphic-column" className="md:col-span-5 relative flex items-center justify-center select-none">
          
          {/* Animated Glow backlighting */}
          <motion.div
            animate={{ 
              scale: [1, 1.12, 1], 
              opacity: [0.25, 0.35, 0.25] 
            }}
            transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
            className="absolute w-[80%] h-[80%] bg-amber-gold/20 blur-[90px] rounded-full z-0"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.9, type: "spring", stiffness: 60 }}
            className="relative z-10 w-4/5 max-w-[340px] md:max-w-[380px] drop-shadow-[0_30px_35px_rgba(26,20,15,0.25)]"
          >
            {/* The absolute centered generated image */}
            <img
              src={bottleImg}
              alt="Velvet Bloom Perfume luxury bottle shot"
              className="w-full h-auto transition-transform duration-500 hover:scale-[1.03]"
              referrerPolicy="no-referrer"
            />
            
            {/* Elegant overlay ribbon representing liquid notes */}
            <div className="absolute inset-0 pointer-events-none mix-blend-screen opacity-20 transform scale-110 rotate-12">
              <img
                src={wavesImg}
                alt="Waved ribbon overlay"
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

          {/* Scent notes floating badges */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="absolute top-[10%] right-[2%] z-20 bg-stone-900/90 backdrop-blur-md text-white border border-stone-800 rounded-2xl p-3 shadow-md flex items-center gap-2.5 max-w-[170px]"
          >
            <div className="p-2 bg-amber-gold/25 rounded-xl text-amber-gold shrink-0">
              <Flame size={16} />
            </div>
            <div className="flex flex-col text-left font-sans">
              <span className="text-[9px] uppercase tracking-wider text-stone-400">Main Ingredient</span>
              <span className="text-[11px] font-bold text-stone-100">Smoky Suede</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="absolute bottom-[15%] left-[2%] z-20 bg-white/95 backdrop-blur-md text-stone-900 border border-stone-100 rounded-2xl p-3 shadow-md flex items-center gap-2.5 max-w-[160px]"
          >
            <div className="p-2 bg-[#FAF3E8] rounded-xl text-amber-dark shrink-0">
              <Sparkles size={16} />
            </div>
            <div className="flex flex-col text-left font-sans">
              <span className="text-[9px] uppercase tracking-wider text-stone-400">Sweetness</span>
              <span className="text-[11px] font-bold text-stone-900">Fresh Raspberry</span>
            </div>
          </motion.div>

        </div>

      </div>

      {/* Floating Section Navigator down arrow */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-stone-400 select-none pointer-events-none">
        <span className="text-[9px] uppercase tracking-[0.25em] font-medium">Explore Velvet Bloom</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown size={14} className="text-amber-gold" />
        </motion.div>
      </div>

    </section>
  );
}
