"use client";

import { useLang } from "@/context/LanguageContext";
import { translations } from "@/lib/i18n";
import ScrollReveal from "./ScrollReveal";

export default function Hero() {
  const { t } = useLang();

  return (
    <section className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] blob-peach rounded-full -translate-y-1/4 translate-x-1/4 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] blob-orange rounded-full translate-y-1/3 -translate-x-1/4 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: text */}
          <ScrollReveal>
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1A1A1A] leading-tight tracking-tight">
                {t(translations.hero.headline)}
              </h1>
              <p className="mt-6 text-lg text-[#6B7280] leading-relaxed max-w-lg">
                {t(translations.hero.subheadline)}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href="#contact" className="btn-warm">
                  {t(translations.hero.cta)}
                  <span>→</span>
                </a>
                <a href="#services" className="btn-ghost">
                  {t(translations.hero.ctaSecondary)}
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Right: decorative CSS shapes */}
          <ScrollReveal delay={200}>
            <div className="relative h-80 md:h-[420px]">
              {/* Main circle */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-br from-[#FEF3C7] via-[#FBBF24] to-[#F59E0B] opacity-30" />
              {/* Floating card 1 */}
              <div className="absolute top-8 right-4 md:right-8 w-48 h-28 bg-white rounded-2xl shadow-lg p-4 transform rotate-3">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#F59E0B] to-[#EF4444] flex items-center justify-center text-white text-sm">💬</div>
                  <div className="text-xs font-semibold text-[#1A1A1A]">AI Chatbot</div>
                </div>
                <div className="space-y-1.5">
                  <div className="h-2 bg-[#F3F4F6] rounded-full w-full" />
                  <div className="h-2 bg-[#F3F4F6] rounded-full w-3/4" />
                </div>
              </div>
              {/* Floating card 2 */}
              <div className="absolute bottom-12 left-0 md:left-4 w-44 h-24 bg-white rounded-2xl shadow-lg p-4 transform -rotate-2">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-xs">✅</div>
                  <div className="text-xs font-semibold text-[#1A1A1A]">+35%</div>
                </div>
                <div className="text-[10px] text-[#6B7280]">Bookings this month</div>
                <div className="mt-1 flex gap-0.5">
                  {[40, 55, 35, 65, 80, 70, 90].map((h, i) => (
                    <div key={i} className="flex-1 bg-gradient-to-t from-[#F59E0B] to-[#FBBF24] rounded-sm" style={{ height: `${h * 0.35}px` }} />
                  ))}
                </div>
              </div>
              {/* Floating card 3 */}
              <div className="absolute top-1/2 right-0 w-36 h-20 bg-white rounded-2xl shadow-lg p-3 transform rotate-1">
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="text-lg">⭐</span>
                  <span className="text-sm font-bold text-[#1A1A1A]">4.9</span>
                </div>
                <div className="text-[10px] text-[#6B7280]">Guest satisfaction</div>
              </div>
              {/* Small decorative circles */}
              <div className="absolute top-4 left-12 w-12 h-12 rounded-full bg-[#FEE2E2] opacity-60" />
              <div className="absolute bottom-4 right-16 w-8 h-8 rounded-full bg-[#FEF3C7] opacity-80" />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
