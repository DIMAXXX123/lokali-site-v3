"use client";

import { useLang } from "@/context/LanguageContext";
import { translations } from "@/lib/i18n";
import ScrollReveal from "./ScrollReveal";

const gradients = [
  "mockup-gradient-1",
  "mockup-gradient-2",
  "mockup-gradient-3",
  "mockup-gradient-4",
];

export default function Services() {
  const { t } = useLang();

  return (
    <section id="services" className="py-20 md:py-28 bg-[#FAFAF9]">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-4">
              {t(translations.services.headline)}
            </h2>
            <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">
              {t(translations.services.subheadline)}
            </p>
          </div>
        </ScrollReveal>

        <div className="space-y-20 md:space-y-28">
          {translations.services.items.map((service, i) => {
            const isReversed = i % 2 === 1;
            return (
              <ScrollReveal key={i}>
                <div className={`grid md:grid-cols-2 gap-12 items-center ${isReversed ? "md:direction-rtl" : ""}`}>
                  {/* Text side */}
                  <div className={isReversed ? "md:order-2" : ""}>
                    <div className="text-4xl mb-4">{service.icon}</div>
                    <h3 className="text-2xl md:text-3xl font-bold text-[#1A1A1A] mb-4">
                      {t(service.name)}
                    </h3>
                    <p className="text-[#6B7280] leading-relaxed mb-6">
                      {t(service.description)}
                    </p>
                    <ul className="space-y-2">
                      {(t(service.features) as unknown as unknown as string[]).map((feature, j) => (
                        <li key={j} className="flex items-center gap-3 text-sm text-[#1A1A1A]">
                          <span className="w-5 h-5 rounded-full bg-[#FEF3C7] flex items-center justify-center text-[#F59E0B] text-xs flex-shrink-0">âœ“</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Mockup card side */}
                  <div className={isReversed ? "md:order-1" : ""}>
                    <div className={`${gradients[i]} rounded-2xl p-8 h-64 md:h-80 flex items-end`}>
                      <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 w-full">
                        <div className="flex items-center gap-2 mb-3">
                          <div className="w-3 h-3 rounded-full bg-red-400" />
                          <div className="w-3 h-3 rounded-full bg-yellow-400" />
                          <div className="w-3 h-3 rounded-full bg-green-400" />
                        </div>
                        <div className="space-y-2">
                          <div className="h-2.5 bg-gray-200 rounded-full w-3/4" />
                          <div className="h-2.5 bg-gray-200 rounded-full w-1/2" />
                          <div className="h-2.5 bg-gray-200 rounded-full w-5/6" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

