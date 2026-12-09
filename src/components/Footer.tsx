"use client";

import { useState } from "react";
import Image from "next/image";
import FeedbackModal from "./FeedbackModal";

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

export default function Footer() {
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string, category?: string) => {
    e.preventDefault();

    if (category) {
      window.dispatchEvent(new CustomEvent("changeMenuCategory", { detail: category }));
    }

    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <footer className="w-full bg-[#111111] text-[#FAF8F5] pt-12 md:pt-16 pb-10 border-t border-[#FFC700]/20 font-sans relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        
        {/* TOP ROW: NAVIGATION, GRAPHIC */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-10">
          {/* NAVIGATION */}
          <nav className="flex flex-wrap items-center justify-center md:justify-start gap-x-6 sm:gap-x-8 gap-y-3 text-center md:text-left">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href, link.category)}
                className="font-sans text-xs md:text-sm font-semibold text-[#FAF8F5]/80 hover:text-[#FFC700] transition-colors whitespace-nowrap"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* RIGHT DECORATIVE YELLOW LOGO */}
          <div className="relative w-16 h-16 md:w-20 md:h-20 hidden md:block flex-shrink-0">
            <Image
              src="/images/medeo-logo-yellow.webp"
              alt="MEDEO Logo"
              fill
              className="object-contain drop-shadow-md hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>

        {/* SUBTLE DIVIDER */}
        <div className="w-full h-px bg-[#FAF8F5]/10 mb-8" />

        {/* BOTTOM LEGAL & REQUISITES (DISCREET & COMPLIANT) */}
        <div className="flex flex-col md:flex-row items-center md:items-end justify-between gap-6 text-[11px] sm:text-xs text-[#FAF8F5]/40 text-center md:text-left leading-relaxed">
          
          {/* REQUISITES & CONTACTS */}
          <div className="space-y-1">
            <p className="font-medium text-[#FAF8F5]/50">ИП Дробышев Дмитрий Александрович</p>
            <p>ИНН 775112511856 · ОГРНИП 325774600620756</p>
            <p>
              Тел.:{" "}
              <a href="tel:+79150216912" className="hover:text-[#FAF8F5]/70 transition-colors">
                +7 915 021 69 12
              </a>
              {" · "}
              E-mail:{" "}
              <a href="mailto:info.medeocoffee@gmail.com" className="hover:text-[#FAF8F5]/70 transition-colors">
                info.medeocoffee@gmail.com
              </a>
            </p>
          </div>

          {/* LEGAL LINKS & COPYRIGHT */}
          <div className="flex flex-col md:items-end space-y-1">
            <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-2 gap-y-1">
              <button
                type="button"
                onClick={() => setIsFeedbackOpen(true)}
                className="text-[#FFC700] hover:text-[#E6B200] font-medium hover:underline transition-colors text-left cursor-pointer"
              >
                Электронная книга жалоб и предложений
              </button>
              <span>·</span>
              <a href="#" className="hover:text-[#FAF8F5]/70 hover:underline transition-colors">
                Политика конфиденциальности
              </a>
              <span>·</span>
              <a href="#" className="hover:text-[#FAF8F5]/70 hover:underline transition-colors">
                Публичная оферта
              </a>
            </div>
            <p className="text-[#FAF8F5]/30">
              © 2026 MEDEO. Все права защищены.
            </p>
          </div>

        </div>

      </div>

      <FeedbackModal
        isOpen={isFeedbackOpen}
        onClose={() => setIsFeedbackOpen(false)}
      />
    </footer>
  );
}

