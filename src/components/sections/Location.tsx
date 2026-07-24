"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { location } from "@/data/translations";
import { FadeLeft } from "@/components/animations/FadeLeft";
import { FadeRight } from "@/components/animations/FadeRight";
import { FadeUp } from "@/components/animations/FadeUp";
import { FiMapPin, FiClock, FiPhone, FiMessageCircle } from "react-icons/fi";

export default function LocationSection() {
  const { t } = useLanguage();

  return (
    <section id="visit" className="bg-cream-dark px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <FadeUp className="mb-16 text-center">
          <span className="mb-4 block font-[family-name:var(--font-manrope)] text-xs font-semibold uppercase tracking-[0.2em] text-espresso">
            {t(location.label)}
          </span>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-semibold text-text-main md:text-4xl">
            {t(location.headline)}
          </h2>
        </FadeUp>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <FadeLeft>
            <div className="aspect-[4/3] overflow-hidden rounded-sm lg:aspect-auto lg:h-full">
              <iframe
                src={location.mapsUrl}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "400px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Samanko Coffee Roasters Location"
              />
            </div>
          </FadeLeft>

          <FadeRight>
            <div className="flex flex-col gap-8">
              <div className="flex items-start gap-4">
                <FiMapPin className="mt-1 h-5 w-5 shrink-0 text-espresso" />
                <div>
                  <h4 className="mb-1 font-[family-name:var(--font-manrope)] text-sm font-semibold uppercase tracking-wider text-text-main">
                    {t(location.addressLabel)}
                  </h4>
                  <p className="text-sm leading-relaxed text-text-main/70">
                    {t(location.address)}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <FiClock className="mt-1 h-5 w-5 shrink-0 text-espresso" />
                <div>
                  <h4 className="mb-1 font-[family-name:var(--font-manrope)] text-sm font-semibold uppercase tracking-wider text-text-main">
                    {t(location.hoursLabel)}
                  </h4>
                  <p className="text-sm leading-relaxed text-text-main/70">
                    {t(location.hours)}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <FiPhone className="mt-1 h-5 w-5 shrink-0 text-espresso" />
                <div>
                  <h4 className="mb-1 font-[family-name:var(--font-manrope)] text-sm font-semibold uppercase tracking-wider text-text-main">
                    {t(location.phoneLabel)}
                  </h4>
                  <a
                    href={`tel:${location.phone}`}
                    className="text-sm text-text-main/70 transition-colors hover:text-espresso"
                  >
                    {location.phone}
                  </a>
                </div>
              </div>

              <div className="section-divider" />

              <a
                href={`https://wa.me/${location.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-espresso px-8 py-3.5 font-[family-name:var(--font-manrope)] text-sm font-semibold text-cream transition-all hover:bg-crema hover:text-dark-roast"
              >
                <FiMessageCircle className="h-4 w-4" />
                {t(location.cta)}
              </a>
            </div>
          </FadeRight>
        </div>
      </div>
    </section>
  );
}
