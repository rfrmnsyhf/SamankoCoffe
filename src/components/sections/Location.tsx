"use client";

import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { location } from "@/data/translations";
import type { Branch } from "@/data/translations";
import { FadeUp } from "@/components/animations/FadeUp";
import { FiMapPin, FiClock, FiMessageCircle } from "react-icons/fi";

const defaultBranch =
  location.branches.find((b) => b.featured) ?? location.branches[0];

export default function LocationSection() {
  const { t } = useLanguage();
  const [selectedBranch, setSelectedBranch] = useState<Branch>(defaultBranch);
  const [mapVisible, setMapVisible] = useState(true);

  const handleBranchChange = (branch: Branch) => {
    if (branch.id === selectedBranch.id) return;
    setMapVisible(false);
    setTimeout(() => {
      setSelectedBranch(branch);
      setMapVisible(true);
    }, 200);
  };

  return (
    <section id="visit" className="bg-cream-dark py-32 md:py-36">
      <div className="mx-auto max-w-7xl px-6">

        <FadeUp className="mb-20 max-w-2xl text-center" delay={0}>
          <span className="mb-4 block font-[family-name:var(--font-manrope)] text-xs font-semibold uppercase tracking-[0.2em] text-espresso">
            {t(location.label)}
          </span>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-semibold leading-snug tracking-tight text-text-main md:text-4xl">
            {t(location.headline)}
          </h2>
        </FadeUp>

        <FadeUp className="mb-12" delay={0.08}>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {location.branches.map((branch) => (
              <button
                key={branch.id}
                type="button"
                onClick={() => handleBranchChange(branch)}
                className={`group overflow-hidden rounded-3xl p-6 text-left transition-all duration-300 ${
                  selectedBranch.id === branch.id
                    ? "bg-espresso/5 ring-2 ring-espresso shadow-lg"
                    : "bg-cream hover:shadow-md"
                }`}
              >
                <div className="mb-3 flex items-center gap-3">
                  <FiMapPin className="h-5 w-5 text-espresso" />
                  <div>
                    <h3 className="font-[family-name:var(--font-heading)] text-lg font-semibold tracking-tight text-text-main">
                      {t(branch.subtitle)}
                    </h3>
                    <span className="font-[family-name:var(--font-manrope)] text-[10px] font-semibold uppercase tracking-wider text-espresso/60">
                      {t(branch.branchLabel)}
                    </span>
                  </div>
                  {selectedBranch.id === branch.id && (
                    <span className="ml-auto rounded-full bg-espresso/10 px-3 py-0.5 font-[family-name:var(--font-manrope)] text-[10px] font-semibold uppercase tracking-wider text-espresso">
                      Currently Viewing
                    </span>
                  )}
                </div>

                <p className="mb-2 text-sm leading-relaxed text-text-main/70">
                  {t(branch.address)}
                </p>

                <div className="mb-4 flex items-center gap-2">
                  <FiClock className="h-4 w-4 text-text-main/50" />
                  <span className="text-sm text-text-main/70">
                    {t(branch.hours)}
                  </span>
                </div>

                <a
                  href={branch.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-espresso px-5 py-2 font-[family-name:var(--font-manrope)] text-xs font-semibold text-espresso transition-all hover:bg-espresso hover:text-cream"
                >
                  <FiMapPin className="h-3 w-3" />
                  Open Maps
                </a>
              </button>
            ))}
          </div>
        </FadeUp>

        <FadeUp delay={0.16}>
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl bg-cream">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex flex-col items-center gap-3 text-text-main/30">
                <FiMapPin className="h-8 w-8" />
                <span className="font-[family-name:var(--font-manrope)] text-xs">
                  Loading map...
                </span>
              </div>
            </div>
            <iframe
              src={selectedBranch.mapsEmbed}
              className={`absolute inset-0 h-full w-full rounded-3xl transition-opacity duration-200 ${
                mapVisible ? "opacity-100" : "opacity-0"
              }`}
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`Samanko Coffee - ${t(selectedBranch.subtitle)}`}
            />
          </div>
        </FadeUp>

        <FadeUp className="mt-10 text-center" delay={0.24}>
          <a
            href={`https://wa.me/${location.branches[0].whatsapp}?text=${encodeURIComponent("Halo, saya ingin reservasi di Samanko Coffee Roasters.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-espresso px-8 py-3.5 font-[family-name:var(--font-manrope)] text-sm font-semibold text-cream transition-all hover:bg-crema hover:text-dark-roast"
          >
            <FiMessageCircle className="h-4 w-4" />
            {t(location.cta)}
          </a>
        </FadeUp>

      </div>
    </section>
  );
}
