import { motion, AnimatePresence } from "framer-motion";
import { Instagram, Music2, Menu, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "collection", href: "/collection" },
    { name: "founder", href: "/founder" },
    { name: "behind the b.", href: "/behind-the-b" },
    { name: "contact the b.", href: "/contact" },
  ];

  const isHome = location === "/";

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-1000 px-8 md:px-16 
          ${scrolled || !isHome 
            ? "bg-[#FAF9F6]/95 backdrop-blur-2xl py-5 border-b border-black/5" 
            : "bg-transparent py-8"
          }`}
      >
        <div className="flex justify-between items-center max-w-[2400px] mx-auto">
          <Link href="/" className="flex items-center gap-4 group cursor-pointer transition-opacity hover:opacity-70">
            <img 
              src="/assets/heart_logo.jpg" 
              className={`w-10 h-10 grayscale contrast-125 ${!scrolled && isHome ? "invert brightness-200" : ""}`} 
              alt="not your basic b." 
            />
            <span className={`text-2xl font-bold tracking-tighter transition-colors duration-1000 ${!scrolled && isHome ? "text-white" : "text-black"}`}>
              not your basic b.
            </span>
          </Link>
          
          <div className="hidden md:flex gap-16 text-[10px] font-bold tracking-[0.5em] uppercase">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                className={`transition-all duration-700 hover:opacity-30 ${
                  location === link.href 
                    ? "opacity-30" 
                    : (!scrolled && isHome ? "text-white" : "text-black")
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <button 
            className={`md:hidden transition-colors duration-1000 ${!scrolled && isHome ? "text-white" : "text-black"}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#FAF9F6] z-[60] flex flex-col items-center justify-center gap-16 lowercase"
          >
            <button className="absolute top-10 right-8" onClick={() => setIsMenuOpen(false)}>
              <X size={32} />
            </button>
            <Link href="/" className="text-6xl font-display font-bold italic" onClick={() => setIsMenuOpen(false)}>home</Link>
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                className="text-5xl font-display font-bold italic"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="flex gap-12 mt-12 opacity-20">
              <a href="https://www.instagram.com/notyourbasicb.club/" target="_blank" rel="noopener noreferrer"><Instagram size={28} /></a>
              <a href="https://www.tiktok.com/@notyourbasicb.club/" target="_blank" rel="noopener noreferrer"><Music2 size={28} /></a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
