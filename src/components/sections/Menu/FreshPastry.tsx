"use client";

import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import { FadeUp } from "@/components/animations/FadeUp";
import type { MenuSection } from "@/data/translations";

export default function FreshPastry({ section }: { section: MenuSection }) {
  const { t } = useLanguage();

  if (!section) return null;

  return (
    <section id="pastry" className="bg-cream py-32 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <FadeUp className="mb-20 max-w-2xl">
          <span className="mb-4 block font-[family-name:var(--font-manrope)] text-xs font-semibold uppercase tracking-[0.2em] text-espresso">
            {t(section.label)}
          </span>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-semibold leading-snug tracking-tight text-text-main md:text-4xl">
            {t(section.headline)}
          </h2>
        </FadeUp>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {section.items.map((item, i) => (
            <FadeUp key={item.name.en} delay={i * 0.08}>
              <div className="group overflow-hidden rounded-3xl bg-cream-dark transition-all duration-500 hover:shadow-lg">
                <div className="aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={t(item.name)}
                    width={600}
                    height={450}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    unoptimized={typeof item.image === "string"}
                    className="h-full w-full object-cover transition-all duration-500 group-hover:scale-[1.02] group-hover:brightness-105"
                  />
                </div>
                <div className="p-6">
                  {item.badge && (
                    <span className="mb-2 inline-block rounded-full bg-espresso/10 px-3 py-1 font-[family-name:var(--font-manrope)] text-[10px] font-semibold uppercase tracking-wider text-espresso">
                      {t(item.badge)}
                    </span>
                  )}
                  <h3 className="mb-1 font-[family-name:var(--font-heading)] text-xl font-semibold tracking-tight text-text-main">
                    {t(item.name)}
                  </h3>
                  <p className="text-sm leading-relaxed text-text-main/60">
                    {t(item.desc)}
                  </p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
