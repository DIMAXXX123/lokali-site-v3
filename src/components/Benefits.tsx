"use client";

import { useLang } from "@/context/LanguageContext";
import { translations } from "@/lib/i18n";
import ScrollReveal from "./ScrollReveal";

export default function Benefits() {
  const { t } = useLang();

  return (
    <section id="benefits" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[#1A1A1A] mb-16">
            {t(translations.benefits.headline)}
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {translations.benefits.items.map((item, i) => (
            <ScrollReveal key={i} delay={i * 100}>
              <div className="warm-card p-8 text-center h-full">
                <div className="text-5xl mb-6">{item.emoji}</div>
                <h3 className="text-xl font-bold text-[#1A1A1A] mb-3">
                  {t(item.title)}
                </h3>
                <p className="text-[#6B7280] leading-relaxed">
                  {t(item.description)}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
