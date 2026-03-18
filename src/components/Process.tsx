"use client";

import { useLang } from "@/context/LanguageContext";
import { translations } from "@/lib/i18n";
import ScrollReveal from "./ScrollReveal";

export default function Process() {
  const { t } = useLang();

  return (
    <section id="process" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-4">
              {t(translations.process.headline)}
            </h2>
            <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">
              {t(translations.process.subheadline)}
            </p>
          </div>
        </ScrollReveal>

        {/* Desktop: horizontal with dashed lines */}
        <div className="hidden md:grid grid-cols-4 gap-0 relative">
          {/* Dashed connector line */}
          <div className="absolute top-10 left-[12.5%] right-[12.5%] border-t-2 border-dashed border-[#D1D5DB]" />

          {translations.process.steps.map((step, i) => (
            <ScrollReveal key={i} delay={i * 150}>
              <div className="text-center relative px-4">
                <div className="w-20 h-20 rounded-full bg-white border-2 border-[#F59E0B] flex items-center justify-center mx-auto mb-6 relative z-10">
                  <span className="text-gradient-warm text-xl font-bold">{step.number}</span>
                </div>
                <h3 className="text-lg font-bold text-[#1A1A1A] mb-2">{t(step.title)}</h3>
                <p className="text-sm text-[#6B7280] leading-relaxed">{t(step.description)}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Mobile: vertical */}
        <div className="md:hidden space-y-8">
          {translations.process.steps.map((step, i) => (
            <ScrollReveal key={i} delay={i * 100}>
              <div className="flex gap-4 items-start">
                <div className="w-14 h-14 rounded-full bg-white border-2 border-[#F59E0B] flex items-center justify-center flex-shrink-0">
                  <span className="text-gradient-warm text-sm font-bold">{step.number}</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#1A1A1A] mb-1">{t(step.title)}</h3>
                  <p className="text-sm text-[#6B7280] leading-relaxed">{t(step.description)}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
