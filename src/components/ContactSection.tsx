import React, { useState } from "react";
import { Phone, MessageSquare, MapPin, Mail, Clock, Send, CheckCircle, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    city: "",
    size: "50ml",
    notes: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const phoneRaw = "+923705629244";
  const phoneFormatted = "+92 370 5629244";
  const whatsappUrl = `https://wa.me/923705629244?text=Hi%20ENAAR,%20I'd%20like%20to%20place%20an%20order%20for%20the%20Velvet%20Bloom%20perfume.%250A%250AName:%20${encodeURIComponent(formData.name || "Customer")}%250APhone:%20${encodeURIComponent(formData.phone || "Not%20specified")}%250ACity:%20${encodeURIComponent(formData.city || "Not%20specified")}%250ABottle%20Size:%20${encodeURIComponent(formData.size)}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert("Please enter at least your Name and Phone number.");
      return;
    }
    // Set success flag shows elegant visual toast
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({ name: "", phone: "", city: "", size: "50ml", notes: "" });
    setSubmitted(false);
  };

  return (
    <section id="contact" className="py-24 bg-white border-t border-stone-200/60 font-sans relative overflow-hidden">
      
      {/* Background ambient gold rings */}
      <div className="absolute right-[5%] bottom-0 w-96 h-96 bg-amber-gold/5 blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="absolute left-[5%] top-1/4 w-72 h-72 bg-amber-dark/5 blur-[100px] rounded-full pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Massive highlighted Contact Badge and specifications */}
          <div className="lg:col-span-5 flex flex-col">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#8E5A1B] font-black">
              Direct Ordering
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl font-extrabold tracking-tight mt-3 text-stone-900 leading-tight">
              Let's Wrap Your <br />
              <span className="italic font-normal text-amber-dark font-serif">Scent Container</span>
            </h2>
            <p className="mt-5 text-sm text-stone-600 leading-relaxed font-sans text-justify">
              Each Velvet Bloom bottle is double-certified, nestled in rich premium packaging with shockproof elements, and shipped priority directly from our storage cellars to your doorstep.
            </p>

            {/* Crucial Contact Widget card - Highly visible requested phone number */}
            <div id="contact-details-box" className="mt-10 bg-gradient-to-br from-stone-900 to-stone-950 p-8 rounded-3xl text-white shadow-xl relative border border-stone-850">
              <span className="absolute top-4 right-4 text-emerald-500 text-[10px] uppercase font-mono tracking-widest bg-emerald-500/10 border border-emerald-500/20 py-1 px-2.5 rounded-full flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
                Active Helpline
              </span>

              <span className="text-[10px] uppercase tracking-widest text-[#C29A4D] font-extrabold block mb-2">
                REACH US DIRECTLY FOR ORDERING:
              </span>
              
              <a
                id="contact-large-phone"
                href={`tel:${phoneRaw}`}
                className="text-2xl sm:text-3xl font-extrabold tracking-tight font-mono text-white hover:text-[#C29A4D] transition-colors block mt-2 hover:underline"
              >
                {phoneFormatted}
              </a>

              <div className="mt-8 space-y-4 font-sans text-stone-300 text-xs">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-stone-800 rounded-xl text-amber-gold">
                    <Clock size={14} />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-white">Helpline Hours</span>
                    <span>24 Hours Support / 7 Days a week</span>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-stone-800 rounded-xl text-amber-gold">
                    <Mail size={14} />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-white">Email Address</span>
                    <span>info@enaarperfumes.com</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2 bg-stone-800 rounded-xl text-amber-gold">
                    <MapPin size={14} />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-white">Headquarters</span>
                    <span>ENAAR Prestige Fragrances Co. Karachi - Pakistan</span>
                  </div>
                </div>
              </div>

              {/* Direct Instant launch trigger buttons */}
              <div className="mt-8 grid grid-cols-2 gap-3.5 pt-4 border-t border-stone-850">
                <a
                  href={`tel:${phoneRaw}`}
                  className="bg-white hover:bg-[#FAF6F0] text-stone-900 text-xs font-bold py-3 rounded-xl text-center transition-colors font-sans flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <Phone size={13} className="text-amber-gold" />
                  <span>Call Us Now</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold py-3 rounded-xl text-center transition-colors font-sans flex items-center justify-center gap-1.5"
                >
                  <MessageSquare size={13} />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            {/* Quick trust metrics */}
            <div className="mt-8 grid grid-cols-3 gap-4 text-center font-sans">
              <div className="p-4 bg-stone-50 border border-stone-100 rounded-2xl">
                <span className="text-xl font-extrabold text-stone-900 block font-serif">FREE</span>
                <span className="text-[10px] text-stone-500 font-semibold uppercase mt-0.5 block">Delivery</span>
              </div>
              <div className="p-4 bg-stone-50 border border-stone-100 rounded-2xl">
                <span className="text-xl font-extrabold text-stone-900 block font-serif">14 DAY</span>
                <span className="text-[10px] text-stone-500 font-semibold uppercase mt-0.5 block">Exchange</span>
              </div>
              <div className="p-4 bg-stone-50 border border-stone-100 rounded-2xl">
                <span className="text-xl font-extrabold text-[#8E5A1B] block font-serif">COD</span>
                <span className="text-[10px] text-stone-500 font-semibold uppercase mt-0.5 block">Cash On Pay</span>
              </div>
            </div>

          </div>

          {/* Right Column: Secure Reservation Form Module */}
          <div className="lg:col-span-7 w-full">
            <div className="bg-stone-50 border border-stone-200/80 rounded-3xl p-8 shadow-sm">
              
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="font-serif text-2xl font-bold text-stone-950">
                        Bottle Reservation Registry
                      </h3>
                      <p className="text-xs text-stone-500 mt-1 font-sans">
                        Fill in your coordinates and our concierge representative will reach back via phone callback or WhatsApp to dispatch.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                      {/* Name input */}
                      <div className="flex flex-col gap-1.5 text-left font-sans">
                        <label htmlFor="contact-name" className="text-xs font-bold text-stone-700 uppercase tracking-wide">
                          Full Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Abdullah Khan"
                          className="w-full bg-white border border-stone-200 rounded-xl px-4 py-3 placeholder-stone-400 text-stone-900 text-sm focus:outline-none focus:border-amber-gold focus:ring-2 focus:ring-amber-gold/10 transition-all font-semibold"
                        />
                      </div>

                      {/* Phone input */}
                      <div className="flex flex-col gap-1.5 text-left font-sans">
                        <label htmlFor="contact-phone" className="text-xs font-bold text-stone-700 uppercase tracking-wide">
                          WhatsApp / Call Phone *
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="e.g. +92 3XX XXXXXXX"
                          className="w-full bg-white border border-stone-200 rounded-xl px-4 py-3 placeholder-stone-400 text-stone-900 text-sm focus:outline-none focus:border-amber-gold focus:ring-2 focus:ring-amber-gold/10 transition-all font-semibold"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* City input */}
                      <div className="flex flex-col gap-1.5 text-left font-sans">
                        <label htmlFor="contact-city" className="text-xs font-bold text-stone-700 uppercase tracking-wide">
                          City *
                        </label>
                        <input
                          id="contact-city"
                          type="text"
                          required
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          placeholder="e.g. Islamabad, Lahore, Karachi"
                          className="w-full bg-white border border-stone-200 rounded-xl px-4 py-3 placeholder-stone-400 text-stone-900 text-sm focus:outline-none focus:border-amber-gold focus:ring-2 focus:ring-amber-gold/10 transition-all font-semibold"
                        />
                      </div>

                      {/* Size selector */}
                      <div className="flex flex-col gap-1.5 text-left font-sans">
                        <label htmlFor="contact-size" className="text-xs font-bold text-stone-700 uppercase tracking-wide">
                          Bottle Selection Size
                        </label>
                        <select
                          id="contact-size"
                          value={formData.size}
                          onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                          className="w-full bg-white border border-stone-200 rounded-xl px-4 py-3 text-stone-900 text-sm focus:outline-none focus:border-amber-gold focus:ring-2 focus:ring-amber-gold/10 transition-all font-semibold bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%232c3e50%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:12px_12px] bg-[right_16px_center] bg-no-repeat appearance-none"
                        >
                          <option value="50ml">50ml Standard Edition — Rs. 4,999</option>
                          <option value="100ml">100ml Collector Premium — Rs. 8,499</option>
                          <option value="Sample set">Discovery Sample Kit — Rs. 1,499</option>
                        </select>
                      </div>
                    </div>

                    {/* Additional Notes */}
                    <div className="flex flex-col gap-1.5 text-left font-sans">
                      <label htmlFor="contact-notes" className="text-xs font-bold text-stone-700 uppercase tracking-wide">
                        Special Gifting Instructions / Delivery Address Notes (Optional)
                      </label>
                      <textarea
                        id="contact-notes"
                        rows={3}
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        placeholder="E.g. Wrap with custom leather ribbon and card notes saying Happy Birthday Abdullah."
                        className="w-full bg-white border border-stone-200 rounded-xl px-4 py-3 placeholder-stone-400 text-stone-900 text-sm focus:outline-none focus:border-amber-gold focus:ring-2 focus:ring-amber-gold/10 transition-all font-semibold resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      id="contact-form-submit"
                      type="submit"
                      className="w-full bg-stone-950 hover:bg-[#8E5A1B] text-white font-semibold uppercase tracking-widest text-xs py-4 rounded-xl shadow-md transition-all duration-300 flex items-center justify-center gap-2 border border-stone-850 cursor-pointer"
                    >
                      <Send size={13} />
                      <span>Reserve Scent Now</span>
                    </button>

                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="text-center py-12 flex flex-col items-center justify-center"
                  >
                    <div className="p-4 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100 mb-6 relative">
                      <CheckCircle size={32} className="stroke-[2.5]" />
                      <Sparkles size={16} className="absolute -top-1 -right-1 text-amber-gold animate-bounce" />
                    </div>

                    <h3 className="font-serif text-3xl font-extrabold text-stone-950">
                      Reservation Successful
                    </h3>
                    <p className="text-sm text-stone-600 mt-3 max-w-md mx-auto leading-relaxed font-sans">
                      Dear <span className="font-bold text-stone-900">{formData.name}</span>, your reservation for the <span className="font-bold text-amber-dark">{formData.size} Velvet Bloom Edition</span> has been locked with priority status!
                    </p>

                    {/* Immediate Action to verify WhatsApp */}
                    <div className="mt-8 p-5 bg-white border border-stone-200 rounded-2xl max-w-sm mx-auto shadow-sm">
                      <span className="text-[10px] text-amber-dark font-bold uppercase tracking-wider block mb-2 font-sans">
                        Speed up dispatch via WhatsApp:
                      </span>
                      <p className="text-[11px] text-stone-500 font-sans leading-relaxed mb-4">
                        Transmit your form details automatically to our WhatsApp coordinator to skip verification queues!
                      </p>
                      
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-widest py-3 px-5 rounded-xl block transition-all font-sans"
                      >
                        Send Auto Details To Coordinator
                      </a>
                    </div>

                    <button
                      onClick={handleReset}
                      className="mt-6 text-xs font-bold uppercase tracking-wider text-stone-400 hover:text-amber-dark transition-colors font-sans"
                    >
                      Fill new reservation request
                    </button>

                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
