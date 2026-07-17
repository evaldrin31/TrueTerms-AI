"use client";

import { createContext, useContext, ReactNode, useState, useEffect, useCallback } from "react";

// Import all translation resources
import en from "../../messages/en.json";
import hi from "../../messages/hi.json";
import ta from "../../messages/ta.json";
import te from "../../messages/te.json";
import ml from "../../messages/ml.json";
import kn from "../../messages/kn.json";
import mr from "../../messages/mr.json";
import gu from "../../messages/gu.json";
import bn from "../../messages/bn.json";
import pa from "../../messages/pa.json";
import or from "../../messages/or.json";
import as from "../../messages/as.json";
import ur from "../../messages/ur.json";
import sa from "../../messages/sa.json";
import kok from "../../messages/kok.json";
import mni from "../../messages/mni.json";
import brx from "../../messages/brx.json";
import sat from "../../messages/sat.json";
import doi from "../../messages/doi.json";
import ks from "../../messages/ks.json";
import mai from "../../messages/mai.json";
import ne from "../../messages/ne.json";

// Define all supported locales
export const SUPPORTED_LOCALES = [
  "en", "hi", "ta", "te", "ml", "kn", "mr", "gu", "bn", "pa",
  "or", "as", "ur", "sa", "kok", "mni", "brx", "sat", "doi", "ks", "mai", "ne"
] as const;

export type Locale = typeof SUPPORTED_LOCALES[number];

// Locale metadata for language selector
export interface LocaleMetadata {
  code: Locale;
  name: string;
  nativeName: string;
  rtl: boolean;
  flag?: string;
}

export const LOCALE_METADATA: Record<Locale, LocaleMetadata> = {
  en: { code: "en", name: "English", nativeName: "English", rtl: false },
  hi: { code: "hi", name: "Hindi", nativeName: "हिन्दी", rtl: false },
  ta: { code: "ta", name: "Tamil", nativeName: "தமிழ்", rtl: false },
  te: { code: "te", name: "Telugu", nativeName: "తెలుగు", rtl: false },
  ml: { code: "ml", name: "Malayalam", nativeName: "മലയാളം", rtl: false },
  kn: { code: "kn", name: "Kannada", nativeName: "ಕನ್ನಡ", rtl: false },
  mr: { code: "mr", name: "Marathi", nativeName: "मराठी", rtl: false },
  gu: { code: "gu", name: "Gujarati", nativeName: "ગુજરાતી", rtl: false },
  bn: { code: "bn", name: "Bengali", nativeName: "বাংলা", rtl: false },
  pa: { code: "pa", name: "Punjabi", nativeName: "ਪੰਜਾਬੀ", rtl: false },
  or: { code: "or", name: "Odia", nativeName: "ଓଡ଼ିଆ", rtl: false },
  as: { code: "as", name: "Assamese", nativeName: "অসমীয়া", rtl: false },
  ur: { code: "ur", name: "Urdu", nativeName: "اردو", rtl: true },
  sa: { code: "sa", name: "Sanskrit", nativeName: "संस्कृत", rtl: false },
  kok: { code: "kok", name: "Konkani", nativeName: "कोंकणी", rtl: false },
  mni: { code: "mni", name: "Manipuri", nativeName: "মৈতৈলোন", rtl: false },
  brx: { code: "brx", name: "Bodo", nativeName: "बड़ो", rtl: false },
  sat: { code: "sat", name: "Santali", nativeName: "ᱥᱟᱱᱛᱟᱲᱤ", rtl: false },
  doi: { code: "doi", name: "Dogri", nativeName: "डोगरी", rtl: false },
  ks: { code: "ks", name: "Kashmiri", nativeName: "کٲشُر", rtl: true },
  mai: { code: "mai", name: "Maithili", nativeName: "मैथिली", rtl: false },
  ne: { code: "ne", name: "Nepali", nativeName: "नेपाली", rtl: false },
};

// Translation resources
const translations: Record<Locale, Record<string, unknown>> = {
  en, hi, ta, te, ml, kn, mr, gu, bn, pa, or, as, ur, sa, kok, mni, brx, sat, doi, ks, mai, ne,
};

