import { motion } from "motion/react";
import { WHY_CHOOSE_US } from "../utils/data";
import { PenTool, Gem, CalendarClock, ReceiptText, Layers, Briefcase } from "lucide-react";

export default function WhyChooseUs() {
  
  // Dynamic Icon Resolver from Lucide
  const resolveIcon = (name: string) => {
    switch (name) {
      case "PenTool":
        return <PenTool className="w-6 h-6 text-luxury-gold" />;
      case "Gem":
        return <Gem className="w-6 h-6 text-luxury-gold" />;
      case "CalendarClock":
        return <CalendarClock className="w-6 h-6 text-luxury-gold" />;
      case "ReceiptText":
        return <ReceiptText className="w-6 h-6 text-luxury-gold" />;
      case "View3d":
        return <Layers className="w-6 h-6 text-luxury-gold" />;
      case "Briefcase":
        return <Briefcase className="w-6 h-6 text-luxury-gold" />;
      default:
        return <PenTool className="w-6 h-6 text-luxury-gold" />;
    }
  };

  return (
    <section id="merit" className="py-24 md:py-32 bg-luxury-charcoal relative overflow-hidden">
      {/* Background soft lighting effects */}
      <div className="absolute top-[30%] left-[25%] w-96 h-96 rounded-full bg-luxury-gold/3 blur-[120px] pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-luxury-gold/15 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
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
              The Sovereign Merit
            </span>
            <span className="h-[1px] w-6 bg-luxury-gold" />
          </motion.div>
          
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-luxury-white tracking-tight">
            An Uncompromising Creed <br />
            <span className="text-luxury-gold font-light italic">of Execution Integrity</span>
          </h2>
          
          <p className="font-sans text-xs sm:text-sm text-[#F5F2ED]/60 mt-4 leading-relaxed">
            We operate a vertical studio structure to bypass middlemen delays, ensuring raw materials align with structural warranty claims exactly.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE_US.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.05 }}
              className="group relative bg-[#0B0B0B] border border-white/5 p-8 rounded-sm hover:border-luxury-gold/30 transition-all duration-500 hover:shadow-[0_15px_40px_-15px_rgba(200,169,107,0.12)] flex flex-col justify-between min-h-[220px]"
            >
              {/* Corner decorative architectural coordinates */}
              <div className="absolute top-3 right-3 font-mono text-[9px] text-[#F5F2ED]/10 tracking-widest group-hover:text-luxury-gold/20 transition-colors duration-300">
                ARK // SEC.{idx + 1}
              </div>

              {/* Animated Floating Glow Ring behind Icon */}
              <div className="mb-6 relative">
                <div className="w-14 h-14 rounded-full border border-luxury-gold/15 flex items-center justify-center bg-luxury-charcoal hover:border-luxury-gold transition-colors duration-300 group-hover:bg-luxury-gold/5 relative z-10">
                  {resolveIcon(item.iconName)}
                </div>
                {/* Floating blur halo */}
                <div className="absolute inset-0 w-14 h-14 rounded-full bg-luxury-gold/5 blur-md scale-0 group-hover:scale-125 transition-transform duration-500 pointer-events-none" />
              </div>

              {/* Textual Narrative */}
              <div>
                <h3 className="font-serif text-lg font-bold text-luxury-white mb-2 group-hover:text-luxury-gold transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="font-sans text-xs text-[#F5F2ED]/65 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Elegant Accent underlay bar */}
              <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-luxury-gold scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
