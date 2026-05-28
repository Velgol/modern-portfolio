import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Check, ShieldAlert, Compass, Globe, Instagram, Facebook, Linkedin, Pin, Youtube } from "lucide-react";
import Logo from "./Logo";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubscribed(true);
      setEmail("");
    }, 1200);
  };

  const currentYear = new Date().getFullYear();

  const companyLinks = [
    { label: "The Story", href: "#story" },
    { label: "Our Services", href: "#services" },
    { label: "Completed Portfolio", href: "#portfolio" },
    { label: "Why Choose ARK", href: "#merit" },
    { label: "Design Process", href: "#process" },
    { label: "Testimonials", href: "#testimonials" }
  ];

  const serviceLinks = [
    { label: "Home Interiors", href: "#services" },
    { label: "Modular Kitchens", href: "#services" },
    { label: "Bedroom Curation", href: "#services" },
    { label: "Living Wall Design", href: "#services" },
    { label: "Executive Workspaces", href: "#services" },
    { label: "turnkey rehab", href: "#services" }
  ];

  return (
    <footer className="bg-[#070707] border-t border-white/5 pt-20 pb-10 relative overflow-hidden">
      {/* Visual coordinates and lines */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-luxury-gold/10 to-transparent" />
      <div className="absolute bottom-0 right-[20%] w-72 h-72 bg-luxury-gold/1 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 relative z-10">
        
        {/* Brand Information Column */}
        <div className="lg:col-span-4 space-y-6">
          <a href="#home" className="flex items-center gap-4 group relative">
            {/* Soft decorative golden glow behind footer logo */}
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

          <p className="font-sans text-xs text-[#F5F2ED]/60 leading-relaxed max-w-sm">
            ARK Decor Studio is an award-winning boutique interior design establishment. We eliminate standard templates, delivering timeless, highly functional architectural spaces utilizing elite German joinery machinery.
          </p>

          <div className="flex items-center gap-3 pt-2">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Profile"
              className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-[#F5F2ED]/50 bg-white/[0.01] hover:text-luxury-gold hover:border-luxury-gold hover:bg-white/[0.03] hover:shadow-[0_0_12px_rgba(200,169,107,0.3)] hover:-translate-y-0.5 active:scale-95 transition-all duration-300"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook Profile"
              className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-[#F5F2ED]/50 bg-white/[0.01] hover:text-luxury-gold hover:border-luxury-gold hover:bg-white/[0.03] hover:shadow-[0_0_12px_rgba(200,169,107,0.3)] hover:-translate-y-0.5 active:scale-95 transition-all duration-300"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-[#F5F2ED]/50 bg-white/[0.01] hover:text-luxury-gold hover:border-luxury-gold hover:bg-white/[0.03] hover:shadow-[0_0_12px_rgba(200,169,107,0.3)] hover:-translate-y-0.5 active:scale-95 transition-all duration-300"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://pinterest.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pinterest Profile"
              className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-[#F5F2ED]/50 bg-white/[0.01] hover:text-luxury-gold hover:border-luxury-gold hover:bg-white/[0.03] hover:shadow-[0_0_12px_rgba(200,169,107,0.3)] hover:-translate-y-0.5 active:scale-95 transition-all duration-300"
            >
              <Pin className="w-4 h-4" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube Channel"
              className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-[#F5F2ED]/50 bg-white/[0.01] hover:text-luxury-gold hover:border-luxury-gold hover:bg-white/[0.03] hover:shadow-[0_0_12px_rgba(200,169,107,0.3)] hover:-translate-y-0.5 active:scale-95 transition-all duration-300"
            >
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="lg:col-span-2 space-y-4 text-left">
          <h4 className="font-display text-xs font-semibold uppercase tracking-widest text-[#F5F2ED]/80 border-b border-white/5 pb-2">
            Studio Story
          </h4>
          <ul className="space-y-2.5">
            {companyLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="font-sans text-xs text-[#F5F2ED]/55 hover:text-luxury-gold transition-colors duration-200 block"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Services Profile links Column */}
        <div className="lg:col-span-2 space-y-4 text-left">
          <h4 className="font-display text-xs font-semibold uppercase tracking-widest text-[#F5F2ED]/80 border-b border-white/5 pb-2">
            Luxury Portfolios
          </h4>
          <ul className="space-y-2.5">
            {serviceLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="font-sans text-xs text-[#F5F2ED]/55 hover:text-luxury-gold transition-colors duration-200 capitalize block"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter Subscription Column */}
        <div className="lg:col-span-4 space-y-4 text-left">
          <h4 className="font-display text-xs font-semibold uppercase tracking-widest text-[#F5F2ED]/80 border-b border-white/5 pb-2">
            The Curation Chronicle
          </h4>
          <p className="font-sans text-xs text-[#F5F2ED]/60 leading-relaxed">
            Subscribe to receive high-end design catalogs, luxury trend releases, and recent residential showcases directly in your mailbox.
          </p>

          <div className="pt-2">
            <AnimatePresence mode="wait">
              {!isSubscribed ? (
                <motion.form
                  key="subscribe-form"
                  onSubmit={handleSubscribe}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex gap-2"
                >
                  <label htmlFor="newsletter-email" className="sr-only">Email Address</label>
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full bg-[#121212] border border-white/10 focus:border-luxury-gold/50 px-4 py-3 text-xs text-[#F5F2ED] outline-none rounded-sm transition-all"
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-5 bg-luxury-gold hover:bg-luxury-gold/90 text-luxury-black font-semibold text-xs rounded-sm transition-all flex items-center justify-center shrink-0"
                    aria-label="Subscribe"
                  >
                    {isSubmitting ? (
                      <div className="w-4 h-4 border-2 border-luxury-black border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Send className="w-3.5 h-3.5" />
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="subscribe-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-luxury-gold/10 border border-luxury-gold/30 p-3.5 rounded-sm flex items-center gap-3"
                >
                  <Check className="w-4 h-4 text-luxury-gold shrink-0" />
                  <span className="font-mono text-[9px] uppercase tracking-widest text-luxury-gold">
                    Subscription Curation Complete!
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>

      {/* Certification validation and legal footer links */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 border-t border-white/5 pt-10 flex flex-col sm:flex-row justify-between items-center gap-6 text-center sm:text-left">
        <p className="font-mono text-[9.5px] text-[#F5F2ED]/30 tracking-wider">
          © {currentYear} ARK DECOR STUDIO. ALL ROYALTIES AND DESIGNS REGISTERED. PRIVATE REGISTRATION NO. IN-MH95521.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-6 text-center">
          <div className="flex items-center gap-1.5 font-mono text-[9px] text-[#F5F2ED]/40 uppercase tracking-widest">
            <Globe className="w-3 h-3 text-luxury-gold" />
            <span>ISO 9001 QUALIFIED</span>
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[9px] text-[#F5F2ED]/40 uppercase tracking-widest">
            <Compass className="w-3 h-3 text-luxury-gold" />
            <span>OBC TIMELINE GUARANTEED</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
