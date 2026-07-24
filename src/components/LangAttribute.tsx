"use client";

import { useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

export function LangAttribute() {
  const { lang } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return null;
}
