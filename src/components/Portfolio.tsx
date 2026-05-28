import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PORTFOLIO } from "../utils/data";
import { PortfolioItem } from "../types";
import { Grid, Eye, Shuffle, ArrowRight, X, Sparkles, MapPin, Compass } from "lucide-react";

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);

  // Before/After comparison slider parameters
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isSliding, setIsSliding] = useState(false);
  const sliderContainerRef = useRef<HTMLDivElement>(null);

  const categories = [
    { label: "All Projects", value: "all" },
    { label: "Bespoke Residential", value: "residential" },
    { label: "Architectural Kitchens", value: "kitchen" },
    { label: "State-of-the-art Living", value: "living" },
    { label: "Commercial Lounge", value: "commercial" }
  ];

  // Drag function for local Comparison Slider
  const handleMove = (clientX: number) => {
    if (!sliderContainerRef.current) return;
    const rect = sliderContainerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (isSliding) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (isSliding) {
      handleMove(e.clientX);
    }
  };

  const handleMouseUp = () => {
    setIsSliding(false);
  };

  useEffect(() => {
    if (isSliding) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleTouchMove);
      window.addEventListener("touchend", handleMouseUp);
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isSliding]);

  // Filter gallery items
  const filteredProjects = activeCategory === "all"
    ? PORTFOLIO
    : PORTFOLIO.filter(item => item.category === activeCategory);

  // Showcase comparison is based on project "The Obsidian Penthouse"
  const compareProject = PORTFOLIO[0];

  return (
    <section id="portfolio" className="py-24 md:py-32 bg-luxury-black relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-[30%] right-0 w-96 h-96 bg-luxury-gold/2 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10px] w-80 h-80 bg-luxury-sand/2 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 border-b border-white/5 pb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="h-[1px] w-6 bg-luxury-gold" />
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-luxury-gold font-medium">
                Visual Proof
              </span>
            </div>
            
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-luxury-white leading-tight">
              A Living Portfolio of <br />
              <span className="text-luxury-gold font-light italic">Masterpiece Executions</span>
            </h2>
          </div>

          <p className="font-sans text-xs sm:text-sm text-[#F5F2ED]/60 max-w-md leading-relaxed">
            Browse our completed luxury spaces. Use the live interactive slider below to witness how we elevate empty concrete structures into immaculate architectural masterpieces.
          </p>
        </div>

        {/* 1. INTERACTIVE BEFORE/AFTER SLIDER SHOWCASE */}
        <div className="mb-24">
          <div className="text-center mb-8">
            <span className="inline-flex items-center gap-2 font-mono text-[10px] text-luxury-gold uppercase tracking-[0.25em] bg-luxury-charcoal/85 px-4 py-2 border border-luxury-gold/20 rounded-full">
              <Shuffle className="w-3.5 h-3.5" /> Drag Slider: Raw Structure vs. Finished Luxury
            </span>
          </div>

          <div
            ref={sliderContainerRef}
            className="relative w-full max-w-4xl mx-auto h-[320px] sm:h-[400px] md:h-[480px] rounded-sm overflow-hidden select-none border border-luxury-gold/25 shadow-2xl cursor-ew-resize"
            onMouseDown={() => setIsSliding(true)}
            onTouchStart={() => setIsSliding(true)}
          >
            {/* "After" Complete View (Full Width behind) */}
            <div className="absolute inset-0 w-full h-full">
              <img
                src={compareProject.image}
                alt="Architectural Luxury Finished"
                className="w-full h-full object-cover pointer-events-none"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-6 right-6 bg-luxury-black/80 backdrop-blur-md border border-luxury-gold/30 p-4 rounded-sm text-right">
                <span className="font-mono text-[9px] uppercase tracking-wider text-luxury-gold block mb-1">
                  AFTER / PERFECTED
                </span>
                <h4 className="font-serif text-sm font-semibold text-luxury-white">{compareProject.title}</h4>
              </div>
            </div>

            {/* "Before" Raw View (Width bound by sliderPosition) */}
            <div
              className="absolute inset-0 h-full overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src={compareProject.beforeImage}
                alt="Bare Raw Building Structure"
                className="absolute inset-0 h-full object-cover pointer-events-none filter brightness-70 grayscale"
                style={{ width: sliderContainerRef.current?.getBoundingClientRect().width || 1200 }}
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-6 left-6 bg-luxury-black/80 backdrop-blur-md border border-white/10 p-4 rounded-sm">
                <span className="font-mono text-[9px] uppercase tracking-wider text-white/50 block mb-1">
                  BEFORE / CIVIL CODE
                </span>
                <h4 className="font-serif text-sm font-semibold text-white/80">Bare Raw Concrete</h4>
              </div>
            </div>

            {/* Slider Dividing Bar Indicator */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-luxury-gold z-20 cursor-ew-resize"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-luxury-gold text-luxury-black shadow-lg flex items-center justify-center border border-luxury-black font-semibold text-xs py-1 px-1">
                ↔
              </div>
            </div>
          </div>
        </div>

        {/* 2. CATEGORY FILTERS */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`px-5 py-2 rounded-full font-display text-[10px] sm:text-xs uppercase tracking-widest border transition-all duration-300 ${
                activeCategory === cat.value
                  ? "bg-luxury-gold border-luxury-gold text-luxury-black font-semibold shadow-lg shadow-luxury-gold/15"
                  : "bg-transparent border-[#D8C3A5]/25 text-[#F5F2ED]/75 hover:border-luxury-gold hover:text-luxury-white"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* 3. MASONRY GALLERY */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="group relative h-[360px] md:h-[400px] rounded-sm bg-[#1A1A1A] border border-white/5 overflow-hidden shadow-lg cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                {/* Image */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105 filter brightness-90 group-hover:brightness-75"
                  referrerPolicy="no-referrer"
                />

                {/* Dark layer frame */}
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

                {/* Hover outline */}
                <div className="absolute inset-4 border border-luxury-gold/0 group-hover:border-luxury-gold/30 transition-all duration-300 rounded-sm pointer-events-none" />

                {/* Visual Label indicators */}
                <div className="absolute top-4 left-4 bg-luxury-black/60 backdrop-blur-sm border border-white/10 px-2 py-1 rounded-sm flex items-center gap-1.5 z-10 transition-transform duration-300 group-hover:translate-x-1">
                  <MapPin className="w-3 h-3 text-luxury-gold" />
                  <span className="font-mono text-[8px] text-[#F5F2ED]/80 uppercase tracking-widest">{project.location}</span>
                </div>

                {/* Grid Content Overlay */}
                <div className="absolute bottom-6 left-6 right-6 z-15 transform transition-transform duration-300 group-hover:-translate-y-1">
                  <span className="font-mono text-[8px] uppercase tracking-widest text-[#D8C3A5]/70 bg-white/5 py-0.5 px-2 rounded-sm border border-white/5 mb-2 block w-fit">
                    {project.category} / PERSPECTIVE
                  </span>
                  
                  <h3 className="font-serif text-lg font-bold text-luxury-white mb-1 group-hover:text-luxury-gold transition-colors duration-200">
                    {project.title}
                  </h3>
                  
                  <p className="font-sans text-[11px] text-[#F5F2ED]/60 line-clamp-1 mb-4">
                    {project.description}
                  </p>

                  <div className="flex justify-between items-center text-luxury-gold opacity-0 group-hover:opacity-100 transition-all duration-300 text-xs font-display uppercase tracking-widest">
                    <span>View Detail Specs</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* 4. FULLSCREEN PROJECT PREVIEW MODAL */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-luxury-black/92 backdrop-blur-md overflow-y-auto">
              <motion.div
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 35 }}
                transition={{ duration: 0.4 }}
                className="relative w-full max-w-4xl bg-luxury-charcoal rounded-sm border border-luxury-gold/20 overflow-hidden shadow-2xl my-8"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 z-40 w-10 h-10 rounded-full bg-luxury-black/60 border border-white/10 hover:border-luxury-gold text-luxury-white flex items-center justify-center transition-all duration-300"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Banner Image */}
                <div className="relative h-[250px] sm:h-[350px] overflow-hidden">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-luxury-charcoal via-transparent to-transparent" />
                  
                  <div className="absolute bottom-6 left-6 md:left-10 text-left">
                    <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-luxury-gold bg-luxury-black/60 border border-luxury-gold/30 py-1 px-3.5 rounded-sm mb-2.5 block w-fit">
                      {selectedProject.category} / COMPLETED MASTERPIECE
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-luxury-white shadow-sm">
                      {selectedProject.title}
                    </h3>
                  </div>
                </div>

                {/* Detail Information */}
                <div className="p-6 md:p-10">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                    
                    {/* Narratives */}
                    <div className="md:col-span-8 space-y-4">
                      <h4 className="font-display text-xs font-semibold uppercase tracking-widest text-[#F5F2ED]/45 border-b border-white/5 pb-2">
                        Architectural Concept Story
                      </h4>
                      <p className="font-sans text-xs md:text-sm text-[#F5F2ED]/75 leading-relaxed">
                        {selectedProject.description}
                      </p>
                      
                      <div className="flex items-center gap-2 text-xs text-luxury-gold/90 font-mono italic pt-2">
                        <Compass className="w-4 h-4 text-luxury-gold animate-spin-slow" />
                        <span>Curated materials, tailored furniture, and acoustic layouts customized exclusively by ARK designers.</span>
                      </div>
                    </div>

                    {/* Metadata specs */}
                    <div className="md:col-span-4 bg-luxury-black/50 border border-white/5 p-5 rounded-sm text-left">
                      <h5 className="font-display text-[10px] font-semibold uppercase tracking-widest text-luxury-gold mb-4">
                        Project Specifications
                      </h5>
                      
                      <div className="space-y-3.5">
                        <div className="border-b border-white/5 pb-2">
                          <span className="font-mono text-[9px] text-[#F5F2ED]/40 uppercase tracking-widest block mb-0.5">LOCATION</span>
                          <span className="font-sans text-xs text-[#F5F2ED]/85 font-medium">{selectedProject.location}</span>
                        </div>
                        <div className="border-b border-white/5 pb-2">
                          <span className="font-mono text-[9px] text-[#F5F2ED]/40 uppercase tracking-widest block mb-0.5">SQUARE FOOTAGE</span>
                          <span className="font-sans text-xs text-[#F5F2ED]/85 font-medium">{selectedProject.details.area}</span>
                        </div>
                        <div className="border-b border-white/5 pb-2">
                          <span className="font-mono text-[9px] text-[#F5F2ED]/40 uppercase tracking-widest block mb-0.5">EXECUTION TIMELINE</span>
                          <span className="font-sans text-xs text-[#F5F2ED]/85 font-medium">{selectedProject.details.duration}</span>
                        </div>
                        <div>
                          <span className="font-mono text-[9px] text-[#F5F2ED]/40 uppercase tracking-widest block mb-0.5">DESIGN THEME</span>
                          <span className="font-sans text-xs text-luxury-gold font-semibold">{selectedProject.details.style}</span>
                        </div>
                      </div>
                    </div>

                  </div>

                  <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <span className="font-sans text-[11px] text-[#F5F2ED]/45 text-center sm:text-left">
                      Like this layout? Receive a customized pricing quote for your floor plan.
                    </span>
                    <button
                      onClick={() => {
                        setSelectedProject(null);
                        const element = document.getElementById("contact");
                        if (element) {
                          element.scrollIntoView({ behavior: "smooth" });
                        }
                      }}
                      className="px-6 py-2.5 bg-luxury-gold hover:bg-luxury-gold/90 text-luxury-black font-display font-semibold text-[10px] uppercase tracking-widest rounded-sm transition-all duration-300 w-full sm:w-auto text-center"
                    >
                      Inquire About This Theme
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
