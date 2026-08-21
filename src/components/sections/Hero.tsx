"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { hero } from "@/data/translations";

export default function Hero() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="hero"
      ref={ref}
      className="relative flex h-screen items-center justify-center overflow-hidden"
    >
      {/* Animated background (replace with <video> when assets ready) */}
      <motion.div style={{ y }} className="absolute inset-0">
        <div className="hero-animated-bg h-full w-full" />
      </motion.div>

      {/* Gradient overlay */}
      <div className="hero-gradient absolute inset-0" />

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 mx-auto max-w-4xl px-6 text-center"
      >
        <h1 className="mb-6 whitespace-pre-line font-[family-name:var(--font-heading)] text-5xl font-semibold leading-tight text-cream md:text-7xl">
          {t(hero.headline)}
        </h1>

        <p className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-cream/75 md:text-lg">
          {t(hero.subhead)}
        </p>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#signature-coffee"
            className="rounded-full bg-espresso px-8 py-3.5 font-[family-name:var(--font-manrope)] text-sm font-semibold text-cream transition-all hover:bg-crema hover:text-dark-roast"
          >
            {t(hero.cta1)}
          </a>
          <a
            href="#visit"
            className="rounded-full border border-cream/30 px-8 py-3.5 font-[family-name:var(--font-manrope)] text-sm font-semibold text-cream transition-all hover:border-cream hover:bg-cream/10"
          >
            {t(hero.cta2)}
          </a>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="h-10 w-6 rounded-full border-2 border-cream/40 p-1"
        >
          <div className="mx-auto h-2 w-1 rounded-full bg-cream/60" />
        </motion.div>
      </div>
    </section>
  );
}
