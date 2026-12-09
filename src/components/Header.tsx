"use client";

import { useState, useEffect } from "react";
import { Menu as MenuIcon, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface NavLink {
  name: string;
  href: string;
  category?: string;
}

const NAV_LINKS: NavLink[] = [
  { name: "Напитки", href: "#menu", category: "drinks" },
  { name: "Хот-доги", href: "#menu", category: "hotdogs" },
  { name: "Десерты", href: "#menu", category: "desserts" },
  { name: "Сезонное меню", href: "#menu", category: "seasonal" },
  { name: "О нас", href: "#about" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLElement>, href: string, category?: string) => {
    e.preventDefault();

    if (category) {
      window.dispatchEvent(new CustomEvent("changeMenuCategory", { detail: category }));
    }
    
    setMobileMenuOpen(false);

    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);
    if (element) {
      setTimeout(() => {
        const offset = 70;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = element.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }, 50);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#FFC700]/90 backdrop-blur-md shadow-md py-3 border-b border-black/5"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        
        {/* LEFT: MEDEO LOGO + SUBTITLE */}
        <a href="#" className="flex flex-col justify-center select-none group">
          <span className="font-display text-2xl md:text-3xl font-black tracking-tighter text-[#111111] leading-none">
            MEDEO
          </span>
          <span className="font-display text-[8.5px] md:text-[9.5px] font-extrabold tracking-[0.25em] uppercase text-[#111111] mt-0.5">
            МОСКВА
          </span>
        </a>

        {/* CENTER NAVIGATION (DESKTOP) */}
        <nav className="hidden lg:flex items-center space-x-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href, link.category)}
              className="font-sans text-xs md:text-sm font-bold text-[#111111] hover:opacity-75 transition-opacity"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* RIGHT: OPENING HOURS WITH THIN VERTICAL BLACK DIVIDER */}
        <div className="hidden md:flex items-center space-x-4 pl-6 border-l border-[#111111]">
          <div className="font-sans text-[11px] md:text-xs font-bold text-[#111111] leading-tight">
            <p className="font-extrabold mb-0.5">Режим работы:</p>
            <p className="opacity-90">Будни: 08:00 – 20:00</p>
            <p className="opacity-90">Выходные: 09:00 – 19:00</p>
          </div>
        </div>

        {/* MOBILE HAMBURGER BUTTON */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
          className="lg:hidden p-2 rounded-xl bg-black/5 active:bg-black/10 text-[#111111] cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-7 h-7" /> : <MenuIcon className="w-7 h-7" />}
        </button>

      </div>

      {/* MOBILE MENU MODAL */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-[#FFC700] shadow-2xl rounded-b-3xl border-t border-black/10 mt-3 px-6 pt-3 pb-6 max-h-[85vh] overflow-y-auto"
          >
            <div className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.name}
                  type="button"
                  onClick={(e) => scrollToSection(e, link.href, link.category)}
                  className="w-full text-left py-3 px-3 rounded-2xl font-display text-lg font-black text-[#111111] hover:bg-black/5 active:bg-black/10 transition-colors flex items-center justify-between cursor-pointer select-none"
                >
                  <span>{link.name}</span>
                  <span className="text-[#111111]/30 text-sm font-sans">→</span>
                </button>
              ))}
              <div className="pt-4 mt-2 border-t border-black/10 font-sans text-xs font-bold text-[#111111] px-3 space-y-1">
                <p className="font-black">Режим работы:</p>
                <p className="text-[#111111]/80">Будни: 08:00 – 20:00</p>
                <p className="text-[#111111]/80">Выходные: 09:00 – 19:00</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
