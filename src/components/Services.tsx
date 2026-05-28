import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SERVICES } from "../utils/data";
import { ServiceItem } from "../types";
import { Plus, X, Shield, Clock, HardHat, Compass } from "lucide-react";

export default function Services() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  return (
    <section id="services" className="py-24 md:py-32 bg-luxury-charcoal relative overflow-hidden">
      {/* Visual background atmospheric enhancements */}
      <div className="absolute top-0 right-0 w-[40%] h-[35%] bg-gradient-to-b from-luxury-black/60 to-transparent pointer-events-none" />
      <div className="absolute bottom-12 left-10 w-96 h-96 bg-luxury-gold/2 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-2 mb-4"
          >
            <span className="h-[1px] w-6 bg-luxury-gold" />
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-luxury-gold font-medium">
              Bespoke Capacities
            </span>
            <span className="h-[1px] w-6 bg-luxury-gold" />
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-luxury-white tracking-tight"
          >
            Our Curated Services For <span className="text-luxury-gold font-light italic">Artful Living</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-xs sm:text-sm text-[#F5F2ED]/60 mt-4 leading-relaxed"
          >
            At ARK, we eliminate standard template designs. Every square foot is customized using high-grade components, German engineering, and customized upholstery.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.05 }}
              whileHover={{ y: -8 }}
              className="group relative h-[420px] rounded-sm bg-luxury-black border border-luxury-gold/5 overflow-hidden shadow-xl transition-all duration-500 hover:border-luxury-gold/40 hover:shadow-[0_10px_35px_-10px_rgba(200,169,107,0.15)] flex flex-col justify-end p-6 cursor-pointer"
              onClick={() => setSelectedService(service)}
            >
              {/* Card Image with zoom filter */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110 filter brightness-[0.5] group-hover:brightness-[0.4]"
                  referrerPolicy="no-referrer"
                />
                {/* Gold hue backdrop hover glow */}
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/60 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
                <div className="absolute inset-0 bg-luxury-gold/5 mix-blend-color opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Card Content */}
              <div className="relative z-10 w-full transform transition-transform duration-500">
                {/* Floating Gold Plus Icon */}
                <div className="absolute top-[-50px] right-0 w-8 h-8 rounded-full border border-luxury-white/20 flex items-center justify-center text-luxury-white bg-luxury-black/30 backdrop-blur-sm group-hover:border-luxury-gold group-hover:bg-luxury-gold group-hover:text-luxury-black transition-all duration-300">
                  <Plus className="w-4 h-4 transition-transform duration-300 group-hover:rotate-90" />
                </div>
                
                <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-luxury-gold mb-2 block font-semibold">
                  0{idx + 1} / SERVICE
                </span>
                
                <h3 className="font-serif text-lg md:text-xl font-bold text-luxury-white mb-2 group-hover:text-luxury-gold transition-colors duration-300">
                  {service.title}
                </h3>
                
                <p className="font-sans text-xs text-[#F5F2ED]/70 leading-relaxed mb-4 line-clamp-2">
                  {service.description}
                </p>

                {/* Sneak peek of features */}
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
                  {service.features.slice(0, 2).map((item) => (
                    <span key={item} className="font-mono text-[8.5px] uppercase tracking-wider text-luxury-white/50 bg-[#1A1A1A] py-0.5 px-2 rounded-sm border border-white/5">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal Drawer for Service Deep Dive */}
        <AnimatePresence>
          {selectedService && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-luxury-black/85 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="relative w-full max-w-3xl rounded-sm bg-luxury-charcoal border border-luxury-gold/30 overflow-hidden shadow-2xl flex flex-col md:flex-row h-[90vh] md:h-auto max-h-[640px]"
              >
                {/* Modal Visual Aspect */}
                <div className="relative w-full md:w-5/12 h-44 md:h-auto min-h-[180px]">
                  <img
                    src={selectedService.image}
                    alt={selectedService.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-luxury-charcoal via-transparent to-transparent md:via-luxury-charcoal/20" />
                  <div className="absolute bottom-4 left-4 md:bottom-auto md:top-4 bg-luxury-black/70 backdrop-blur-md border border-luxury-gold/30 px-3 py-1 rounded-sm flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 text-luxury-gold animate-spin-slow" />
                    <span className="font-mono text-[9px] uppercase tracking-wider text-luxury-gold">Bespoke Curation</span>
                  </div>
                </div>

                {/* Modal Core Content */}
                <div className="w-full md:w-7/12 p-6 md:p-8 flex flex-col justify-between overflow-y-auto">
                  <div>
                    {/* Close Trigger */}
                    <button
                      onClick={() => setSelectedService(null)}
                      className="absolute top-4 right-4 w-9 h-9 rounded-full bg-luxury-black/50 border border-white/10 hover:border-luxury-gold text-luxury-white flex items-center justify-center transition-all duration-300 hover:scale-105"
                      aria-label="Close modal"
                    >
                      <X className="w-4 h-4" />
                    </button>

                    <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-luxury-gold block mb-1">
                      ARK Premium Signature
                    </span>
                    <h3 className="font-serif text-2xl md:text-3xl font-bold text-luxury-white mb-4">
                      {selectedService.title}
                    </h3>
                    <p className="font-sans text-xs md:text-sm text-[#F5F2ED]/75 leading-relaxed mb-6">
                      {selectedService.description}
                    </p>

                    <h4 className="font-display text-xs font-semibold uppercase tracking-widest text-[#F5F2ED]/90 mb-3 border-b border-white/5 pb-2">
                      Materials & Procurement Specs
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6">
                      {selectedService.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-luxury-gold mt-1.5 shrink-0" />
                          <span className="font-sans text-xs text-[#F5F2ED]/70">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Core Assurances */}
                  <div className="bg-luxury-black/40 border border-white/5 p-4 rounded-sm flex flex-col gap-3">
                    <div className="flex gap-4 items-center">
                      <div className="flex items-center gap-1.5">
                        <Shield className="w-4 h-4 text-luxury-gold" />
                        <span className="font-mono text-[9px] text-white/50 uppercase tracking-widest">
                          10 Years Warranty
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-luxury-gold" />
                        <span className="font-mono text-[9px] text-white/50 uppercase tracking-widest">
                          45-Day Handover
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <HardHat className="w-4 h-4 text-luxury-gold" />
                        <span className="font-mono text-[9px] text-white/50 uppercase tracking-widest">
                          Full Supervision
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setSelectedService(null);
                        const element = document.getElementById("contact");
                        if (element) {
                          element.scrollIntoView({ behavior: "smooth" });
                        }
                      }}
                      className="w-full py-2.5 bg-luxury-gold hover:bg-luxury-gold/90 text-luxury-black text-center font-display font-semibold text-[10px] uppercase tracking-widest rounded-sm transition-all duration-300"
                    >
                      Inquire for this Service
                    </button>
                  </div>

                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
