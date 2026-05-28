import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { TESTIMONIALS } from "../utils/data";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5500);
    return () => clearInterval(interval);
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const activeTestimonial = TESTIMONIALS[activeIndex];

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-luxury-black relative overflow-hidden">
      {/* Decorative architectural layout */}
      <div className="absolute top-[20%] right-[-10px] w-80 h-80 bg-luxury-gold/2 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-20px] w-96 h-96 bg-luxury-sand/3 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-2 mb-4"
          >
            <span className="h-[1px] w-6 bg-luxury-gold" />
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-luxury-gold font-medium">
              Elite Patronage
            </span>
            <span className="h-[1px] w-6 bg-luxury-gold" />
          </motion.div>
          
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-luxury-white tracking-tight">
            Endorsements of <span className="text-luxury-gold font-light italic">Bespoke Living</span>
          </h2>
        </div>

        {/* Testimonials Slider Area */}
        <div className="relative max-w-4xl mx-auto min-h-[380px] flex items-center justify-center">
          
          {/* Controls */}
          <div className="absolute -left-4 md:-left-16 lg:-left-20 top-1/2 -translate-y-1/2 z-20">
            <button
              onClick={handlePrev}
              className="w-12 h-12 flex items-center justify-center border border-white/10 hover:border-luxury-gold rounded-full bg-luxury-charcoal/80 text-luxury-white hover:text-luxury-gold transition-all duration-300 shadow-lg active:scale-90"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>

          <div className="absolute -right-4 md:-right-16 lg:-right-20 top-1/2 -translate-y-1/2 z-20">
            <button
              onClick={handleNext}
              className="w-12 h-12 flex items-center justify-center border border-white/10 hover:border-luxury-gold rounded-full bg-luxury-charcoal/80 text-luxury-white hover:text-luxury-gold transition-all duration-300 shadow-lg active:scale-90"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Testimonial Active Slider Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTestimonial.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="w-full glass-premium p-8 md:p-12 rounded-sm relative"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-[#C8A96B]/10 pointer-events-none" />

              <div className="flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left">
                
                {/* Image and Star container */}
                <div className="flex flex-col items-center shrink-0">
                  <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-luxury-gold mb-4 shadow-xl">
                    <img
                      src={activeTestimonial.image}
                      alt={activeTestimonial.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1">
                    {[...Array(activeTestimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-luxury-gold text-luxury-gold" />
                    ))}
                  </div>
                </div>

                {/* Narrative content block */}
                <div className="flex-1 space-y-4">
                  <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-luxury-gold bg-luxury-gold/10 px-3 py-1 rounded-sm w-fit hidden md:block border border-luxury-gold/10">
                    Verified Patron Selection: {activeTestimonial.project}
                  </span>
                  
                  <p className="font-serif text-base sm:text-lg md:text-xl text-[#F5F2ED]/90 leading-relaxed italic">
                    "{activeTestimonial.comment}"
                  </p>

                  <div className="pt-3 border-t border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-2">
                    <div>
                      <h4 className="font-display text-sm md:text-base font-bold text-luxury-white">
                        {activeTestimonial.name}
                      </h4>
                      <p className="font-sans text-[11px] text-luxury-sand/80">
                        {activeTestimonial.role}
                      </p>
                    </div>

                    <span className="font-mono text-[9px] text-[#F5F2ED]/30 tracking-widest uppercase">
                      ARK / ID: {activeTestimonial.id}
                    </span>
                  </div>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>

        </div>

        {/* Slider Dots */}
        <div className="flex items-center justify-center gap-2.5 mt-8 z-10 relative">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`h-1.5 transition-all duration-300 rounded-full ${
                activeIndex === i ? "w-8 bg-luxury-gold" : "w-2 bg-white/20 hover:bg-white/45"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
