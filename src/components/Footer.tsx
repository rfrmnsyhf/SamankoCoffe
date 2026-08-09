"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { footer, location } from "@/data/translations";
import { FiInstagram, FiMessageCircle, FiMapPin } from "react-icons/fi";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-dark-roast px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          <div>
            <h3 className="mb-3 font-[family-name:var(--font-heading)] text-2xl font-semibold text-cream">
              SAMANKO
            </h3>
            <p className="font-[family-name:var(--font-heading)] text-sm italic text-crema">
              {t(footer.tagline)}
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-[family-name:var(--font-manrope)] text-xs font-semibold uppercase tracking-[0.2em] text-cream/50">
              {t(footer.navLabel)}
            </h4>
            <ul className="flex flex-col gap-3">
              {footer.nav.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-[family-name:var(--font-manrope)] text-sm text-cream/70 transition-colors hover:text-cream"
                  >
                    {t(link.label)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-[family-name:var(--font-manrope)] text-xs font-semibold uppercase tracking-[0.2em] text-cream/50">
              {t(footer.socialLabel)}
            </h4>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/samanko.roasters"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream/60 transition-all hover:border-cream hover:text-cream"
                aria-label="Instagram"
              >
                <FiInstagram className="h-4 w-4" />
              </a>
              <a
                href={`https://wa.me/${location.branches[0].whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream/60 transition-all hover:border-cream hover:text-cream"
                aria-label="WhatsApp"
              >
                <FiMessageCircle className="h-4 w-4" />
              </a>
              <a
                href={location.branches[0].mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream/60 transition-all hover:border-cream hover:text-cream"
                aria-label="Google Maps"
              >
                <FiMapPin className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-cream/10 pt-8 text-center">
          <p className="text-xs text-cream/40">{t(footer.copyright)}</p>
        </div>
      </div>
    </footer>
  );
}
