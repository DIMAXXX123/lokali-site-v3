"use client";

import { useLang } from "@/context/LanguageContext";
import { translations } from "@/lib/i18n";
import ScrollReveal from "./ScrollReveal";

export default function CTABanner() {
  const { t } = useLang();

  return (
    <section className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <div className="bg-gradient-to-r from-[#F59E0B] to-[#EF4444] rounded-3xl p-12 md:p-16 text-center relative overflow-hidden">
            {/* Decorative circles */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />

            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 relative z-10">
              {t(translations.ctaBanner.headline)}
            </h2>
            <p className="text-white/90 text-lg max-w-xl mx-auto mb-8 relative z-10">
              {t(translations.ctaBanner.subheadline)}
            </p>
            <a
              href="#contact"
              className="relative z-10 inline-flex items-center gap-2 bg-white text-[#1A1A1A] font-semibold px-8 py-3.5 rounded-full hover:shadow-lg transition-all hover:scale-105"
            >
              {t(translations.ctaBanner.cta)}
              <span>→</span>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