// Default locale
export const DEFAULT_LOCALE: Locale = "en";

// Storage key
const LOCALE_STORAGE_KEY = "truetterms-locale";

// Type for translation values
export type TranslationValue = string | string[] | Record<string, unknown>;

// Translation context type
interface TranslationContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
  tn: (key: string, count: number, params?: Record<string, string | number>) => string;
  isRTL: boolean;
  localeMetadata: LocaleMetadata;
  formatCurrency: (amount: number) => string;
  formatNumber: (num: number) => string;
  formatDate: (date: Date | string) => string;
  formatRelativeTime: (date: Date | string) => string;
}

// Default context
const TranslationContext = createContext<TranslationContextType>({
  locale: DEFAULT_LOCALE,
  setLocale: () => {},
  t: (key) => key,
  tn: (key) => key,
  isRTL: false,
  localeMetadata: LOCALE_METADATA[DEFAULT_LOCALE],
  formatCurrency: (amount) => `₹ ${amount.toLocaleString("en-IN")}`,
  formatNumber: (num) => num.toLocaleString("en-IN"),
  formatDate: (date) => new Date(date).toLocaleDateString("en-IN"),
  formatRelativeTime: () => "",
});

// Get nested value from object using dot notation
function getNestedValue(obj: Record<string, unknown>, path: string): TranslationValue | undefined {
  const keys = path.split(".");
  let current: unknown = obj;
  
  for (const key of keys) {
    if (current === null || current === undefined) return undefined;
    if (typeof current !== "object") return undefined;
    current = (current as Record<string, unknown>)[key];
  }
  
  return current as TranslationValue;
}

// Replace parameters in string
function replaceParams(str: string, params?: Record<string, string | number>): string {
  if (!params) return str;
  
  return Object.entries(params).reduce((acc, [key, value]) => {
    return acc.replace(new RegExp(`{${key}}`, "g"), String(value));
  }, str);
}

// Detect browser language
function detectBrowserLocale(): Locale {
  if (typeof navigator === "undefined") return DEFAULT_LOCALE;
  
  const browserLang = navigator.language.split("-")[0].toLowerCase();
  
  // Map browser codes to our locale codes
  const localeMap: Record<string, Locale> = {
    "en": "en",
    "hi": "hi",
    "ta": "ta",
    "te": "te",
    "ml": "ml",
    "kn": "kn",
    "mr": "mr",
    "gu": "gu",
    "bn": "bn",
    "pa": "pa",
    "or": "or",
    "as": "as",
    "ur": "ur",
    "sa": "sa",
    "kok": "kok",
    "mni": "mni",
    "brx": "brx",
    "sat": "sat",
    "doi": "doi",
    "ks": "ks",
    "mai": "mai",
    "ne": "ne",
  };
  
  const detected = localeMap[browserLang];
  if (detected && SUPPORTED_LOCALES.includes(detected)) {
    return detected;
  }
  
  return DEFAULT_LOCALE;
}

// Get initial locale from localStorage or browser
function getInitialLocale(): Locale {
  if (typeof window === "undefined") return DEFAULT_LOCALE;
  
  const stored = localStorage.getItem(LOCALE_STORAGE_KEY) as Locale;
  if (stored && SUPPORTED_LOCALES.includes(stored)) {
    return stored;
  }
  
  return detectBrowserLocale();
}

// Format currency in Indian format
function formatIndianCurrency(amount: number): string {
  const formatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
  return formatter.format(amount);
}

// Format number in Indian format
function formatIndianNumber(num: number): string {
  return num.toLocaleString("en-IN");
}

