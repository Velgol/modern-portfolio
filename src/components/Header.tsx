import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, PhoneCall, Compass, ShieldCheck } from "lucide-react";
import Logo from "./Logo";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { label: "Home", href: "#home" },
    { label: "Story", href: "#story" },
    { label: "Services", href: "#services" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "The Merit", href: "#merit" },
    { label: "The Process", href: "#process" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Consultation", href: "#contact" }
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const topOffset = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: topOffset,
        behavior: "smooth"
      });
    }
  };

  return (
    <>
      <header
        id="app-header"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled ? "glass-nav py-4 shadow-xl" : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo & Brand Lockup */}
          <a
            href="#home"
            onClick={(e) => handleScrollTo(e, "#home")}
            className="flex items-center gap-4 group relative"
          >
            {/* Soft decorative golden glow behind header logo */}
            <div className="absolute -left-2 -top-2 w-16 h-16 rounded-full bg-luxury-gold/25 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            
            {/* Left element: Circular Logo representing the real uploaded brand logo */}
            <div className="relative flex items-center justify-center transition-transform duration-300 group-hover:scale-104 flex-shrink-0">
              <Logo size={52} className="w-13 h-13" withCircle={true} withText={true} />
            </div>
            
            {/* Architectural Vertical axis separator line */}
            <div className="h-9 w-[1.5px] bg-gradient-to-b from-white/0 via-white/20 to-white/0 self-center" />
            
            {/* Right element: High-end luxury brand typography pairing */}
            <div className="flex flex-col justify-center select-none pl-1 pt-0.5">
              {/* "ARK" - Bold modern sans-serif luxury font (Montserrat styled with precise letter-spacing) */}
              <span className="font-display text-[22px] sm:text-[24px] font-black tracking-[0.16em] text-white leading-none uppercase">
                ARK
              </span>
              {/* "Decor Studio" - Refined, premium, and minimalist with elegant spacing in modern uppercase layout */}
              <span className="mt-1.5 font-display text-[9px] sm:text-[10px] font-semibold tracking-[0.32em] text-transparent bg-clip-text bg-gradient-to-r from-[#FFF1CC] via-[#E2BA6C] to-[#C99B40] uppercase leading-none">
                DECOR STUDIO
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {menuItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleScrollTo(e, item.href)}
                className="font-display text-xs uppercase tracking-widest text-[#F5F2ED]/80 hover:text-luxury-gold transition-colors duration-300 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-luxury-gold after:transition-all after:duration-300 hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Consultation Button */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+919876543210"
              className="flex items-center gap-2 font-mono text-[11px] text-luxury-sand/80 hover:text-luxury-gold transition-colors duration-300 border-r border-[#F5F2ED]/10 pr-4"
            >
              <PhoneCall className="w-3.5 h-3.5 text-luxury-gold" />
              <span>+91 98765 43210</span>
            </a>
            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, "#contact")}
              className="px-5 py-2.5 bg-gradient-to-r from-luxury-gold/90 to-luxury-gold hover:from-luxury-gold hover:to-luxury-gold/80 text-luxury-black font-display font-semibold text-xs uppercase tracking-widest rounded-sm transition-all duration-300 hover:scale-[1.03] active:scale-95 shadow-lg shadow-luxury-gold/20 flex items-center gap-2"
            >
              Consult Free
            </a>
          </div>

          {/* Mobile Menu Actions */}
          <div className="flex items-center gap-3 lg:hidden">
            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, "#contact")}
              className="px-3 py-2 bg-luxury-gold text-luxury-black font-display font-semibold text-[10px] uppercase tracking-widest rounded-sm shadow-md"
            >
              Inquire
            </a>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-10 h-10 flex items-center justify-center text-luxury-white/90 hover:text-luxury-gold border border-luxury-white/10 rounded-sm transition-colors duration-300"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-luxury-black/98 pt-28 px-8 flex flex-col justify-between pb-10 shadow-2xl border-b border-luxury-gold/15 lg:hidden overflow-y-auto"
          >
            <div className="flex flex-col gap-6">
              {menuItems.map((item, idx) => (
                <motion.a
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleScrollTo(e, item.href)}
                  className="font-serif text-2xl text-luxury-white hover:text-luxury-gold transition-colors duration-200"
                >
                  {item.label}
                </motion.a>
              ))}
            </div>

            <div className="flex flex-col gap-5 border-t border-luxury-gold/10 pt-6">
              <a
                href="tel:+919876543210"
                className="flex items-center gap-3 font-mono text-sm text-luxury-sand"
              >
                <PhoneCall className="w-4 h-4 text-luxury-gold" />
                <span>+91 98765 43210</span>
              </a>
              <div className="flex gap-4">
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-luxury-white/40 uppercase tracking-widest">
                  <Compass className="w-3.5 h-3.5 text-luxury-gold" />
                  <span>ISO 9001 CERTIFIED</span>
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-luxury-white/40 uppercase tracking-widest">
                  <ShieldCheck className="w-3.5 h-3.5 text-luxury-gold" />
                  <span>10 Years Warranty</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
