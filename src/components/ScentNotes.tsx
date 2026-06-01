import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { OLFAC_NOTES, OlfactoryNote } from "../types";
import { Sparkles, Flame, Shield, ArrowRight, Check } from "lucide-react";

export default function ScentNotes() {
  const [activeTab, setActiveTab] = useState<'top' | 'heart' | 'base'>('base');

  const getNoteIcon = (type: 'top' | 'heart' | 'base') => {
    switch (type) {
      case 'top': return <Sparkles className="text-amber-gold" size={18} />;
      case 'heart': return <Flame className="text-amber-gold" size={18} />;
      case 'base': return <Shield className="text-[#8E5A1B]" size={18} />;
    }
  };

  const getNoteColor = (type: 'top' | 'heart' | 'base') => {
    switch (type) {
      case 'top': return "bg-amber-100/60 border-amber-gold text-amber-dark";
      case 'heart': return "bg-orange-100/60 border-amber-dark text-amber-dark";
      case 'base': return "bg-stone-900 text-white border-stone-800";
    }
  };

  const activeNote = OLFAC_NOTES.find(n => n.type === activeTab) as OlfactoryNote;

  return (
    <section id="notes" className="py-24 bg-stone-50 border-y border-stone-100 font-sans">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[11px] uppercase tracking-[0.25em] text-amber-dark font-black">
            Olfactory Architecture
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-extrabold tracking-tight mt-3 text-stone-900 leading-tight">
            The Three Chapters of <br />
            <span className="italic font-medium text-amber-dark font-serif">Velvet Bloom</span>
          </h2>
          <div className="h-[2px] w-12 bg-amber-gold mx-auto mt-6" />
          <p className="mt-5 text-sm text-stone-600 leading-relaxed font-sans">
            Fragrance is silent poetry. Velvet Bloom is hand-crafted using imported oils from premium distilleries, layered carefully in stages to guarantee a dynamic, progressive evolution on skin.
          </p>
        </div>

        {/* Layout Grid of Tab selections and Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Note Selection Buttons column (Pyramid presentation) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="text-xs font-black uppercase tracking-widest text-[#8E5A1B] mb-2 px-1">
              Select Olfactory Phase
            </span>

            {OLFAC_NOTES.map((note) => {
              const isSelected = activeTab === note.type;
              return (
                <button
                  key={note.type}
                  id={`note-tab-${note.type}`}
                  onClick={() => setActiveTab(note.type)}
                  className={`group relative text-left p-6 rounded-2xl border transition-all duration-300 w-full flex items-center justify-between cursor-pointer ${
                    isSelected
                      ? "bg-white border-amber-gold/50 shadow-md"
                      : "bg-white/40 border-stone-200 hover:border-amber-gold/30 hover:bg-white"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    {/* Circle icon container */}
                    <div className={`p-3.5 rounded-xl shrink-0 transition-transform duration-300 ${
                      isSelected ? "bg-[#FAF3E8] scale-110" : "bg-stone-100 group-hover:scale-105"
                    }`}>
                      {getNoteIcon(note.type)}
                    </div>
                    
                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase tracking-wider text-stone-500 font-bold">
                        {note.type === 'top' ? 'Top Note — opening' : note.type === 'heart' ? 'Heart Note — middle' : 'Base Note — trail'}
                      </span>
                      <span className="text-lg font-serif font-bold text-stone-900 mt-0.5 group-hover:text-[#8E5A1B] transition-colors">
                        {note.name.split(" & ")[0]}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold text-amber-gold opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 font-sans">
                      Inspect
                      <ArrowRight size={12} />
                    </span>
                    <span className={`w-2.5 h-2.5 rounded-full ${
                      isSelected ? "bg-amber-gold animate-ping" : "bg-stone-300"
                    }`} />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Details Content card column */}
          <div className="lg:col-span-7 h-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.3 }}
                className="bg-white border border-stone-200/80 rounded-3xl p-8 lg:p-10 shadow-sm"
              >
                {/* Note type badge list */}
                <div className="flex flex-wrap items-center gap-3 justify-between">
                  <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest border font-sans ${getNoteColor(activeNote.type)}`}>
                    {activeNote.type === 'top' ? 'Chapter I: First Breath' : activeNote.type === 'heart' ? 'Chapter II: The Heart Accord' : 'Chapter III: Perpetual Trail'}
                  </span>
                  
                  {/* Intensity indicator */}
                  <div className="flex items-center gap-1.5 font-sans">
                    <span className="text-[11px] font-semibold text-stone-500 uppercase tracking-widest">Strength:</span>
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <span
                          key={idx}
                          className={`w-2 h-2 rounded-full ${
                            idx < activeNote.intensity ? "bg-amber-gold" : "bg-stone-200"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <h3 className="font-serif text-3xl font-extrabold text-stone-900 mt-6 leading-snug">
                  {activeNote.name}
                </h3>

                <p className="mt-5 text-sm text-stone-600 leading-relaxed font-sans text-justify">
                  {activeNote.description}
                </p>

                {/* Ingredients listing */}
                <div className="mt-8 pt-8 border-t border-stone-100">
                  <span className="text-xs uppercase tracking-wider text-[#8E5A1B] font-bold block mb-4">
                    Key Raw Oils & Botanical Extracts
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {activeNote.ingredients.map((ing, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 p-3 bg-stone-50 hover:bg-stone-100/60 rounded-xl border border-stone-100 transition-colors"
                      >
                        <span className="p-1 rounded-md bg-amber-gold/15 text-amber-dark">
                          <Check size={12} className="stroke-[3]" />
                        </span>
                        <span className="text-xs font-semibold text-stone-700">{ing}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Scent timeline advice */}
                <div className="mt-8 bg-amber-gold/5 border border-amber-gold/10 p-4 rounded-2xl flex items-start gap-3">
                  <span className="text-xs font-bold text-amber-dark font-sans leading-none mt-0.5">Aesthetic Tip:</span>
                  <p className="text-[12px] text-stone-600 font-sans leading-relaxed">
                    {activeTab === 'top' 
                      ? "Top notes fade within 20 minutes but set a bold, refreshing signature first impression." 
                      : activeTab === 'heart'
                      ? "The heart notes carry the fragrance throughout the afternoon, blending sweetness with smoky spices."
                      : "Base notes remain bound to fabric fibers for days, providing the signature, rich leather trail that everyone will compliment."
                    }
                  </p>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
