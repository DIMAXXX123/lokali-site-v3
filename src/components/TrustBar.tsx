"use client";

import { useLang } from "@/context/LanguageContext";
import { translations } from "@/lib/i18n";

const partners = ["Konoba Stari Grad", "Porto", "Café Mediteran", "Hotel Riviera Bar"];

export default function TrustBar() {
  const { t } = useLang();

  return (
    <section className="py-8 bg-[#F3F4F6]">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-xs text-[#9CA3AF] text-center uppercase tracking-widest mb-6 font-medium">
          {t(translations.trustBar.label)}
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          {partners.map((name) => (
            <span
              key={name}
              className="text-lg md:text-xl font-semibold text-[#9CA3AF] hover:text-[#6B7280] transition-colors whitespace-nowrap"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
