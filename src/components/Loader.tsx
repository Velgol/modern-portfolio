import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Compass } from "lucide-react";
import Logo from "./Logo";

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            onComplete();
          }, 600); // Wait briefly for user response
          return 100;
        }
        return prev + 1;
      });
    }, 20);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-50 bg-[#0B0B0B] flex flex-col items-center justify-center select-none"
    >
      {/* Cinematic grid ambient background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="loaderGrid" width="30" height="30" patternUnits="userSpaceOnUse">
              <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#D8C3A5" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#loaderGrid)" />
        </svg>
      </div>

      <div className="text-center space-y-6 relative z-10 max-w-sm px-6">
        {/* Glowing Halo */}
        <div className="absolute inset-0 -top-10 w-44 h-44 mx-auto rounded-full bg-luxury-gold/5 blur-3xl pointer-events-none" />

        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative flex items-center justify-center mx-auto mb-8"
        >
          <Logo size={150} withCircle={true} withText={true} />
          {/* Decorative rotating luxury concentric orbits around the logo */}
          <div className="absolute inset-0 border border-luxury-gold/10 rounded-full animate-spin-slow pointer-events-none -m-3" />
          <div className="absolute inset-0 border border-dashed border-luxury-gold/25 rounded-full animate-spin-slow pointer-events-none -m-5" style={{ animationDirection: "reverse", animationDuration: "35s" }} />
        </motion.div>

        <div className="space-y-2">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="font-mono text-[9px] uppercase tracking-[0.4em] text-luxury-sand"
          >
            Bespoke Space Crafting
          </motion.p>
        </div>

        {/* Customized Progress Bar */}
        <div className="w-56 h-[1.5px] bg-[#1d1d1d] relative mx-auto overflow-hidden rounded-full mt-10">
          <motion.div
            className="absolute left-0 top-0 bottom-0 bg-luxury-gold"
            style={{ width: `${progress}%` }}
            transition={{ ease: "easeInOut" }}
          />
        </div>

        <div className="flex items-center justify-between text-[10px] font-mono text-[#D8C3A5]/45 w-56 mx-auto">
          <span>INITIALIZING</span>
          <span className="text-luxury-gold font-semibold">{progress}%</span>
        </div>
      </div>

      {/* Floating coordinates */}
      <div className="absolute bottom-10 left-12 font-mono text-[9px] text-[#F5F2ED]/10 tracking-[0.3em] uppercase hidden sm:block">
        MIL CALIBRATION // 2026
      </div>
      <div className="absolute bottom-10 right-12 font-mono text-[9px] text-[#F5F2ED]/10 tracking-[0.3em] uppercase hidden sm:block">
        ESTABLISHED AUTHENTICITY
      </div>
    </motion.div>
  );
}
