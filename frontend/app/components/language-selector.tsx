"use client";

import { useState, useRef, useEffect } from "react";
import { Globe, Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTranslation, SUPPORTED_LOCALES, LOCALE_METADATA, type Locale } from "@/lib/i18n";
import { Button } from "@/app/components/button";

interface LanguageSelectorProps {
  variant?: "default" | "minimal" | "dropdown";
  className?: string;
  showLabel?: boolean;
}

export function LanguageSelector({ 
  variant = "default", 
  className,
  showLabel = false 
}: LanguageSelectorProps) {
  const { locale, setLocale, t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const currentLocale = LOCALE_METADATA[locale];

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handle keyboard navigation
  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      setIsOpen(false);
    }
  };

  const handleSelect = (newLocale: Locale) => {
    setLocale(newLocale);
    setIsOpen(false);
  };

  // Minimal variant - just the globe button that opens dropdown
  if (variant === "minimal") {
    return (
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium",
            "text-text-secondary hover:text-text-primary hover:bg-background-tertiary",
            "transition-colors focus:outline-none focus:ring-2 focus:ring-primary/20",
            className
          )}
          aria-label={t("language.selectLanguage")}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
        >
          <Globe className="h-4 w-4" />
          <span className="sr-only">{t("language.selectLanguage")}</span>
        </button>

        {isOpen && (
          <div
            className="absolute right-0 top-full mt-2 w-64 rounded-xl border border-border bg-background shadow-lg z-50"
            role="listbox"
            aria-label={t("language.selectLanguage")}
          >
            <div className="max-h-80 overflow-y-auto py-2">
              {SUPPORTED_LOCALES.map((loc) => {
                const meta = LOCALE_METADATA[loc];
                const isSelected = locale === loc;
                
                return (
                  <button
                    key={loc}
                    onClick={() => handleSelect(loc)}
                    className={cn(
                      "w-full flex items-center justify-between px-4 py-2.5 text-left",
                      "hover:bg-background-tertiary transition-colors",
                      isSelected && "bg-primary/5"
                    )}
                    role="option"
                    aria-selected={isSelected}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-lg" aria-hidden="true">
                        {meta.flag || "🏳️"}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-text-primary">
                          {meta.nativeName}
                        </p>
                        <p className="text-xs text-text-tertiary">
                          {meta.name}
                        </p>
                      </div>
                    </div>
                    {isSelected && (
                      <Check className="h-4 w-4 text-primary flex-shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Dropdown variant - button with current language and chevron
  if (variant === "dropdown") {
    return (
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium",
            "bg-background border border-border-subtle",
            "text-text-primary hover:border-border hover:bg-background-tertiary",
            "transition-colors focus:outline-none focus:ring-2 focus:ring-primary/20",
            className
          )}
          aria-label={t("language.selectLanguage")}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
        >
          <span className="text-base" aria-hidden="true">
            {currentLocale.flag || "🏳️"}
          </span>
          <span className="hidden sm:inline">{currentLocale.nativeName}</span>
          <span className="sm:hidden">{currentLocale.code.toUpperCase()}</span>
          <ChevronDown 
            className={cn(
              "h-4 w-4 text-text-tertiary transition-transform",
              isOpen && "rotate-180"
            )} 
          />
        </button>

        {isOpen && (
          <div
            className="absolute right-0 top-full mt-2 w-72 rounded-xl border border-border bg-background shadow-lg z-50"
            role="listbox"
            aria-label={t("language.selectLanguage")}
            onKeyDown={handleKeyDown}
          >
            <div className="px-4 py-3 border-b border-border-subtle">
              <p className="text-sm font-medium text-text-primary">
                {t("language.selectLanguage")}
              </p>
              <p className="text-xs text-text-tertiary mt-0.5">
                {SUPPORTED_LOCALES.length} languages available
              </p>
            </div>
            <div className="max-h-80 overflow-y-auto py-2">
              {SUPPORTED_LOCALES.map((loc) => {
                const meta = LOCALE_METADATA[loc];
                const isSelected = locale === loc;
                
                return (
                  <button
                    key={loc}
                    onClick={() => handleSelect(loc)}
                    className={cn(
                      "w-full flex items-center justify-between px-4 py-2.5 text-left",
                      "hover:bg-background-tertiary transition-colors",
                      isSelected && "bg-primary/5"
                    )}
                    role="option"
                    aria-selected={isSelected}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-lg" aria-hidden="true">
                        {meta.flag || "🏳️"}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-text-primary">
                          {meta.nativeName}
                        </p>
                        <p className="text-xs text-text-tertiary">
                          {meta.name}
                        </p>
                      </div>
                    </div>
                    {isSelected && (
                      <Check className="h-4 w-4 text-primary flex-shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Default variant - inline language list
  return (
    <div className={cn("flex items-center gap-1", className)}>
      {showLabel && (
        <span className="text-sm text-text-secondary mr-2">
          {t("language.selectLanguage")}:
        </span>
      )}
      <div className="flex items-center gap-1">
        {SUPPORTED_LOCALES.slice(0, 6).map((loc) => {
          const meta = LOCALE_METADATA[loc];
          const isSelected = locale === loc;
          
          return (
            <button
              key={loc}
              onClick={() => handleSelect(loc)}
              className={cn(
                "px-2 py-1 rounded text-sm font-medium transition-colors",
                isSelected
                  ? "bg-primary text-white"
                  : "text-text-secondary hover:text-text-primary hover:bg-background-tertiary"
              )}
              aria-label={t("language.switchTo", { language: meta.name })}
              aria-current={isSelected ? "true" : undefined}
            >
              {meta.nativeName}
            </button>
          );
      })}
      </div>
      
      {/* More languages dropdown */}
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            "px-2 py-1 rounded text-sm font-medium text-text-secondary",
            "hover:text-text-primary hover:bg-background-tertiary transition-colors"
          )}
          aria-label={t("language.selectLanguage")}
          aria-expanded={isOpen}
        >
          +{SUPPORTED_LOCALES.length - 6}
        </button>

        {isOpen && (
          <div
            className="absolute right-0 top-full mt-2 w-64 rounded-xl border border-border bg-background shadow-lg z-50"
            role="listbox"
          >
            <div className="max-h-80 overflow-y-auto py-2">
              {SUPPORTED_LOCALES.slice(6).map((loc) => {
                const meta = LOCALE_METADATA[loc];
                const isSelected = locale === loc;
                
                return (
                  <button
                    key={loc}
                    onClick={() => handleSelect(loc)}
                    className={cn(
                      "w-full flex items-center justify-between px-4 py-2.5 text-left",
                      "hover:bg-background-tertiary transition-colors",
                      isSelected && "bg-primary/5"
                    )}
                    role="option"
                    aria-selected={isSelected}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-lg" aria-hidden="true">
                        {meta.flag || "🏳️"}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-text-primary">
                          {meta.nativeName}
                        </p>
                        <p className="text-xs text-text-tertiary">
                          {meta.name}
                        </p>
                      </div>
                    </div>
                    {isSelected && (
                      <Check className="h-4 w-4 text-primary flex-shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Compact version for mobile or constrained spaces
export function CompactLanguageSelector({ className }: { className?: string }) {
  const { locale, setLocale } = useTranslation();
  const currentLocale = LOCALE_METADATA[locale];

  return (
    <select
      value={locale}
      onChange={(e) => setLocale(e.target.value as Locale)}
      className={cn(
        "px-3 py-2 rounded-lg text-sm font-medium",
        "bg-background border border-border-subtle",
        "text-text-primary focus:border-primary focus:ring-2 focus:ring-primary/20",
        "cursor-pointer appearance-none pr-8",
        className
      )}
      aria-label="Select language"
    >
      {SUPPORTED_LOCALES.map((loc) => {
        const meta = LOCALE_METADATA[loc];
        return (
          <option key={loc} value={loc}>
            {meta.nativeName} ({meta.name})
          </option>
        );
      })}
    </select>
  );
}
