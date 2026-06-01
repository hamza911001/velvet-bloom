import { Star, MessageSquare, Phone } from "lucide-react";
import { APP_REVIEWS } from "../types";

export default function Reviews() {
  const whatsappUrl = `https://wa.me/923705629244?text=Hi%20ENAAR,%20I'm%20impressed%20by%20the%20Velvet%20Bloom%20customer%20reviews.%20I'd%20like%20to%20order%20one%20bottle.`;

  return (
    <section id="reviews" className="py-24 bg-luxury-cream border-t border-stone-200/40 font-sans">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#8E5A1B] font-black">
              Verified Patron Reviews
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-extrabold tracking-tight mt-3 text-stone-900 leading-tight">
              Honorable <span className="italic font-normal text-amber-dark font-serif">Aura Feedbacks</span>
            </h2>
          </div>
          <p className="text-sm text-stone-500 max-w-sm font-sans leading-relaxed text-justify">
            Discover why our clients are calling Velvet Bloom an exquisite substitute for ultra-premium niche offerings. No fluff, only pure sillage performance.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {APP_REVIEWS.map((review) => (
            <div
              key={review.id}
              className="bg-white border border-stone-200/80 rounded-3xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow duration-300"
            >
              <div>
                {/* Stars */}
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={15} className="fill-amber-gold text-amber-gold" />
                  ))}
                </div>

                <p className="text-sm text-stone-700 leading-relaxed italic font-serif text-justify">
                  "{review.text}"
                </p>
              </div>

              {/* Author Metadata */}
              <div className="flex items-center gap-3.5 mt-8 pt-6 border-t border-stone-100">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-10 h-10 rounded-full object-cover border border-stone-200"
                  referrerPolicy="no-referrer"
                />
                <div className="flex flex-col text-left">
                  <span className="text-[12px] font-bold text-stone-900 leading-tight">{review.name}</span>
                  <span className="text-[10px] text-stone-400 mt-0.5 uppercase tracking-wider">{review.location}</span>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Trust Pilot Accent Promo Helpline callout */}
        <div id="reviews-lead-box" className="mt-16 bg-[#F4EEE6] border border-amber-gold/25 rounded-3xl p-8 max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 shadow-sm">
          <div className="text-center md:text-left">
            <span className="text-[10px] uppercase tracking-widest text-[#8E5A1B] font-bold">100% Satisfaction Guarantee</span>
            <h3 className="font-serif text-2xl font-bold text-stone-900 mt-1">Convinced by customer testimonials?</h3>
            <p className="text-xs text-stone-600 mt-1.5 font-sans">
              Connect and order Velvet Bloom safely with free tracking across administrative regions.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto shrink-0">
            <a
              href="tel:+923705629244"
              className="bg-white hover:bg-stone-50 text-stone-900 border border-stone-200 font-bold text-xs uppercase tracking-widest px-6 py-3 px-6 rounded-xl transition-all flex items-center justify-center gap-2"
            >
              <Phone size={13} className="text-amber-gold" />
              <span>Call +923705629244</span>
            </a>
            
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-stone-950 hover:bg-stone-850 text-white font-semibold uppercase tracking-widest text-xs px-6 py-3 rounded-xl transition-all text-center flex items-center justify-center gap-2"
            >
              <MessageSquare size={13} />
              <span>Order Now</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
