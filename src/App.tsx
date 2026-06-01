/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Sparkles, Award, ShieldCheck, Star } from "lucide-react";
import { motion } from "motion/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import InteractiveShowcase from "./components/InteractiveShowcase";
import ScentNotes from "./components/ScentNotes";
import Reviews from "./components/Reviews";
import FAQ from "./components/FAQ";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative min-h-screen selection:bg-amber-gold/30 selection:text-stone-900 bg-luxury-cream">
      {/* 1. Global Navigation Bar Header (Helpline clearly visible inside) */}
      <Navbar />

      {/* 2. Cinematic Hero Section */}
      <Hero />

      {/* 3. Transitional About Section (Olfactory Introduction) */}
      <section id="about" className="py-20 bg-white border-t border-stone-200/40 relative z-20 font-sans">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            
            <div className="p-8 border border-stone-100 rounded-3xl bg-stone-50 hover:border-amber-gold/20 transition-all duration-300">
              <div className="p-3 w-fit rounded-2xl bg-amber-gold/10 text-amber-dark mb-6">
                <Sparkles size={20} className="stroke-[1.5]" />
              </div>
              <h3 className="font-serif text-xl font-bold text-stone-900">
                The Saffron Spark
              </h3>
              <p className="mt-4 text-xs md:text-sm text-stone-600 leading-relaxed text-justify">
                A rich fusion of Spanish saffron and succulent dry raspberry creates a dynamic opening, captivating anyone around the wearer instantly.
              </p>
            </div>

            <div className="p-8 border border-stone-100 rounded-3xl bg-stone-50 hover:border-amber-gold/20 transition-all duration-300">
              <div className="p-3 w-fit rounded-2xl bg-amber-gold/10 text-amber-dark mb-6">
                <Award size={20} className="stroke-[1.5]" />
              </div>
              <h3 className="font-serif text-xl font-bold text-stone-900">
                Extrait Concentration
              </h3>
              <p className="mt-4 text-xs md:text-sm text-stone-600 leading-relaxed text-justify">
                Unlike weak eau de toilettes, Velvet Bloom contains over 25% premium imported perfume oils for exceptional projection and an 12+ hour trail.
              </p>
            </div>

            <div className="p-8 border border-stone-100 rounded-3xl bg-stone-50 hover:border-amber-gold/20 transition-all duration-300">
              <div className="p-3 w-fit rounded-2xl bg-[#FAF3E8] text-amber-dark mb-6">
                <ShieldCheck size={20} className="stroke-[1.5]" />
              </div>
              <h3 className="font-serif text-xl font-bold text-stone-900">
                Sustainable Luxury ENAAR
              </h3>
              <p className="mt-4 text-xs md:text-sm text-stone-600 leading-relaxed text-justify">
                Ethically processed and carefully packed in hand-finished wooden boxes, making it an excellent flagship gift for corporate circles or close friends.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Interactive Sticky Scroll Animation (Translating and rotating the main bottle image) */}
      <InteractiveShowcase />

      {/* 5. Olfactory Pyramid and Scent Notes tabs */}
      <ScentNotes />

      {/* 6. Patron Feedbacks and Product Longevity indicators */}
      <Reviews />

      {/* 7. Detailed Accordion Frequently Asked Questions FAQ */}
      <FAQ />

      {/* 8. Online Order Reservation Hub and Primary Helpline (+923705629244) display */}
      <ContactSection />

      {/* 9. Footers navigation, copyright and direct hotlines */}
      <Footer />
    </div>
  );
}

