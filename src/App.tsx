import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Loader from "./components/Loader";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import WhyChooseUs from "./components/WhyChooseUs";
import Testimonials from "./components/Testimonials";
import WorkProcess from "./components/WorkProcess";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [hasPointer, setHasPointer] = useState(false);

  useEffect(() => {
    // Detect if device has mouse pointer interaction
    const checkPointer = () => {
      const match = window.matchMedia("(pointer: fine)").matches;
      setHasPointer(match);
    };
    checkPointer();
    window.addEventListener("resize", checkPointer);

    // Mouse movement tracker
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    // Tracking hoverable states
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "BUTTON" ||
        target.tagName === "A" ||
        target.closest("a") ||
        target.closest("button") ||
        target.closest("select") ||
        target.classList.contains("cursor-pointer")
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    if (window.matchMedia("(pointer: fine)").matches) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseover", handleMouseOver);
    }

    return () => {
      window.removeEventListener("resize", checkPointer);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading ? (
          <div key="app-loader">
            <Loader onComplete={() => setIsLoading(false)} />
          </div>
        ) : (
          <motion.div
            key="app-main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="bg-luxury-black font-sans text-luxury-white relative"
          >
            {/* Custom Lag Pointer dot element for Desktop */}
            {hasPointer && (
              <>
                <motion.div
                  className="fixed top-0 left-0 w-8 h-8 rounded-full border border-luxury-gold/30 pointer-events-none z-50 mix-blend-difference"
                  animate={{
                    x: mousePosition.x - 16,
                    y: mousePosition.y - 16,
                    scale: isHovered ? 1.5 : 1,
                    backgroundColor: isHovered ? "rgba(200, 169, 107, 0.2)" : "rgba(200, 169, 107, 0)"
                  }}
                  transition={{ type: "spring", stiffness: 250, damping: 28, mass: 0.5 }}
                />
                <motion.div
                  className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-luxury-gold pointer-events-none z-50 mix-blend-difference"
                  animate={{
                    x: mousePosition.x - 3,
                    y: mousePosition.y - 3
                  }}
                  transition={{ type: "spring", stiffness: 1000, damping: 50 }}
                />
              </>
            )}

            {/* Layout Modules */}
            <Header />
            <main>
              <Hero />
              <About />
              <Services />
              <Portfolio />
              <WhyChooseUs />
              <WorkProcess />
              <Testimonials />
              <Contact />
            </main>
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
