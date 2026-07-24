"use client";

import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import { story } from "@/data/translations";
import { FadeUp } from "@/components/animations/FadeUp";

export default function Story() {
  const { t } = useLanguage();

  return (
    <section id="story" className="bg-cream py-32 md:py-36">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
        <FadeUp>
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
            <Image
              src="https://placehold.co/800x1000/F7F3EE/8B5E3C?text=Coffee+Roasting"
              alt="Coffee roasting process"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </FadeUp>

        <FadeUp delay={0.1}>
          <div className="flex flex-col gap-6">
            <span className="font-[family-name:var(--font-manrope)] text-xs font-semibold uppercase tracking-[0.2em] text-espresso">
              {t(story.label)}
            </span>
            <h2 className="max-w-lg font-[family-name:var(--font-heading)] text-3xl font-semibold leading-snug tracking-tight text-text-main md:text-4xl">
              {t(story.headline)}
            </h2>
            <div className="h-px w-16 bg-crema" />
            <p className="max-w-xl text-base leading-relaxed text-text-main/70 md:text-lg">
              {t(story.body)}
            </p>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
