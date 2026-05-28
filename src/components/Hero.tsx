import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Compass, Mouse, ArrowUpRight } from "lucide-react";
import Logo from "./Logo";

const HERO_SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1600",
    tagline: "Architectural Grandeur",
    title: "Transforming Spaces Into Luxury Experiences",
    description: "Premium Interior Design & Execution Services Crafted For Modern Living."
  },
  {
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1600",
    tagline: "Uncompromised Geometry",
    title: "Where Modern Geometry Meets Comfort",
    description: "Masterpieces of stone, wood paneling, and curated natural light engineered to reflect your soul."
  },
  {
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=1600",
    tagline: "German-Precision Craft",
    title: "Meticulous Turnkey German Execution",
    description: "Zero stress. Zero delays. Handpicked marbles, elite modular joineries, and continuous site reporting."
  }
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleScrollTo = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      const topOffset = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: topOffset,
        behavior: "smooth"
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen w-full bg-[#030303] overflow-hidden flex flex-col justify-between pt-28 pb-12 lg:pb-16 px-6 md:px-12">
      {/* Background Slides */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.82, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 1.8, ease: "easeOut" }}
            className="absolute inset-0 w-full h-full"
          >
            <div
              className="absolute inset-0 bg-cover bg-center filter blur-[1.5px] scale-[1.02] brightness-[0.52] contrast-[1.1]"
              style={{ backgroundImage: `url(${HERO_SLIDES[currentSlide].image})` }}
            />
            {/* Fine Architectural Draft Grid Texture for Elite Spatial Depth */}
            <div 
              className="absolute inset-0 opacity-[0.04] pointer-events-none mix-blend-color-dodge"
              style={{
                backgroundImage: `radial-gradient(circle, #C8A96B 1px, transparent 1px)`,
                backgroundSize: '32px 32px',
              }}
            />
            {/* Premium Dark Gradient Overlays & Cinematic Vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-[#030303]/45 to-[#030303]/55" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#030303]/75 via-transparent to-[#030303]/75" />
            <div 
              className="absolute inset-0"
              style={{
                background: "radial-gradient(circle at center, transparent 30%, rgba(3, 3, 3, 0.9) 100%)",
                pointerEvents: "none"
              }} 
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Floating ambient luxury gold flares, diagonal sunlit haze & warm architectural spotlights */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Dynamic spotlights */}
        <div className="absolute -top-24 left-1/4 w-[600px] h-[600px] rounded-full bg-luxury-gold/12 blur-[140px] animate-pulse-slow" />
        <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-luxury-sand/8 blur-[120px]" />
        <div className="absolute bottom-1/4 left-12 w-[380px] h-[380px] rounded-full bg-luxury-gold/6 blur-[100px]" />

        {/* Diagonal Soft Light Rays representing direct spatial sunshine */}
        <div className="absolute -top-[30%] -left-[10%] w-[130%] h-[130%] -rotate-12 bg-gradient-to-b from-luxury-gold/[0.025] via-transparent to-transparent pointer-events-none mix-blend-screen" />

        {/* Premium Floating Particles for immersive depth */}
        <div className="absolute top-[22%] left-[18%] w-1.5 h-1.5 rounded-full bg-luxury-gold/40 blur-[0.5px] animate-pulse-slow" style={{ animationDelay: '0s' }} />
        <div className="absolute top-[68%] left-[78%] w-2 h-2 rounded-full bg-luxury-sand/30 blur-[1px] animate-pulse-slow" style={{ animationDelay: '2s' }} />
        <div className="absolute top-[48%] right-[18%] w-1 h-1 rounded-full bg-luxury-gold/50 blur-[0.5px] animate-pulse-slow" style={{ animationDelay: '4s' }} />
        <div className="absolute bottom-[28%] left-[32%] w-1.5 h-1.5 rounded-full bg-luxury-sand/35 blur-[1px] animate-pulse" style={{ animationDelay: '1.5s' }} />
      </div>

      {/* Main Content Area: Centered, Beautiful Negative Space matches reference */}
      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col items-center justify-center text-center flex-grow pt-8 pb-10">
        
        {/* Compact luxury tagline tracking */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1 }}
          className="flex items-center gap-2.5 mb-6"
        >
          <span className="h-[1px] w-5 bg-luxury-gold/35" />
          <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.4em] text-luxury-sand/90 font-semibold">
            GERMAN EXECUTION INTEGRITY • ESTABLISHED {new Date().getFullYear() - 12}
          </span>
          <span className="h-[1px] w-5 bg-luxury-gold/35" />
        </motion.div>

        {/* Massive Bold Center Typography: Neue Montreal / Montserrat style text stack */}
        <div className="relative mb-6 max-w-4xl px-6 py-6 sm:px-12 sm:py-8 rounded-[32px] overflow-hidden">
          {/* Subtle high-end ambient glass panel overlay specifically behind text for pristine contrast */}
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2.5px] rounded-[32px] border border-white/[0.03] -z-10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]" />
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="font-display font-black text-4xl sm:text-6xl md:text-7xl lg:text-[80px] text-white leading-[1.08] tracking-tight max-w-4xl mx-auto select-none"
          >
            Transform Your <br className="hidden sm:inline" />
            Space with <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-luxury-gold/95">
              Expert Designers
            </span>
          </motion.h1>
          {/* Subtle logo silhouette glow directly behind typography */}
          <div className="absolute -inset-10 bg-luxury-gold/5 blur-3xl rounded-full opacity-60 -z-10" />
        </div>

        {/* Refined clean description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="text-center font-sans text-sm sm:text-base md:text-[17px] text-[#F5F2ED]/70 leading-relaxed max-w-xl mx-auto mb-10"
        >
          Exceptional interior design and turnkey modular execution services styled for elevated architectural luxury.
        </motion.p>

        {/* Centered Rounded Pillar Button matches "Explore" design from reference */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
        >
          <button
            onClick={() => handleScrollTo("#portfolio")}
            className="group px-10 py-[15px] bg-white/10 hover:bg-white/15 text-white border border-white/20 hover:border-luxury-gold font-display font-bold text-xs uppercase tracking-[0.2em] rounded-full transition-all duration-300 hover:scale-[1.03] active:scale-95 shadow-xl shadow-black/40 flex items-center justify-center gap-2.5"
          >
            <span>Explore</span>
            <ArrowUpRight className="w-4 h-4 text-luxury-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </button>
        </motion.div>

      </div>

      {/* Bottom Horizontal Bento Section inspired by the 3 elegant bottom blocks in the reference image */}
      <div className="relative z-10 w-full max-w-7xl mx-auto mt-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.55 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6"
        >
          {/* Bento Card 1 */}
          <div className="backdrop-blur-md bg-[#0D0E12]/55 border border-white/5 rounded-xl p-6 sm:p-7 text-center group hover:bg-[#13151B]/60 hover:border-luxury-gold/35 hover:shadow-[0_12px_30px_rgba(0,0,0,0.6)] transition-all duration-400">
            <span className="font-mono text-[10px] tracking-[0.3em] text-luxury-gold uppercase font-bold block mb-3">01 // LIVING EXPERIENCES</span>
            <h3 className="font-display font-bold text-lg text-white mb-2 tracking-wide uppercase">Interior Design</h3>
            <p className="font-sans text-xs sm:text-sm text-[#F5F2ED]/60 leading-relaxed max-w-xs mx-auto">
              Creating beautiful, personalized spaces tailored perfectly to your sensory preferences and lifestyle choice.
            </p>
          </div>

          {/* Bento Card 2 */}
          <div className="backdrop-blur-md bg-[#0D0E12]/55 border border-white/5 rounded-xl p-6 sm:p-7 text-center group hover:bg-[#13151B]/60 hover:border-luxury-gold/35 hover:shadow-[0_12px_30px_rgba(0,0,0,0.6)] transition-all duration-400">
            <span className="font-mono text-[10px] tracking-[0.3em] text-luxury-gold uppercase font-bold block mb-3">02 // PRIVATE CONSULT</span>
            <h3 className="font-display font-bold text-lg text-white mb-2 tracking-wide uppercase">Free Consultation</h3>
            <p className="font-sans text-xs sm:text-sm text-[#F5F2ED]/60 leading-relaxed max-w-xs mx-auto">
              Meet directly with our principal architects to outline floorplans, timelines, and modular specifications.
            </p>
          </div>

          {/* Bento Card 3 */}
          <div className="backdrop-blur-md bg-[#0D0E12]/55 border border-white/5 rounded-xl p-6 sm:p-7 text-center group hover:bg-[#13151B]/60 hover:border-luxury-gold/35 hover:shadow-[0_12px_30px_rgba(0,0,0,0.6)] transition-all duration-400">
            <span className="font-mono text-[10px] tracking-[0.3em] text-luxury-gold uppercase font-bold block mb-3">03 // GEOMETRIC EXECUTION</span>
            <h3 className="font-display font-bold text-lg text-white mb-2 tracking-wide uppercase">Design Strategy</h3>
            <p className="font-sans text-xs sm:text-sm text-[#F5F2ED]/60 leading-relaxed max-w-xs mx-auto">
              Bringing your dream interior design layout to material reality with meticulous German execution.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Decorative Slide controls & Manual bypass buttons tucked into bottom center coordinates or left/right gracefully */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 z-20 hidden lg:flex flex-col gap-3">
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            className="flex items-center gap-2 group text-right focus:outline-none"
          >
            <div
              className={`h-[1px] transition-all duration-500 ${
                currentSlide === i ? "w-10 bg-luxury-gold" : "w-4 bg-white/20 group-hover:bg-white/40"
              }`}
            />
            <span
              className={`font-mono text-[9px] tracking-widest transition-colors duration-350 ${
                currentSlide === i ? "text-luxury-gold font-bold" : "text-white/20 group-hover:text-white/50"
              }`}
            >
              0{i + 1}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
