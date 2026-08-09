"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { testimonials } from "@/data/translations";
import { FadeUp } from "@/components/animations/FadeUp";

function StarIcon() {
  return (
    <svg
      className="h-4 w-4 text-crema"
      fill="currentColor"
      viewBox="0 0 20 20"
      aria-hidden="true"
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

export default function Testimonials() {
  const { t } = useLanguage();

  return (
    <section id="testimonials" className="bg-dark-roast px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <FadeUp className="mb-16 text-center">
          <span className="mb-4 block font-[family-name:var(--font-manrope)] text-xs font-semibold uppercase tracking-[0.2em] text-crema">
            {t(testimonials.label)}
          </span>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-semibold text-cream md:text-4xl">
            {t(testimonials.headline)}
          </h2>
        </FadeUp>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {testimonials.items.map((item, i) => (
            <FadeUp key={i} delay={i * 0.1}>
              <div className="flex h-full flex-col gap-5 rounded-sm border border-cream/10 p-8">
                <div className="flex gap-1">
                  {[...Array(item.rating)].map((_, j) => (
                    <StarIcon key={j} />
                  ))}
                </div>
                <blockquote className="font-[family-name:var(--font-heading)] text-lg leading-relaxed text-cream/85 italic">
                  &ldquo;{t(item.text)}&rdquo;
                </blockquote>
                <div className="mt-auto pt-4">
                  <span className="font-[family-name:var(--font-manrope)] text-sm font-semibold text-crema">
                    {item.name}
                  </span>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