// Format date
function formatIndianDate(date: Date | string): string {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

// Format relative time
function formatRelativeTime(date: Date | string): string {
  const now = new Date();
  const target = new Date(date);
  const diffMs = now.getTime() - target.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);
  const diffWeek = Math.floor(diffDay / 7);
  const diffMonth = Math.floor(diffDay / 30);
  const diffYear = Math.floor(diffDay / 365);

  if (diffSec < 60) return "just now";
  if (diffMin < 60) return `${diffMin} minute${diffMin > 1 ? "s" : ""} ago`;
  if (diffHour < 24) return `${diffHour} hour${diffHour > 1 ? "s" : ""} ago`;
  if (diffDay < 7) return `${diffDay} day${diffDay > 1 ? "s" : ""} ago`;
  if (diffWeek < 4) return `${diffWeek} week${diffWeek > 1 ? "s" : ""} ago`;
  if (diffMonth < 12) return `${diffMonth} month${diffMonth > 1 ? "s" : ""} ago`;
  return `${diffYear} year${diffYear > 1 ? "s" : ""} ago`;
}

// I18n Provider Component
export const I18nProvider = ({ children }: { children: ReactNode }) => {
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE);
  const [isMounted, setIsMounted] = useState(false);

  // Initialize locale from storage/browser on mount
  useEffect(() => {
    setLocaleState(getInitialLocale());
    setIsMounted(true);
  }, []);

  // Update locale with persistence
  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale);
    if (typeof window !== "undefined") {
      localStorage.setItem(LOCALE_STORAGE_KEY, newLocale);
      // Update HTML lang attribute
      document.documentElement.lang = newLocale;
      // Update dir for RTL languages
      document.documentElement.dir = LOCALE_METADATA[newLocale].rtl ? "rtl" : "ltr";
    }
  }, []);

  // Translation function
  const t = useCallback((key: string, params?: Record<string, string | number>): string => {
    const currentTranslations = translations[locale];
    const fallbackTranslations = translations[DEFAULT_LOCALE];
    
    let value = getNestedValue(currentTranslations, key);
    
    // Fallback to English if not found or empty
    if (!value || (typeof value === "string" && value === "")) {
      value = getNestedValue(fallbackTranslations, key);
    }
    
    // Return the key if no translation found
    if (!value) return key;
    
    // Handle string values
    if (typeof value === "string") {
      return replaceParams(value, params);
    }
    
    // Return key for non-string values (arrays, objects)
    return key;
  }, [locale]);

  // Pluralization function
  const tn = useCallback((key: string, count: number, params?: Record<string, string | number>): string => {
    const currentTranslations = translations[locale];
    const fallbackTranslations = translations[DEFAULT_LOCALE];
    
    let value = getNestedValue(currentTranslations, key);
    
    // Fallback to English
    if (!value || (typeof value === "string" && value === "")) {
      value = getNestedValue(fallbackTranslations, key);
    }
    
    // Handle plural forms
    if (typeof value === "string" && value.includes(" | ")) {
      const [singular, plural] = value.split(" | ");
      const result = count === 1 ? singular : plural;
      return replaceParams(result, { count, ...params });
    }
    
    // Handle arrays
    if (Array.isArray(value) && value.length >= 2) {
      const result = count === 1 ? value[0] : value[1];
      return replaceParams(result, { count, ...params });
    }
    
    // Fallback to singular/plural logic
    return t(key, { count, ...params });
  }, [locale, t]);

  const localeMetadata = LOCALE_METADATA[locale];
  const isRTL = localeMetadata.rtl;

  // Prevent hydration mismatch by rendering nothing until mounted
  if (!isMounted) {
    return null;
  }

  return (
    <TranslationContext.Provider
      value={{
        locale,
        setLocale,
        t,
        tn,
        isRTL,
        localeMetadata,
        formatCurrency: formatIndianCurrency,
        formatNumber: formatIndianNumber,
        formatDate: formatIndianDate,
        formatRelativeTime,
      }}
    >
      {children}
    </TranslationContext.Provider>
  );
};

// Hook to use translations
export const useTranslation = () => useContext(TranslationContext);

// Hook for locale-specific formatting
export const useLocale = () => {
  const { locale, localeMetadata, isRTL } = useContext(TranslationContext);
  return { locale, localeMetadata, isRTL };
};

// Hook for formatting functions
export const useFormat = () => {
  const { formatCurrency, formatNumber, formatDate, formatRelativeTime } = useContext(TranslationContext);
  return { formatCurrency, formatNumber, formatDate, formatRelativeTime };
};
