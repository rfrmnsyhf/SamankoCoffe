"use client";

import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import { gallery } from "@/data/translations";
import { FadeUp } from "@/components/animations/FadeUp";

export default function Gallery() {
  const { t } = useLanguage();

  return (
    <section id="gallery" className="bg-cream py-32 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <FadeUp className="mb-16 max-w-2xl">
          <span className="mb-4 block font-[family-name:var(--font-manrope)] text-xs font-semibold uppercase tracking-[0.2em] text-espresso">
            {t(gallery.label)}
          </span>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-semibold leading-snug tracking-tight text-text-main md:text-4xl">
            {t(gallery.headline)}
          </h2>
        </FadeUp>

        <div className="masonry-grid">
          {gallery.images.map((img, i) => (
            <div key={i} className="masonry-item">
              <div className="group overflow-hidden rounded-3xl">
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={600}
                  height={800}
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="w-full object-cover transition-all duration-500 group-hover:scale-[1.02] group-hover:brightness-105"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
