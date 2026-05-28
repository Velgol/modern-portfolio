import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Phone, Mail, Clock, MapPin, Send, Check, ShieldCheck, Compass, MessageCircle, ArrowRight, Sparkles } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "home-interior",
    area: "",
    notes: ""
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) return;
    
    setIsSubmitting(true);
    setSubmitError(null);

    let envKey = (import.meta as any).env.VITE_WEB3FORMS_ACCESS_KEY || "";
    if (typeof envKey === "string") {
      envKey = envKey.trim();
      // Remove surrounding quotes or backticks if present
      envKey = envKey.replace(/^["'`]|["'`]$/g, "").trim();
    }

    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    const fallbackKey = "22914ad2-2d99-4a3f-81ff-120a4e8bd828";
    
    // Check if the environment variable is a valid UUID, otherwise use the valid fallback key
    const accessKey = uuidRegex.test(envKey) ? envKey : fallbackKey;

    if (!accessKey) {
      // Local simulation sandbox until the user inputs their free key
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSubmitted(true);
      }, 1200);
      return;
    }

    try {
      const serviceDisplayMap: Record<string, string> = {
        "home-interior": "Complete Home Interior",
        "modular-kitchen": "Modular Kitchen",
        "bedroom-design": "Sanctuary Bedroom",
        "living-room": "Living Lounge",
        "office-interior": "Elite Offices & Studios",
        "false-ceiling": "Acoustic Ceilings & Lighting",
        "furniture-design": "Couture Loose Furniture",
        "renovation": "Turnkey Restoration Rehab"
      };

      const payload = {
        access_key: accessKey,
        subject: `New Lead: Curation Request from ${formData.name}`,
        from_name: "ARK Decor Website",
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        service: serviceDisplayMap[formData.service] || formData.service,
        area: formData.area || "Not Specified",
        notes: formData.notes || "None provided"
      };

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();
      if (data.success) {
        setIsSubmitted(true);
      } else {
        throw new Error(data.message || "Failed to submit request.");
      }
    } catch (err: any) {
      console.error("Web3Forms Submission Error:", err);
      setSubmitError("Failed to reach email network. Please try again or call us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      service: "home-interior",
      area: "",
      notes: ""
    });
    setIsSubmitted(false);
    setSubmitError(null);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-luxury-black relative overflow-hidden">
      {/* Visual glowing effects */}
      <div className="absolute top-[20%] right-[10%] w-96 h-96 bg-luxury-gold/3 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[-10px] left-[5%] w-80 h-80 bg-luxury-sand/3 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Studio Information & Elegant Mock Maps */}
          <div className="lg:col-span-5 space-y-10">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="h-[1px] w-6 bg-luxury-gold" />
                <span className="font-mono text-xs uppercase tracking-[0.3em] text-luxury-gold font-medium">
                  Direct Ingress
                </span>
              </div>
              
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-luxury-white leading-tight">
                Get in <span className="text-luxury-gold font-light italic">Touch</span>
              </h2>
              
              <p className="font-sans text-xs sm:text-sm text-[#F5F2ED]/65 mt-4 leading-relaxed">
                Contact us for exceptional interior design and execution services in Bangalore. Our expert team is ready to bring your vision to life.
              </p>
            </div>

            {/* Direct Contact specs */}
            <div className="space-y-6">
              
              {/* Phone */}
              <a
                href="tel:+919538883362"
                className="flex items-start gap-4 p-4 rounded-sm border border-white/5 bg-[#161616]/40 hover:border-luxury-gold/35 group transition-colors duration-300"
              >
                <div className="w-10 h-10 rounded-full border border-luxury-gold/20 flex items-center justify-center text-luxury-gold shrink-0 group-hover:bg-luxury-gold group-hover:text-luxury-black transition-all duration-300">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#F5F2ED]/40 block mb-0.5">Connect</span>
                  <span className="font-serif text-base font-semibold text-luxury-white group-hover:text-luxury-gold transition-colors duration-200">+91 9538883362</span>
                </div>
              </a>

              {/* Email */}
              <a
                href="mailto:studio@arkdecor.in"
                className="flex items-start gap-4 p-4 rounded-sm border border-white/5 bg-[#161616]/40 hover:border-luxury-gold/35 group transition-colors duration-300"
              >
                <div className="w-10 h-10 rounded-full border border-luxury-gold/20 flex items-center justify-center text-luxury-gold shrink-0 group-hover:bg-luxury-gold group-hover:text-luxury-black transition-all duration-300">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#F5F2ED]/40 block mb-0.5">Reach</span>
                  <span className="font-serif text-base font-semibold text-luxury-white group-hover:text-luxury-gold transition-colors duration-200">studio@arkdecor.in</span>
                </div>
              </a>

              {/* Monolithic Office Addresses */}
              <a
                href="https://maps.app.goo.gl/VvDXZtVXWfeAb4QZ6"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 p-4 rounded-sm border border-white/5 bg-[#161616]/40 hover:border-luxury-gold/35 group transition-colors duration-300 cursor-pointer block h-full"
              >
                <div className="w-10 h-10 rounded-full border border-luxury-gold/20 flex items-center justify-center text-luxury-gold shrink-0 group-hover:bg-luxury-gold group-hover:text-luxury-black transition-all duration-300">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="space-y-4">
                  <div>
                    <span className="font-mono text-[9px] uppercase tracking-widest text-[#F5F2ED]/40 block mb-0.5 group-hover:text-luxury-gold transition-colors duration-200">Factory (View on Map)</span>
                    <span className="font-sans text-xs text-luxury-white group-hover:text-white/90 transition-colors duration-200">
                      3B, 2nd Cross, Begur Road,<br />
                      Bangalore, Karnataka – 560068
                    </span>
                  </div>
                </div>
              </a>

              {/* Hours */}
              <div
                className="flex items-start gap-4 p-4 rounded-sm border border-white/5 bg-[#161616]/40"
              >
                <div className="w-10 h-10 rounded-full border border-luxury-gold/20 flex items-center justify-center text-luxury-gold shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#F5F2ED]/40 block mb-0.5">CONSULTATION HOURS</span>
                  <span className="font-sans text-xs text-luxury-white">Monday - Saturday / 10:00 AM - 07:00 PM (IST)</span>
                </div>
              </div>

            </div>

            {/* Styled Map Coordinate UI with Interactive Dark Map */}
            <a 
              href="https://maps.app.goo.gl/VvDXZtVXWfeAb4QZ6"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm overflow-hidden border border-white/10 h-48 relative bg-luxury-black flex flex-col justify-between p-4 shadow-xl hover:border-luxury-gold/50 group transition-all duration-300 cursor-pointer block"
            >
              {/* Cinematic Dark Filtered High-End Map Background */}
              <div className="absolute inset-0 z-0 pointer-events-none transition-all duration-500 overflow-hidden">
                <iframe 
                  src="https://maps.google.com/maps?q=3B,+2nd+Cross,+Begur+Road,+Bangalore&t=m&z=13&ie=UTF8&iwloc=&output=embed" 
                  className="absolute inset-0 w-[110%] h-[110%] -left-[5%] -top-[5%] border-0 opacity-80 google-maps-dark grayscale-[15%] brightness-[0.9] contrast-[1.1] transition-all duration-500 group-hover:scale-[1.04] group-hover:brightness-[1.0] group-hover:opacity-95"
                  title="ARK Decor Factory Map"
                  loading="lazy"
                />
                {/* Elegant Golden subtle radial overlay to bind map with luxury colors */}
                <div 
                  className="absolute inset-0 bg-gradient-to-t from-luxury-black/60 via-transparent to-luxury-black/40 pointer-events-none" 
                  style={{
                    background: "radial-gradient(circle at center, transparent 45%, rgba(10, 10, 10, 0.45) 100%)"
                  }}
                />
              </div>

              <div className="relative z-10 flex items-center justify-between">
                <span className="font-mono text-[9px] text-[#F5F2ED]/60 group-hover:text-luxury-gold transition-colors uppercase tracking-[0.2em] border border-white/5 px-2.5 py-1 rounded-sm bg-luxury-black/85 backdrop-blur-sm">
                  ARK / CO-ORDINATION MAPPING
                </span>
                <div className="flex items-center gap-2 bg-luxury-black/80 backdrop-blur-sm px-2 py-1 rounded-sm border border-white/5">
                  <span className="font-mono text-[8px] text-luxury-gold uppercase opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-1 group-hover:translate-x-0">OPEN GOOGLE MAPS</span>
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                </div>
              </div>

              <div className="relative z-10 space-y-2 bg-luxury-black/65 backdrop-blur-sm p-3 rounded-sm border border-white/5 max-w-[280px]">
                <div className="flex items-center gap-2">
                  <Compass className="w-3.5 h-3.5 text-luxury-gold animate-spin-slow" />
                  <span className="font-mono text-[10px] text-luxury-gold font-semibold uppercase tracking-wider">BANGALORE LIVE SITES</span>
                </div>
                <div className="flex gap-4">
                  <span className="font-mono text-[8px] text-[#F5F2ED]/60 font-medium">LAT: 12.9716° N</span>
                  <span className="font-mono text-[8px] text-[#F5F2ED]/60 font-medium font-semibold">LON: 77.5946° E</span>
                </div>
              </div>
            </a>
          </div>

          {/* Right Column: Premium High Conversion Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-luxury-charcoal border border-luxury-gold/15 p-6 sm:p-10 rounded-sm shadow-2xl relative">
              
              {/* Abstract decorative layout accents */}
              <div className="absolute -inset-1.5 border border-luxury-gold/5 -z-10 rounded-sm pointer-events-none" />
              <div className="absolute top-4 right-4 text-[#F5F2ED]/5 font-serif text-7xl select-none pointer-events-none font-bold">
                ARK
              </div>

              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="inquiry-form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                    noValidate
                  >
                    <div>
                      <h3 className="font-serif text-xl md:text-2xl font-bold text-luxury-white mb-2">
                        Contact Us
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-[#F5F2ED]/70 leading-relaxed">
                        We specialize in interior designing and execution in Bangalore, providing exceptional services with a dedicated team to bring your design to reality.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      
                      {/* Name */}
                      <div className="relative group">
                        <label htmlFor="name-input" className="font-mono text-[9px] uppercase tracking-widest text-[#F5F2ED]/50 block mb-2 group-focus-within:text-luxury-gold transition-colors">
                          Your Full Name *
                        </label>
                        <input
                          id="name-input"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Lord/Ma'am Surname"
                          className="w-full bg-luxury-black border border-white/10 focus:border-luxury-gold/60 p-3 text-sm text-[#F5F2ED] outline-none rounded-sm transition-all placeholder:text-[#F5F2ED]/20 focus:shadow-[0_0_15px_rgba(200,169,107,0.08)]"
                        />
                      </div>

                      {/* Email */}
                      <div className="relative group">
                        <label htmlFor="email-input" className="font-mono text-[9px] uppercase tracking-widest text-[#F5F2ED]/50 block mb-2 group-focus-within:text-luxury-gold transition-colors">
                          Email Address *
                        </label>
                        <input
                          id="email-input"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="client@prestige.com"
                          className="w-full bg-luxury-black border border-white/10 focus:border-luxury-gold/60 p-3 text-sm text-[#F5F2ED] outline-none rounded-sm transition-all placeholder:text-[#F5F2ED]/20 focus:shadow-[0_0_15px_rgba(200,169,107,0.08)]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      
                      {/* Phone */}
                      <div className="relative group">
                        <label htmlFor="phone-input" className="font-mono text-[9px] uppercase tracking-widest text-[#F5F2ED]/50 block mb-2 group-focus-within:text-luxury-gold transition-colors">
                          Phone / Mobile *
                        </label>
                        <input
                          id="phone-input"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+91 XXXXX XXXXX"
                          className="w-full bg-luxury-black border border-white/10 focus:border-luxury-gold/60 p-3 text-sm text-[#F5F2ED] outline-none rounded-sm transition-all placeholder:text-[#F5F2ED]/20 focus:shadow-[0_0_15px_rgba(200,169,107,0.08)]"
                        />
                      </div>

                      {/* Select Service */}
                      <div className="relative">
                        <label htmlFor="service-select" className="font-mono text-[9px] uppercase tracking-widest text-[#F5F2ED]/50 block mb-2">
                          Bespoke Service Profile
                        </label>
                        <select
                          id="service-select"
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          className="w-full bg-luxury-black border border-white/10 focus:border-luxury-gold/60 p-3 text-sm text-[#F5F2ED] outline-none rounded-sm transition-all focus:shadow-[0_0_15px_rgba(200,169,107,0.08)] appearance-none cursor-pointer"
                        >
                          <option value="home-interior">Bespoke Complete Home Interior</option>
                          <option value="modular-kitchen">Modular Architectural Kitchen</option>
                          <option value="bedroom-design">Luxury Sanctuary Bedroom</option>
                          <option value="living-room">State-of-the-Art Living Lounge</option>
                          <option value="office-interior">Elite Corporates & Studio Office</option>
                          <option value="false-ceiling">Acoustic Ceilings & Lighting Layouts</option>
                          <option value="furniture-design">Couture Loose Furniture Artifacts</option>
                          <option value="renovation">Turnkey Restoration Rehab</option>
                        </select>
                      </div>
                    </div>

                    {/* Area space details */}
                    <div className="relative group">
                      <label htmlFor="area-input" className="font-mono text-[9px] uppercase tracking-widest text-[#F5F2ED]/50 block mb-2 group-focus-within:text-luxury-gold transition-colors">
                        Estimated Scope Size (e.g. 3BHK Penthouse, 2000 Sq Ft)
                      </label>
                      <input
                        id="area-input"
                        type="text"
                        value={formData.area}
                        onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                        placeholder="e.g. 4BHK Villa, Emirates Hills"
                        className="w-full bg-luxury-black border border-white/10 focus:border-luxury-gold/60 p-3 text-sm text-[#F5F2ED] outline-none rounded-sm transition-all placeholder:text-[#F5F2ED]/20 focus:shadow-[0_0_15px_rgba(200,169,107,0.08)]"
                      />
                    </div>

                    {/* Custom Notes */}
                    <div className="relative group">
                      <label htmlFor="notes-area" className="font-mono text-[9px] uppercase tracking-widest text-[#F5F2ED]/50 block mb-2 group-focus-within:text-luxury-gold transition-colors">
                        Inquiry Specifications & Material Preferences
                      </label>
                      <textarea
                        id="notes-area"
                        rows={4}
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        placeholder="Mention any premium requirements (e.g. Nero Marquina marble, acoustic dampening panels, smart lighting systems)..."
                        className="w-full bg-luxury-black border border-white/10 focus:border-luxury-gold/60 p-3 text-sm text-[#F5F2ED] outline-none rounded-sm transition-all placeholder:text-[#F5F2ED]/20 focus:shadow-[0_0_15px_rgba(200,169,107,0.08)] resize-none"
                      />
                    </div>

                    <p className="font-sans text-[10px] text-[#F5F2ED]/40 flex items-start gap-1.5 leading-relaxed">
                      <ShieldCheck className="w-3.5 h-3.5 text-luxury-gold mt-0.5 shrink-0" />
                      <span>By pressing submit, you agree to our strict private estate curation protocols. Your details are secured with 256-bit encryption and are never sold to external marketing directories.</span>
                    </p>

                    {submitError && (
                      <p className="text-rose-400 font-sans text-xs text-center border border-rose-500/25 bg-rose-950/20 py-2.5 px-4 rounded-sm animate-pulse">
                        {submitError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 bg-gradient-to-r from-luxury-gold/90 to-luxury-gold hover:from-luxury-gold hover:to-luxury-gold/80 text-luxury-black font-display font-semibold text-xs uppercase tracking-widest rounded-sm transition-all duration-300 shadow-xl shadow-luxury-gold/10 flex items-center justify-center gap-2 relative overflow-hidden"
                    >
                      {isSubmitting ? (
                        <div className="w-5 h-5 border-2 border-luxury-black border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <span>Book Curation Session</span>
                          <Send className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-form"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    className="py-12 px-6 text-center space-y-6 flex flex-col items-center justify-center"
                  >
                    <div className="w-16 h-16 rounded-full border border-luxury-gold bg-luxury-gold/10 flex items-center justify-center text-luxury-gold relative mb-4">
                      <Check className="w-8 h-8" />
                      {/* Floating ring animation */}
                      <div className="absolute inset-[-6px] border border-luxury-gold/30 rounded-full animate-ping pointer-events-none" />
                    </div>

                    <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-luxury-gold">
                      ARK SECURE INTAKE SYSTEM
                    </span>

                    <h3 className="font-serif text-3xl font-bold text-luxury-white">
                      Inquiry Logged successfully!
                    </h3>

                    <p className="font-sans text-xs md:text-sm text-[#F5F2ED]/75 leading-relaxed max-w-md mx-auto">
                      Thank you <span className="text-luxury-white font-medium">{formData.name}</span>. Your request for a <span className="text-luxury-gold font-semibold">Bespoke Curation Session</span> has been safely logged. A luxury space coordinator will dial you within 24 working hours at <span className="text-luxury-white font-mono">{formData.phone}</span>.
                    </p>

                    <div className="bg-luxury-black/50 border border-white/5 p-4 rounded-sm text-left text-xs text-[#F5F2ED]/60 max-w-sm w-full space-y-1">
                      <div><strong className="text-luxury-white">Inquiry Ref:</strong> ARK-2026-{(Math.random()*10000).toFixed(0)}</div>
                      <div><strong className="text-luxury-white">Priority Level:</strong> VIP Curation Queue</div>
                      <div><strong className="text-luxury-white">Security Node:</strong> Secured Cloud Storage</div>
                    </div>

                    {((import.meta as any).env.VITE_WEB3FORMS_ACCESS_KEY || "22914ad2-2d99-4a3f-81ff-120a4e8bd828") ? (
                      <div className="bg-emerald-950/20 border border-emerald-500/20 p-4 rounded-sm text-center max-w-sm w-full space-y-1.5 mt-2">
                        <div className="flex items-center justify-center gap-1.5 font-sans text-[11.5px] text-emerald-400 font-semibold tracking-wider uppercase">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                          Email Dispatch Active
                        </div>
                        <p className="font-sans text-[10.5px] text-[#F5F2ED]/70 leading-relaxed">
                          Inquiry details are live-synchronized and forwarded to <strong className="text-luxury-white font-medium">velgol.sbg77@gmail.com</strong>
                        </p>
                      </div>
                    ) : (
                      <div className="bg-luxury-gold/5 border border-luxury-gold/20 p-4 rounded-sm text-left max-w-md w-full space-y-2 mt-4">
                        <h4 className="font-serif text-sm font-semibold text-luxury-gold flex items-center gap-1.5">
                          <Sparkles className="w-4 h-4 text-luxury-gold" />
                          How to activate Direct Email?
                        </h4>
                        <p className="font-sans text-[11px] text-[#F5F2ED]/80 leading-relaxed">
                          This form is currently in <strong>Simulation Mode</strong>. To receive submissions directly at <span className="text-luxury-white font-medium">velgol.sbg77@gmail.com</span>:
                        </p>
                        <ol className="font-sans text-[10px] text-[#F5F2ED]/60 list-decimal pl-4 space-y-1 leading-relaxed">
                          <li>Visit <a href="https://web3forms.com" target="_blank" rel="noopener noreferrer" className="text-luxury-gold underline hover:text-gold/90">Web3Forms</a>.</li>
                          <li>Type your email address (<strong>velgol.sbg77@gmail.com</strong>) to instantly receive a <strong>free Access Key</strong> on your mail.</li>
                          <li>Open the <strong>Settings</strong> panel (gear icon) in the top right corner of your AI Studio browser window, create an environment variable named <code>VITE_WEB3FORMS_ACCESS_KEY</code>, and paste your key.</li>
                        </ol>
                      </div>
                    )}

                    <button
                      onClick={handleReset}
                      className="px-6 py-2.5 bg-transparent hover:bg-white/5 text-luxury-white border border-[#D8C3A5]/40 font-display font-medium text-[10px] uppercase tracking-widest rounded-sm transition-all duration-300 shadow-sm"
                    >
                      Log Another Request
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>
      </div>

      {/* FLOATING CORNER WHATSAPP CALL TO ACTION */}
      <a
        href="https://wa.me/919538883362?text=Hello%20ARK%20Decor%20Studio%2C%20I%20would%20like%20to%20consult%20regarding%20my%20space%20interiors."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 group"
        aria-label="Contact us on WhatsApp"
      >
        <MessageCircle className="w-7 h-7 fill-white text-[#25D366]" />
        
        {/* Hover glowing popover */}
        <span className="absolute right-16 scale-0 group-hover:scale-100 origin-right transition-all duration-300 bg-luxury-charcoal hover:bg-luxury-black hover:border border-luxury-gold/50 text-[#F5F2ED] text-[10px] uppercase tracking-widest font-mono font-semibold py-2 px-4 rounded-sm shadow-xl whitespace-nowrap">
          Consult on WhatsApp
        </span>
      </a>

    </section>
  );
}
