"use client";

import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import { FadeUp } from "@/components/animations/FadeUp";
import type { MenuSection } from "@/data/translations";

export default function ComfortFood({ section }: { section: MenuSection }) {
  const { t } = useLanguage();

  if (!section) return null;

  const hero = section.items.find((i) => i.featured);
  const others = section.items.filter((i) => !i.featured);

  if (!hero) return null;

  return (
    <section id="food" className="bg-cream py-32 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <FadeUp className="mb-20 max-w-2xl">
          <span className="mb-4 block font-[family-name:var(--font-manrope)] text-xs font-semibold uppercase tracking-[0.2em] text-espresso">
            {t(section.label)}
          </span>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-semibold leading-snug tracking-tight text-text-main md:text-4xl">
            {t(section.headline)}
          </h2>
        </FadeUp>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <FadeUp className="lg:col-span-8">
            <div className="group overflow-hidden rounded-3xl bg-cream-dark transition-all duration-500 hover:shadow-lg">
              <div className="aspect-[16/10] overflow-hidden">
                <Image
                  src={hero.image}
                  alt={t(hero.name)}
                  width={800}
                  height={500}
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  unoptimized={typeof hero.image === "string"}
                  className="h-full w-full object-cover transition-all duration-500 group-hover:scale-[1.02] group-hover:brightness-105"
                />
              </div>
              <div className="p-6">
                {hero.badge && (
                  <span className="mb-2 inline-block rounded-full bg-espresso/10 px-3 py-1 font-[family-name:var(--font-manrope)] text-[10px] font-semibold uppercase tracking-wider text-espresso">
                    {t(hero.badge)}
                  </span>
                )}
                <h3 className="mb-1 font-[family-name:var(--font-heading)] text-xl font-semibold tracking-tight text-text-main md:text-2xl">
                  {t(hero.name)}
                </h3>
                <p className="max-w-lg text-sm leading-relaxed text-text-main/60">
                  {t(hero.desc)}
                </p>
              </div>
            </div>
          </FadeUp>

          <FadeUp className="flex flex-col gap-6 lg:col-span-4" delay={0.1}>
            {others.slice(0, 2).map((item) => (
              <div
                key={item.name.en}
                className="group overflow-hidden rounded-3xl bg-cream-dark transition-all duration-500 hover:shadow-lg"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={t(item.name)}
                    width={600}
                    height={450}
                    sizes="(max-width: 1024px) 50vw, 33vw"
                    unoptimized={typeof item.image === "string"}
                    className="h-full w-full object-cover transition-all duration-500 group-hover:scale-[1.02] group-hover:brightness-105"
                  />
                </div>
                <div className="p-5">
                  <h4 className="font-[family-name:var(--font-heading)] text-lg font-semibold tracking-tight text-text-main">
                    {t(item.name)}
                  </h4>
                  <p className="max-w-sm text-sm leading-relaxed text-text-main/60">
                    {t(item.desc)}
                  </p>
                </div>
              </div>
            ))}
          </FadeUp>

          {others[2] && (
            <FadeUp className="lg:col-span-6" delay={0.2}>
              <div className="group overflow-hidden rounded-3xl bg-cream-dark transition-all duration-500 hover:shadow-lg">
                <div className="aspect-[4/3] overflow-hidden">
                  <Image
                    src={others[2].image}
                    alt={t(others[2].name)}
                    width={600}
                    height={450}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    unoptimized={typeof others[2].image === "string"}
                    className="h-full w-full object-cover transition-all duration-500 group-hover:scale-[1.02] group-hover:brightness-105"
                  />
                </div>
                <div className="p-5">
                  <h4 className="font-[family-name:var(--font-heading)] text-lg font-semibold tracking-tight text-text-main">
                    {t(others[2].name)}
                  </h4>
                  <p className="max-w-sm text-sm leading-relaxed text-text-main/60">
                    {t(others[2].desc)}
                  </p>
                </div>
              </div>
            </FadeUp>
          )}
        </div>
      </div>
    </section>
  );
}
