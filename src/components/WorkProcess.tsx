import { motion } from "motion/react";
import { PROCESS_TIMELINE } from "../utils/data";
import { Compass, HelpCircle, ArrowRight, ShieldCheck } from "lucide-react";

export default function WorkProcess() {
  return (
    <section id="process" className="py-24 md:py-32 bg-luxury-black relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-[10%] w-96 h-96 bg-luxury-gold/2 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-[50%] h-[35%] bg-gradient-to-l from-luxury-charcoal/20 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 md:mb-28">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-2 mb-4"
          >
            <span className="h-[1px] w-6 bg-luxury-gold" />
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-luxury-gold font-medium">
              The Sovereign Blueprint
            </span>
            <span className="h-[1px] w-6 bg-luxury-gold" />
          </motion.div>
          
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-luxury-white tracking-tight">
            Our Sequential Path To <br />
            <span className="text-luxury-gold font-light italic">Architectural Perfection</span>
          </h2>
          
          <p className="font-sans text-xs sm:text-sm text-[#F5F2ED]/60 mt-4 leading-relaxed">
            Five transparent milestones. We manage design approvals, material deliveries, structural civil codes, and cleanup layouts flawlessly.
          </p>
        </div>

        {/* Elegant Desktop Connector Line */}
        <div className="relative">
          {/* Vertical line for mobile, horizontal visual guide for desktop */}
          <div className="absolute left-[31px] md:left-1/2 md:translate-x-[-1px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-luxury-gold/50 via-luxury-gold/10 to-luxury-gold/40 z-0 pointer-events-none" />

          {/* Timeline Cards */}
          <div className="space-y-16 md:space-y-24 relative z-10">
            {PROCESS_TIMELINE.map((step, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div key={step.id} className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 md:gap-16">
                  
                  {/* Left Side (Even items get content, Odd get placeholder for desktop) */}
                  <div className={`w-full md:w-[45%] order-2 ${isEven ? "md:order-1 md:text-right" : "md:order-3"}`}>
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -25 : 25 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6 }}
                      className="bg-luxury-charcoal/80 border border-white/5 p-6 md:p-8 rounded-sm hover:border-luxury-gold/15 transition-all duration-300 shadow-xl relative"
                    >
                      {/* Accent corner tag */}
                      <span className="font-mono text-[9px] uppercase tracking-widest text-[#D8C3A5]/50 mb-2 block font-semibold">
                        TIMELINE EXPECTANCY: {step.duration}
                      </span>
                      
                      <h3 className="font-serif text-xl font-bold text-luxury-white mb-2 leading-snug group-hover:text-luxury-gold">
                        {step.title}
                      </h3>
                      
                      <p className="font-sans text-xs sm:text-sm text-[#F5F2ED]/70 leading-relaxed">
                        {step.description}
                      </p>
                    </motion.div>
                  </div>

                  {/* Bullet Node Indicator (Center) */}
                  <div className="flex md:items-center justify-center order-1 md:order-2 z-10 mx-4 md:mx-auto select-none shrink-0">
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4 }}
                      className="w-[36px] h-[36px] rounded-full border-2 border-luxury-gold bg-[#0B0B0B] text-luxury-gold font-serif text-sm font-bold flex items-center justify-center shadow-lg shadow-luxury-gold/15 hover:bg-luxury-gold hover:text-luxury-black transition-all duration-300"
                    >
                      {step.step}
                    </motion.div>
                  </div>

                  {/* Right Side (Odd items get content, Even get placeholder) */}
                  <div className={`w-full md:w-[45%] order-3 ${isEven ? "md:order-3" : "md:order-1 md:text-right"}`} />

                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
