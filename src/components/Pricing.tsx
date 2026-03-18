"use client";

import { useLang } from "@/context/LanguageContext";
import { translations } from "@/lib/i18n";
import ScrollReveal from "./ScrollReveal";

export default function Pricing() {
  const { t } = useLang();

  return (
    <section id="pricing" className="py-20 md:py-28 bg-[#F3F4F6]">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-4">
              {t(translations.pricing.headline)}
            </h2>
            <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">
              {t(translations.pricing.subheadline)}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {translations.pricing.plans.map((plan, i) => (
            <ScrollReveal key={i} delay={i * 100}>
              <div
                className={`bg-white rounded-2xl p-8 h-full flex flex-col relative ${
                  plan.popular
                    ? "border-2 border-[#F59E0B] shadow-xl"
                    : "border border-[#E5E7EB] shadow-lg"
                } hover:shadow-xl transition-shadow`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="bg-gradient-to-r from-[#F59E0B] to-[#EF4444] text-white text-xs font-semibold px-4 py-1.5 rounded-full">
                      Popular
                    </span>
                  </div>
                )}

                <h3 className="text-xl font-bold text-[#1A1A1A] mb-2">
                  {t(plan.name)}
                </h3>
                <p className="text-sm text-[#6B7280] mb-6">
                  {t(plan.description)}
                </p>

                <div className="mb-6">
                  <span className="text-4xl font-bold text-[#1A1A1A]">€{plan.price}</span>
                  <span className="text-[#6B7280] text-sm">{t(translations.pricing.monthly)}</span>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {(t(plan.features) as unknown as string[]).map((feature, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm text-[#1A1A1A]">
                      <span className="text-[#F59E0B] mt-0.5 flex-shrink-0">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`block text-center py-3 px-6 rounded-full font-semibold transition-all ${
                    plan.popular
                      ? "bg-gradient-to-r from-[#F59E0B] to-[#EF4444] text-white hover:shadow-lg hover:shadow-orange-200"
                      : "border-2 border-[#E5E7EB] text-[#1A1A1A] hover:border-[#F59E0B] hover:text-[#F59E0B]"
                  }`}
                >
                  {t(translations.pricing.cta)}
                </a>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
