"use client";

import { useState } from "react";
import { useLang } from "@/context/LanguageContext";
import { translations } from "@/lib/i18n";
import ScrollReveal from "./ScrollReveal";

export default function FAQ() {
  const { t } = useLang();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 md:py-28">
      <div className="max-w-3xl mx-auto px-6">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[#1A1A1A] mb-16">
            {t(translations.faq.headline)}
          </h2>
        </ScrollReveal>

        <div className="space-y-3">
          {translations.faq.items.map((item, i) => (
            <ScrollReveal key={i} delay={i * 50}>
              <div className="bg-white rounded-2xl border border-[#E5E7EB] overflow-hidden">
                <button
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4"
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                >
                  <span className="font-semibold text-[#1A1A1A] text-sm md:text-base">
                    {t(item.question)}
                  </span>
                  <span
                    className={`text-[#6B7280] text-xl transition-transform duration-300 flex-shrink-0 ${
                      openIndex === i ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                <div
                  className={`faq-answer ${openIndex === i ? "open" : ""}`}
                  style={{ paddingBottom: openIndex === i ? "20px" : "0" }}
                >
                  <p className="px-6 text-sm text-[#6B7280] leading-relaxed">
                    {t(item.answer)}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
