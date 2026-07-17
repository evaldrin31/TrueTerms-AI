"use client";

import { createContext, useContext, ReactNode, useState } from "react";

// Import translation resources
import en from "../locales/en.json";
import ta from "../locales/ta.json";
import hi from "../locales/hi.json";
import te from "../locales/te.json";
import ml from "../locales/ml.json";
import kn from "../locales/kn.json";

const translations: Record<string, Record<string, string>> = { en, ta, hi, te, ml, kn };

export type Locale = keyof typeof translations;

type TranslationContextType = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
};

const TranslationContext = createContext<TranslationContextType>({
  locale: "en",
  setLocale: () => {},
  t: (key) => key,
});



export const I18nProvider = ({ children }: { children: ReactNode }) => {
  const [locale, setLocale] = useState<Locale>("en");
  const t = (key: string) => {
    const translation = translations[locale]?.[key];
    if (translation) return translation as string;
    // fallback to English
    return (translations["en"]?.[key] as string) ?? key;
  };
  return (
    <TranslationContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </TranslationContext.Provider>
  );
};

export const useTranslation = () => useContext(TranslationContext);
