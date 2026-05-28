import { motion } from "motion/react";
import { STATS } from "../utils/data";
import { Compass, Sparkles, Trophy, CheckCircle } from "lucide-react";

export default function About() {
  const collageImages = [
    {
      src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=600",
      alt: "Travertine Wall Living",
      classes: "w-3/4 aspect-[4/3] rounded-sm shadow-2xl object-cover border border-white/5"
    },
    {
      src: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=600",
      alt: "Minimalist Wood Lounge",
      classes: "absolute -bottom-10 -right-4 w-1/2 aspect-square rounded-sm shadow-2xl border-2 border-luxury-black object-cover"
    }
  ];

  return (
    <section id="story" className="relative py-24 md:py-32 bg-luxury-black overflow-hidden">
      {/* Background vector elements */}
      <div className="absolute top-[10%] left-0 w-80 h-80 rounded-full bg-luxury-gold/2 blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-12 right-0 w-96 h-96 rounded-full bg-luxury-sand/3 blur-[120px] pointer-events-none" />
      
      {/* Structural subtle grid lines */}
      <div className="absolute inset-0 grid grid-cols-4 pointer-events-none opacity-5">
        <div className="border-r border-luxury-sand/30 h-full" />
        <div className="border-r border-luxury-sand/30 h-full" />
        <div className="border-r border-luxury-sand/30 h-full" />
        <div className="border-r border-luxury-sand/30 h-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Narrative Content */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-2 mb-4"
            >
              <span className="h-[1px] w-8 bg-luxury-gold" />
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-luxury-gold font-medium">
                The Heritage of Pure Spaces
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-luxury-white leading-tight mb-8"
            >
              Crafting Legacy Habitats With Absolute <span className="text-luxury-gold italic font-light font-serif">Structural Elegance</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-sans text-[#F5F2ED]/75 space-y-6 leading-relaxed text-sm md:text-base mr-0 lg:mr-8"
            >
              <p>
                Founded on the principles of luxury minimalism and architectural perfection,{" "}
                <strong className="text-luxury-white font-medium">ARK Decor Studio</strong> has spent
                over a decade redefining noble interior spaces. Our design language does not merely
                decorate; it sculpts custom architectural volumes, layouts, and acoustic environments
                tailored uniquely around modern living.
              </p>
              <p>
                From massive coastal penthouses to seamless modular kitchen configurations, we manage the
                entire life-cycle of delivery. We operate a highly sophisticated, direct-to-site supply
                chain and in-house execution artisans. No sub-contracting risks, no material tier compromises,
                just pure, bespoke luxury.
              </p>
            </motion.div>

            {/* Core Values Bullets */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 mb-12"
            >
              <div className="flex items-start gap-3">
                <CheckCircle className="w-4 h-4 text-luxury-gold mt-1 shrink-0" />
                <div>
                  <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-luxury-white">
                    German Machinery Standards
                  </h4>
                  <p className="font-sans text-[11px] text-[#F5F2ED]/60 mt-0.5">
                    Micro-calibrated joineries and edge-banding.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-4 h-4 text-luxury-gold mt-1 shrink-0" />
                <div>
                  <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-luxury-white">
                    Lifetime Anti-Corrosive Woods
                  </h4>
                  <p className="font-sans text-[11px] text-[#F5F2ED]/60 mt-0.5">
                    ISO-certified waterproof plywood cores.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Premium Stat Cards Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-luxury-white/10">
              {STATS.map((stat, i) => (
                <motion.div
                  key={stat.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="flex flex-col text-left"
                >
                  <div className="flex items-baseline gap-0.5">
                    <span className="font-serif text-3xl md:text-4xl font-bold text-luxury-gold">
                      {stat.value}
                    </span>
                    {stat.suffix && (
                      <span className="font-serif text-lg md:text-xl font-bold text-luxury-gold">
                        {stat.suffix}
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#F5F2ED]/50 mt-2 leading-relaxed">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Visual Collage Layout */}
          <div className="lg:col-span-5 relative flex items-center justify-center pt-10 pb-16 lg:py-0">
            {/* Collage Container Frame */}
            <div className="relative w-full max-w-[420px] lg:max-w-none">
              
              {/* Main Decorative Background Border Path */}
              <div className="absolute top-[-30px] left-[-30px] right-20 bottom-10 border border-luxury-gold/15 -z-10 pointer-events-none" />
              
              {/* Large behind image */}
              <motion.div
                initial={{ opacity: 0, x: -30, y: 20 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className={collageImages[0].classes}
              >
                <img
                  src={collageImages[0].src}
                  alt={collageImages[0].alt}
                  className="w-full h-full object-cover rounded-sm filter brightness-90"
                  referrerPolicy="no-referrer"
                />
              </motion.div>

              {/* Foreground overlapping image with gold accent frame */}
              <motion.div
                initial={{ opacity: 0, x: 40, y: 40 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                className={collageImages[1].classes}
              >
                <div className="absolute -inset-1 border border-luxury-gold/30 -z-15 rounded-sm pointer-events-none" />
                <img
                  src={collageImages[1].src}
                  alt={collageImages[1].alt}
                  className="w-full h-full object-cover rounded-sm"
                  referrerPolicy="no-referrer"
                />
              </motion.div>

              {/* Floating Award Label */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="absolute top-1/2 -left-10 bg-luxury-charcoal/95 border border-luxury-gold/30 p-4 rounded-sm shadow-xl flex items-center gap-3 backdrop-blur-md hidden sm:flex"
              >
                <div className="w-10 h-10 rounded-sm bg-luxury-gold/15 flex items-center justify-center text-luxury-gold">
                  <Trophy className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-display text-[10px] uppercase tracking-widest text-[#F5F2ED]/45">
                    National Excellence
                  </h5>
                  <p className="font-serif text-xs font-semibold text-luxury-white">
                    Top 10 Boutique Studios
                  </p>
                </div>
              </motion.div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
