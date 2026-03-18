"use client";

import { useLang } from "@/context/LanguageContext";
import { translations } from "@/lib/i18n";

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="bg-[#1A1A1A] text-white py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Column 1: Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-0.5 text-xl font-bold mb-4">
              Lokali
              <span className="w-2 h-2 rounded-full bg-[#F59E0B] inline-block ml-0.5 mb-3" />
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              {t(translations.footer.copy).replace("© 2025 Lokali. ", "")}
            </p>
          </div>

          {/* Column 2: Services */}
          <div>
            <h4 className="font-semibold text-sm mb-4">{t(translations.footer.services)}</h4>
            <ul className="space-y-2.5">
              <li><a href="#services" className="text-sm text-gray-400 hover:text-white transition-colors">{t(translations.footer.chatbot)}</a></li>
              <li><a href="#services" className="text-sm text-gray-400 hover:text-white transition-colors">{t(translations.footer.qrMenu)}</a></li>
              <li><a href="#services" className="text-sm text-gray-400 hover:text-white transition-colors">{t(translations.footer.booking)}</a></li>
              <li><a href="#services" className="text-sm text-gray-400 hover:text-white transition-colors">{t(translations.footer.socialAi)}</a></li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h4 className="font-semibold text-sm mb-4">{t(translations.footer.company)}</h4>
            <ul className="space-y-2.5">
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">{t(translations.footer.about)}</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">{t(translations.footer.blog)}</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">{t(translations.footer.careers)}</a></li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="font-semibold text-sm mb-4">{t(translations.footer.contact)}</h4>
            <ul className="space-y-2.5">
              <li className="text-sm text-gray-400">{translations.footer.email}</li>
              <li className="text-sm text-gray-400">{translations.footer.phone}</li>
              <li className="text-sm text-gray-400">{t(translations.footer.location)}</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-xs text-gray-500">{t(translations.footer.copy)}</p>
        </div>
      </div>
    </footer>
  );
}
