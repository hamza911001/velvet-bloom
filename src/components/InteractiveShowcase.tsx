import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { Phone, CheckCircle, Flame, Sparkles, MessageSquare } from "lucide-react";
import bottleImg from "../assets/images/velvet_bloom_bottle_1780294351153.png";
import wavesImg from "../assets/images/golden_scent_waves_1780294378082.png";

export default function InteractiveShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track scroll position of the entire component container (relative to viewport)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Smooth out the progress value for pristine, fluid scroll reaction
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 22,
    restDelta: 0.001
  });

  // Part 1: Bottle transformations (translates, scales, spins)
  // X translation: Centered -> Left -> Right -> Center-ish
  const bottleX = useTransform(
    smoothProgress,
    [0, 0.3, 0.6, 0.9, 1],
    ["0%", "-25%", "25%", "0%", "0%"]
  );

  // Y translation: Float a bit as you scroll
  const bottleY = useTransform(
    smoothProgress,
    [0, 0.4, 0.8, 1],
    ["0%", "-5%", "5%", "0%"]
  );

  // Rotate the bottle slightly
  const bottleRotate = useTransform(
    smoothProgress,
    [0, 0.3, 0.65, 1],
    [0, -10, 15, 0]
  );

  // Scale the bottle: Entrance scale up, down when text needs space, up at the finish
  const bottleScale = useTransform(
    smoothProgress,
    [0, 0.25, 0.6, 0.8, 1],
    [0.9, 1.15, 0.95, 1.05, 1.0]
  );

  // Part 2: Opacities & Y offsets of individual text layers (creates staggered panels)
  const introOpacity = useTransform(smoothProgress, [0, 0.22, 0.28], [1, 1, 0]);
  const introY = useTransform(smoothProgress, [0, 0.22, 0.28], [0, 0, -30]);

  const detailsOpacity = useTransform(smoothProgress, [0.18, 0.28, 0.45, 0.52], [0, 1, 1, 0]);
  const detailsY = useTransform(smoothProgress, [0.18, 0.28, 0.45, 0.52], [40, 0, 0, -40]);

  const craftOpacity = useTransform(smoothProgress, [0.46, 0.55, 0.72, 0.78], [0, 1, 1, 0]);
  const craftY = useTransform(smoothProgress, [0.46, 0.55, 0.72, 0.78], [40, 0, 0, -40]);

  const CTAOpacity = useTransform(smoothProgress, [0.74, 0.82, 1], [0, 1, 1]);
  const CTAY = useTransform(smoothProgress, [0.74, 0.82, 1], [40, 0, 0]);

  // Floating background elements
  const bgScale = useTransform(smoothProgress, [0, 1], [1, 1.15]);
  const bgOpacity = useTransform(smoothProgress, [0, 0.4, 0.8, 1], [0.12, 0.18, 0.25, 0.20]);
  const bgRotation = useTransform(smoothProgress, [0, 1], [0, 8]);

  const whatsappUrl = `https://wa.me/923705629244?text=Hi%20ENAAR,%20I%20am%20viewing%20the%20interactive%20showcase%20and%20want%20to%20place%20an%20order%20for%20Velvet%20Bloom.`;

  return (
    <section
      id="interactive"
      ref={containerRef}
      className="relative w-full"
      style={{ height: "300vh" }} // Provides ample scroll runway
    >
      {/* Sticky Frame: Pins container inside viewport as page scrolls */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#050505] via-[#0A0A0A] to-[#050505]">
        
        {/* Dynamic Abstract Background (Liquid Waves generated asset) */}
        <motion.div
          className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center opacity-15"
          style={{
            scale: bgScale,
            opacity: bgOpacity,
            rotate: bgRotation
          }}
        >
          <img
            src={wavesImg}
            alt="Golden fluid background"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        {/* Floating Ambient Sparks */}
        <div className="absolute inset-0 pointer-events-none z-10">
          <span className="absolute top-[20%] left-[10%] w-2 h-2 rounded-full bg-amber-gold/30 animate-ping" />
          <span className="absolute top-[60%] right-[15%] w-3 h-3 rounded-full bg-amber-gold/25 animate-pulse" />
          <span className="absolute bottom-[20%] left-[45%] w-1.5 h-1.5 rounded-full bg-amber-dark/20 animate-bounce" />
        </div>

        {/* Sticky Visual Grid Layout */}
        <div id="sticky-grid-container" className="relative w-full h-full max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 items-center z-10 pointer-events-none">
          
          {/* LEFT/RIGHT STICKY CANVASES */}
          {/* Left Canvas: Holds content layers for desktop. (On mobile, absolute centered overlays) */}
          <div className="relative h-full flex flex-col justify-center select-none pointer-events-auto pr-0 md:pr-12 md:order-1 order-2">
            
            {/* Slide 1: Welcome & Olfactory Intro */}
            <motion.div
              style={{ opacity: introOpacity, y: introY }}
              className="absolute left-0 right-0 py-6"
            >
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-gold/10 rounded-full border border-amber-gold/20 text-[11px] uppercase tracking-[0.25em] text-amber-dark font-semibold mb-5 font-sans">
                <Sparkles size={11} className="text-amber-gold" />
                <span>The Scent Profile</span>
              </div>
              <h2 className="font-serif text-4xl lg:text-5xl text-stone-900 font-extrabold tracking-tight leading-tight">
                An Indulgent <br />
                <span className="italic font-medium text-amber-dark font-serif">Leather-Raspberry</span> <br />
                Masterpiece
              </h2>
              <p className="mt-6 text-sm text-stone-600 leading-relaxed font-sans max-w-md">
                Velvet Bloom unfolds instantly with a burst of lush, ripe wild raspberry intertwined with opulent saffron petals. A warm, animalic heart beats with rich leather notes, embodying unparalleled sophistication.
              </p>
              <div className="mt-8 flex items-center gap-4 text-xs tracking-wider uppercase font-semibold text-stone-400">
                <span>SCROLL TO UNCOVER THE CRAFT</span>
                <span className="inline-block animate-bounce">↓</span>
              </div>
            </motion.div>

            {/* Slide 2: Selected Notes & Deep Dive */}
            <motion.div
              style={{ opacity: detailsOpacity, y: detailsY }}
              className="absolute left-0 right-0 py-6"
            >
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-gold/10 rounded-full border border-amber-gold/20 text-[11px] uppercase tracking-[0.25em] text-amber-dark font-semibold mb-5 font-sans">
                <Flame size={11} className="text-amber-gold" />
                <span>Premium Extract</span>
              </div>
              <h2 className="font-serif text-4xl lg:text-5xl text-stone-900 font-extrabold tracking-tight leading-tight">
                Inspired By <br />
                <span className="italic font-medium text-amber-dark font-serif">Tuscan Leather</span>
              </h2>
              <p className="mt-6 text-sm text-stone-600 leading-relaxed font-sans max-w-md">
                Blending traditional craftsmanship with contemporary flare. The smoky velvet leather sits proudly in the base, supported beautifully by resinous sweet amber, raw suede, and mystical dry woods that linger on the skin for over 12 hours.
              </p>
              
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="flex flex-col border-l border-amber-gold/30 pl-4 py-1">
                  <span className="text-xs uppercase tracking-widest text-stone-500 font-semibold">Longevity</span>
                  <span className="text-base font-serif font-extrabold text-stone-900">12+ Hours</span>
                </div>
                <div className="flex flex-col border-l border-amber-gold/30 pl-4 py-1">
                  <span className="text-xs uppercase tracking-widest text-stone-500 font-semibold">Concentration</span>
                  <span className="text-base font-serif font-extrabold text-[#C29A4D]">Extrait</span>
                </div>
              </div>
            </motion.div>

            {/* Slide 3: The Crystal Vessel Craftsmanship */}
            <motion.div
              style={{ opacity: craftOpacity, y: craftY }}
              className="absolute left-0 right-0 py-6"
            >
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-stone-900/10 rounded-full border border-stone-200 text-[11px] uppercase tracking-[0.25em] text-stone-800 font-semibold mb-5 font-sans">
                <span>The Heavy Glass Bottle</span>
              </div>
              <h2 className="font-serif text-4xl lg:text-5xl text-stone-900 font-extrabold tracking-tight leading-tight">
                Pure Crystalline <br />
                <span className="italic font-medium text-amber-dark font-serif">Vessel Architecture</span>
              </h2>
              <p className="mt-6 text-sm text-stone-600 leading-relaxed font-sans max-w-md">
                As seen in our cinematic video, Velvet Bloom inside its heavy French-cut glass bottle features beautiful high-refraction indices. High-quality heavy metallic sprayer neck collars are paired with a crystal-clear heavy protective square cap.
              </p>

              <div className="mt-6 space-y-3 font-sans text-xs font-semibold text-stone-700">
                <div className="flex items-center gap-2">
                  <CheckCircle size={14} className="text-[#C29A4D]" />
                  <span>French-cut heavyweight glass architecture</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle size={14} className="text-[#C29A4D]" />
                  <span>Luxurious gold metal collar under sprayer</span>
                </div>
              </div>
            </motion.div>

            {/* Slide 4: Contact helpline prominence */}
            <motion.div
              style={{ opacity: CTAOpacity, y: CTAY }}
              className="absolute left-0 right-0 py-6"
            >
              <span className="text-[#8E5A1B] text-xs font-black uppercase tracking-[0.3em] font-sans">
                SECURE YOUR BOTTLE
              </span>
              <h2 className="font-serif text-4xl lg:text-5xl text-stone-900 font-extrabold tracking-tight leading-tight mt-3">
                Uncompromising <br />
                <span className="italic font-medium text-amber-gold font-serif">Scent Prestige</span>
              </h2>
              <p className="mt-5 text-sm text-stone-600 leading-relaxed font-sans max-w-md">
                To order or query about custom gifting and secure home delivery, connect directly with ENAAR. Call us or send a direct text on WhatsApp.
              </p>

              {/* Directly visible helpline inside showcase */}
              <div id="showcase-cta-box" className="mt-8 bg-white/90 border border-amber-gold/20 rounded-2xl p-5 shadow-sm max-w-md backdrop-blur-sm">
                <span className="text-[10px] uppercase tracking-wider text-amber-dark font-bold block mb-1">
                  OFFICIAL SALES HELPLINE
                </span>
                <a
                  href="tel:+923705629244"
                  className="text-2xl md:text-3xl font-bold font-mono tracking-tight text-stone-900 hover:text-amber-gold transition-colors flex items-center gap-2"
                >
                  <Phone className="text-amber-gold animate-bounce" size={22} />
                  +92 370 5629244
                </a>
                
                <div className="mt-4 flex gap-3">
                  <a
                    href="tel:+923705629244"
                    className="flex-1 bg-amber-gold/15 hover:bg-amber-gold/25 text-amber-dark text-xs font-semibold py-2.5 rounded-lg text-center transition-colors font-sans border border-amber-gold/25"
                  >
                    Direct Call
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-stone-950 hover:bg-stone-850 text-white text-xs font-semibold py-2.5 rounded-lg text-center transition-colors font-sans flex items-center justify-center gap-1.5"
                  >
                    <MessageSquare size={13} />
                    <span>WhatsApp Order</span>
                  </a>
                </div>
              </div>
            </motion.div>

          </div>

          {/* Right Canvas: Holds our STICKY floating product bottle */}
          <div className="relative h-full flex items-center justify-center pointer-events-none md:order-2 order-1 md:py-0 py-12">
            <motion.div
              className="absolute pointer-events-auto"
              style={{
                x: bottleX,
                y: bottleY,
                rotate: bottleRotate,
                scale: bottleScale,
              }}
            >
              <div className="relative w-[300px] sm:w-[350px] md:w-[400px] lg:w-[420px] transition-transform duration-300">
                {/* Ambient glowing shadow layer behind bottle */}
                <span className="absolute -inset-4 bg-[#8E5A1B]/12 blur-3xl rounded-full z-0 pointer-events-none" />

                {/* Main high-resolution generated bottle image */}
                <img
                  src={bottleImg}
                  alt="Velvet Bloom Fragrance Bottle"
                  className="relative z-10 w-full h-auto drop-shadow-[0_25px_30px_rgba(30,20,15,0.22)] select-none hover:scale-[1.02] transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />

                {/* Scent Wave particles swirling (simulates visual overlay like in video) */}
                <motion.div
                  className="absolute -top-[10%] -left-[10%] w-[120%] h-[120%] z-20 pointer-events-none mix-blend-screen opacity-20"
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
                >
                  <img
                    src={wavesImg}
                    alt="Swirling overlay ribbon"
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
                
              </div>
            </motion.div>
          </div>

        </div>
        
        {/* Animated Scroll Progress indicator on bottom */}
        <div className="w-full h-1 bg-stone-200 relative z-20">
          <motion.div
            className="h-full bg-gradient-to-r from-amber-gold to-amber-dark origin-left"
            style={{ scaleX: smoothProgress }}
          />
        </div>

      </div>
    </section>
  );
}
