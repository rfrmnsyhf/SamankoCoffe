"use client";

import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import { instagram } from "@/data/translations";
import { FadeUp } from "@/components/animations/FadeUp";
import { FiInstagram } from "react-icons/fi";

export default function InstagramFeed() {
  const { t } = useLanguage();

  return (
    <section id="instagram" className="bg-cream py-32 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <FadeUp className="mb-12 text-center">
          <span className="mb-4 block font-[family-name:var(--font-manrope)] text-xs font-semibold uppercase tracking-[0.2em] text-espresso">
            {t(instagram.label)}
          </span>
          <a
            href="https://instagram.com/samanko.roasters"
            target="_blank"
            rel="noopener noreferrer"
            className="font-[family-name:var(--font-heading)] text-2xl font-semibold tracking-tight text-text-main transition-colors hover:text-espresso md:text-3xl"
          >
            {instagram.handle}
          </a>
        </FadeUp>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-6">
          {instagram.images.map((img, i) => (
            <FadeUp key={i} delay={i * 0.05}>
              <a
                href={img.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open Instagram post: ${img.alt}`}
                className="group relative block aspect-square overflow-hidden rounded-3xl"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={400}
                  height={400}
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                  className="h-full w-full object-cover transition-all duration-500 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-roast/70 via-dark-roast/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <FiInstagram className="h-6 w-6 text-cream" />
                  <span className="font-[family-name:var(--font-manrope)] text-[10px] font-semibold uppercase tracking-wider text-cream">
                    {img.category}
                  </span>
                  <span className="font-[family-name:var(--font-manrope)] text-[9px] text-cream/70">
                    View on Instagram &rarr;
                  </span>
                </div>
              </a>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
