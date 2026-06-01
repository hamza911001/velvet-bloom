import { useState } from "react";
import { Plus, Minus, HelpCircle } from "lucide-react";
import { APP_FAQ } from "../types";
import { motion, AnimatePresence } from "motion/react";

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>("q1");

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 bg-stone-50 border-t border-stone-200/50 font-sans">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#8E5A1B] font-black">
            Questions & Answers
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-extrabold tracking-tight mt-3 text-stone-900 leading-tight">
            Curated <span className="italic font-normal text-amber-dark font-serif">Customer Inquiries</span>
          </h2>
          <div className="h-[2px] w-12 bg-amber-gold mx-auto mt-6" />
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {APP_FAQ.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white border border-stone-200 rounded-2xl overflow-hidden transition-shadow duration-200 hover:shadow-sm"
              >
                <button
                  id={`faq-btn-${faq.id}`}
                  onClick={() => toggle(faq.id)}
                  className="w-full text-left p-6 flex items-center justify-between gap-4 font-semibold text-stone-850 cursor-pointer focus:outline-none"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle size={16} className="text-amber-gold shrink-0" />
                    <span className="text-sm md:text-base text-stone-900 pr-4">{faq.question}</span>
                  </div>
                  
                  <div className={`p-1.5 rounded-full ${
                    isOpen ? "bg-amber-gold/15 text-amber-dark" : "bg-stone-50 text-stone-400"
                  } shrink-0 transition-colors`}>
                    {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-1 border-t border-stone-50 text-xs md:text-sm text-stone-600 leading-relaxed text-left text-justify">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
