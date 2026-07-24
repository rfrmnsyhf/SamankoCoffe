"use client";

import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import { philosophy } from "@/data/translations";
import { FadeUp } from "@/components/animations/FadeUp";

export default function Philosophy() {
  const { t } = useLanguage();

  return (
    <section id="philosophy" className="bg-cream-dark py-32 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <FadeUp className="mb-16 max-w-2xl text-center">
          <span className="mb-4 block font-[family-name:var(--font-manrope)] text-xs font-semibold uppercase tracking-[0.2em] text-espresso">
            {t(philosophy.label)}
          </span>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-semibold leading-snug tracking-tight text-text-main md:text-4xl">
            {t(philosophy.headline)}
          </h2>
        </FadeUp>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {philosophy.items.map((item, i) => (
            <FadeUp key={item.title.en} delay={i * 0.1}>
              <div className="group flex flex-col gap-4 overflow-hidden rounded-3xl bg-cream p-4 transition-all duration-500 hover:shadow-lg">
                <div className="relative aspect-square overflow-hidden rounded-2xl">
                  <Image
                    src={item.image}
                    alt={t(item.title)}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-all duration-500 group-hover:scale-[1.02] group-hover:brightness-105"
                  />
                </div>
                <h3 className="font-[family-name:var(--font-heading)] text-xl font-semibold tracking-tight text-text-main">
                  {t(item.title)}
                </h3>
                <p className="text-sm leading-relaxed text-text-main/60">
                  {t(item.desc)}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
