"use client";

import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import { FadeUp } from "@/components/animations/FadeUp";
import type { MenuSection } from "@/data/translations";

export default function SignatureCoffee({ section }: { section: MenuSection }) {
  const { t } = useLanguage();

  if (!section) return null;

  const hero = section.items.find((i) => i.featured);
  const others = section.items.filter((i) => !i.featured);

  if (!hero) return null;

  return (
    <section
      id="signature-coffee"
      className="bg-dark-roast py-32 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-6">
        <FadeUp className="mb-20 max-w-2xl">
          <span className="mb-4 block font-[family-name:var(--font-manrope)] text-xs font-semibold uppercase tracking-[0.2em] text-crema">
            {t(section.label)}
          </span>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-semibold leading-snug tracking-tight text-cream md:text-4xl">
            {t(section.headline)}
          </h2>
        </FadeUp>

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <FadeUp className="lg:col-span-7">
            <div className="group relative aspect-[3/4] overflow-hidden rounded-3xl">
              <Image
                src={hero.image}
                alt={t(hero.name)}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-all duration-500 group-hover:scale-[1.02] group-hover:brightness-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-roast/80 via-dark-roast/10 to-transparent" />
              {hero.badge && (
                <span className="absolute top-6 left-6 rounded-full bg-crema/90 px-4 py-1.5 font-[family-name:var(--font-manrope)] text-xs font-semibold uppercase tracking-wider text-dark-roast">
                  {t(hero.badge)}
                </span>
              )}
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="mb-2 font-[family-name:var(--font-heading)] text-2xl font-semibold tracking-tight text-cream md:text-3xl">
                  {t(hero.name)}
                </h3>
                <p className="max-w-md text-sm leading-relaxed text-cream/70">
                  {t(hero.desc)}
                </p>
              </div>
            </div>
          </FadeUp>

          <FadeUp className="lg:col-span-5" delay={0.15}>
            <div className="flex flex-col gap-6">
              {others.map((item) => (
                <div
                  key={item.name.en}
                  className="group flex items-center gap-5"
                >
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-3xl">
                    <Image
                      src={item.image}
                      alt={t(item.name)}
                      fill
                      sizes="96px"
                      className="object-cover transition-all duration-500 group-hover:scale-[1.02] group-hover:brightness-105"
                    />
                  </div>
                  <div className="max-w-xs">
                    <h4 className="mb-1 font-[family-name:var(--font-heading)] text-lg font-semibold tracking-tight text-cream">
                      {t(item.name)}
                    </h4>
                    <p className="text-sm leading-relaxed text-cream/60">
                      {t(item.desc)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
