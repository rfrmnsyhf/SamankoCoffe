"use client";

import { useState, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { common } from "@/data/translations";
import { FadeUp } from "@/components/animations/FadeUp";

const navLinks = [
  { label: { id: "Beranda", en: "Home" }, href: "#hero" },
  { label: { id: "Menu", en: "Menu" }, href: "#signature-coffee" },
  { label: { id: "Galeri", en: "Gallery" }, href: "#gallery" },
  { label: { id: "Kunjungi", en: "Visit" }, href: "#visit" },
];

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-dark-roast/95 backdrop-blur-md shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <a
            href="#hero"
            className="font-[family-name:var(--font-heading)] text-2xl font-semibold tracking-wider text-cream"
          >
            SAMANKO
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-[family-name:var(--font-manrope)] text-sm font-semibold uppercase tracking-widest text-cream/80 transition-colors hover:text-cream"
              >
                {t(link.label)}
              </a>
            ))}

            <div
              className="flex items-center gap-1 rounded-full border border-cream/20 px-1 py-0.5"
              role="group"
              aria-label="Language selector"
            >
              <button
                onClick={() => setLang("id")}
                aria-pressed={lang === "id"}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                  lang === "id"
                    ? "bg-cream text-dark-roast"
                    : "text-cream/60 hover:text-cream"
                }`}
              >
                ID
              </button>
              <button
                onClick={() => setLang("en")}
                aria-pressed={lang === "en"}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                  lang === "en"
                    ? "bg-cream text-dark-roast"
                    : "text-cream/60 hover:text-cream"
                }`}
              >
                EN
              </button>
            </div>

            <a
              href="#visit"
              className="rounded-full bg-espresso px-5 py-2 text-sm font-semibold text-cream transition-all hover:bg-crema hover:text-dark-roast"
            >
              {t(common.visitUs)}
            </a>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex flex-col gap-1.5 md:hidden"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            <span
              className={`block h-0.5 w-6 bg-cream transition-transform duration-300 ${
                mobileOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-6 bg-cream transition-opacity duration-300 ${
                mobileOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-6 bg-cream transition-transform duration-300 ${
                mobileOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 bg-dark-roast/98"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          onClick={() => setMobileOpen(false)}
        >
          {navLinks.map((link, i) => (
            <FadeUp key={link.href} delay={i * 0.08}>
              <a
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block py-3 text-center font-[family-name:var(--font-heading)] text-3xl font-semibold text-cream transition-colors hover:text-crema"
              >
                {t(link.label)}
              </a>
            </FadeUp>
          ))}

          <FadeUp delay={navLinks.length * 0.08}>
            <div
              className="flex items-center gap-2 rounded-full border border-cream/20 px-2 py-1"
              role="group"
              aria-label="Language selector"
            >
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLang("id");
                }}
                aria-pressed={lang === "id"}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-all ${
                  lang === "id"
                    ? "bg-cream text-dark-roast"
                    : "text-cream/60"
                }`}
              >
                ID
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLang("en");
                }}
                aria-pressed={lang === "en"}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-all ${
                  lang === "en"
                    ? "bg-cream text-dark-roast"
                    : "text-cream/60"
                }`}
              >
                EN
              </button>
            </div>
          </FadeUp>
        </div>
      )}
    </>
  );
}
