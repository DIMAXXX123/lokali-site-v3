"use client";

import { useState, useEffect } from "react";
import { useLang } from "@/context/LanguageContext";
import { translations } from "@/lib/i18n";
import type { Lang } from "@/lib/i18n";

const langLabels: Record<Lang, string> = { cg: "CG", en: "EN", ru: "RU" };

export default function Navbar() {
  const { lang, setLang, t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { label: t(translations.nav.services), href: "#services" },
    { label: t(translations.nav.pricing), href: "#pricing" },
    { label: t(translations.nav.process), href: "#process" },
    { label: t(translations.nav.faq), href: "#faq" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 bg-white transition-shadow duration-300 ${
        scrolled ? "nav-scrolled" : ""
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-0.5 text-xl font-bold text-[#1A1A1A]">
          Lokali
          <span className="w-2 h-2 rounded-full bg-[#F59E0B] inline-block ml-0.5 mb-3" />
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#6B7280] hover:text-[#1A1A1A] transition-colors"
            >
              {item.label}
            </a>
          ))}

          {/* Language switcher */}
          <div className="flex items-center gap-1 border border-[#E5E7EB] rounded-full px-1 py-0.5">
            {(Object.keys(langLabels) as Lang[]).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`text-xs px-2.5 py-1 rounded-full transition-all font-medium ${
                  lang === l
                    ? "bg-[#F59E0B] text-white"
                    : "text-[#6B7280] hover:text-[#1A1A1A]"
                }`}
              >
                {langLabels[l]}
              </button>
            ))}
          </div>

          {/* CTA */}
          <a
            href="#contact"
            className="bg-gradient-to-r from-[#F59E0B] to-[#EF4444] text-white text-sm font-semibold px-5 py-2 rounded-full hover:shadow-lg hover:shadow-orange-200 transition-all"
          >
            {t(translations.nav.contact)}
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span className={`w-5 h-0.5 bg-[#1A1A1A] transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`w-5 h-0.5 bg-[#1A1A1A] transition-all ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`w-5 h-0.5 bg-[#1A1A1A] transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-[#E5E7EB] px-6 py-4 space-y-4">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="block text-sm font-medium text-[#6B7280] hover:text-[#1A1A1A]"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <div className="flex gap-2 pt-2">
            {(Object.keys(langLabels) as Lang[]).map((l) => (
              <button
                key={l}
                onClick={() => { setLang(l); setMenuOpen(false); }}
                className={`text-xs px-3 py-1.5 rounded-full font-medium ${
                  lang === l ? "bg-[#F59E0B] text-white" : "border border-[#E5E7EB] text-[#6B7280]"
                }`}
              >
                {langLabels[l]}
              </button>
            ))}
          </div>
          <a
            href="#contact"
            className="block text-center bg-gradient-to-r from-[#F59E0B] to-[#EF4444] text-white text-sm font-semibold px-5 py-2.5 rounded-full"
            onClick={() => setMenuOpen(false)}
          >
            {t(translations.nav.contact)}
          </a>
        </div>
      )}
    </nav>
  );
}
