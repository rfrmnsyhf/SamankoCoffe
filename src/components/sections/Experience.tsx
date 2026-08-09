"use client";

import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import { experience } from "@/data/translations";
import { FadeLeft } from "@/components/animations/FadeLeft";
import { FadeRight } from "@/components/animations/FadeRight";
import { FadeUp } from "@/components/animations/FadeUp";

export default function Experience() {
  const { t } = useLanguage();

  return (
    <section id="experience" className="bg-cream-dark px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <FadeUp className="mb-20 text-center">
          <span className="mb-4 block font-[family-name:var(--font-manrope)] text-xs font-semibold uppercase tracking-[0.2em] text-espresso">
            {t(experience.label)}
          </span>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-semibold text-text-main md:text-4xl">
            {t(experience.headline)}
          </h2>
        </FadeUp>

        <div className="flex flex-col gap-24">
          {experience.items.map((item, i) => {
            const isReversed = i % 2 !== 0;
            const FadeImg = isReversed ? FadeRight : FadeLeft;

            return (
              <div
                key={i}
                className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20"
              >
                {isReversed ? (
                  <>
                    <FadeUp>
                      <div className="flex flex-col gap-5">
                        <span className="font-[family-name:var(--font-manrope)] text-xs font-semibold uppercase tracking-[0.2em] text-espresso">
                          {`0${i + 1}`}
                        </span>
                        <h3 className="font-[family-name:var(--font-heading)] text-2xl font-semibold text-text-main md:text-3xl">
                          {t(item.title)}
                        </h3>
                        <p className="text-base leading-relaxed text-text-main/70">
                          {t(item.desc)}
                        </p>
                      </div>
                    </FadeUp>
                    <FadeImg>
                      <div className="aspect-[4/3] overflow-hidden rounded-sm">
                        <Image
                          src={item.image}
                          alt={t(item.title)}
                          width={800}
                          height={600}
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </FadeImg>
                  </>
                ) : (
                  <>
                    <FadeImg>
                      <div className="aspect-[4/3] overflow-hidden rounded-sm">
                        <Image
                          src={item.image}
                          alt={t(item.title)}
                          width={800}
                          height={600}
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </FadeImg>
                    <FadeUp>
                      <div className="flex flex-col gap-5">
                        <span className="font-[family-name:var(--font-manrope)] text-xs font-semibold uppercase tracking-[0.2em] text-espresso">
                          {`0${i + 1}`}
                        </span>
                        <h3 className="font-[family-name:var(--font-heading)] text-2xl font-semibold text-text-main md:text-3xl">
                          {t(item.title)}
                        </h3>
                        <p className="text-base leading-relaxed text-text-main/70">
                          {t(item.desc)}
                        </p>
                      </div>
                    </FadeUp>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
