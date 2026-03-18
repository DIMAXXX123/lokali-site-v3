"use client";

import { useLang } from "@/context/LanguageContext";
import { translations } from "@/lib/i18n";
import ScrollReveal from "./ScrollReveal";

export default function Testimonials() {
  const { t } = useLang();

  return (
    <section className="py-20 md:py-28 bg-[#F3F4F6]">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[#1A1A1A] mb-16">
            {t(translations.testimonials.headline)}
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {translations.testimonials.items.map((item, i) => (
            <ScrollReveal key={i} delay={i * 100}>
              <div className="warm-card p-8 h-full flex flex-col">
                {/* Stars */}
                <div className="text-[#F59E0B] text-lg mb-4">★★★★★</div>

                {/* Quote */}
                <p className="text-[#1A1A1A] leading-relaxed flex-1 mb-6">
                  &ldquo;{t(item.quote)}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FEF3C7] to-[#FBBF24] flex items-center justify-center text-white font-bold text-sm">
                    {item.author.charAt(0)}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#1A1A1A]">{item.author}</div>
                    <div className="text-xs text-[#6B7280]">{t(item.business)}</div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
