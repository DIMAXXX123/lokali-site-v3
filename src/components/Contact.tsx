"use client";

import { useLang } from "@/context/LanguageContext";
import ScrollReveal from "./ScrollReveal";

const contactText = {
  headline: {
    cg: "Hajde da pričamo.",
    en: "Let\u2019s talk.",
    ru: "Давайте поговорим.",
  },
  subheadline: {
    cg: "Popunite formu ili nam pišite direktno. Odgovaramo u roku od 2 sata.",
    en: "Fill out the form or message us directly. We reply within 2 hours.",
    ru: "Заполните форму или напишите нам напрямую. Отвечаем в течение 2 часов.",
  },
  name: { cg: "Ime i prezime", en: "Full name", ru: "Имя и фамилия" },
  email: { cg: "Email", en: "Email", ru: "Email" },
  phone: { cg: "Telefon (opciono)", en: "Phone (optional)", ru: "Телефон (необязательно)" },
  businessType: { cg: "Tip biznisa", en: "Business type", ru: "Тип бизнеса" },
  businessOptions: {
    cg: ["Restoran", "Hotel", "Apartmani", "Kafić", "Drugo"],
    en: ["Restaurant", "Hotel", "Apartments", "Café", "Other"],
    ru: ["Ресторан", "Отель", "Апартаменты", "Кафе", "Другое"],
  },
  message: { cg: "Poruka", en: "Message", ru: "Сообщение" },
  submit: { cg: "Pošalji upit", en: "Send inquiry", ru: "Отправить заявку" },
};

export default function Contact() {
  const { t } = useLang();

  return (
    <section id="contact" className="py-20 md:py-28 bg-[#F3F4F6]">
      <div className="max-w-2xl mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-4">
              {t(contactText.headline)}
            </h2>
            <p className="text-lg text-[#6B7280]">
              {t(contactText.subheadline)}
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <form
            className="bg-white rounded-2xl p-8 shadow-lg space-y-5"
            onSubmit={(e) => e.preventDefault()}
          >
            <div>
              <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                {t(contactText.name)}
              </label>
              <input
                type="text"
                className="w-full px-4 py-3 rounded-xl border border-[#E5E7EB] bg-[#FAFAF9] text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/30 focus:border-[#F59E0B] transition-all text-sm"
              />
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                  {t(contactText.email)}
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 rounded-xl border border-[#E5E7EB] bg-[#FAFAF9] text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/30 focus:border-[#F59E0B] transition-all text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                  {t(contactText.phone)}
                </label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 rounded-xl border border-[#E5E7EB] bg-[#FAFAF9] text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/30 focus:border-[#F59E0B] transition-all text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                {t(contactText.businessType)}
              </label>
              <select className="w-full px-4 py-3 rounded-xl border border-[#E5E7EB] bg-[#FAFAF9] text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/30 focus:border-[#F59E0B] transition-all text-sm">
                {(t(contactText.businessOptions) as unknown as string[]).map((opt, i) => (
                  <option key={i}>{opt}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                {t(contactText.message)}
              </label>
              <textarea
                rows={4}
                className="w-full px-4 py-3 rounded-xl border border-[#E5E7EB] bg-[#FAFAF9] text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/30 focus:border-[#F59E0B] transition-all text-sm resize-none"
              />
            </div>
            <button type="submit" className="btn-warm w-full justify-center">
              {t(contactText.submit)}
              <span>→</span>
            </button>
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
}
