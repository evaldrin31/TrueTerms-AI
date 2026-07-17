"use client";

import { useState } from "react";
import { useTranslation } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";
import Link from "next/link";
import { Container } from "../components/container";
import { Button } from "../components/button";
import { cn } from "@/lib/utils";
import { Menu, X, Moon, Sun, Globe } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "About", href: "#about" },
  { label: "Upload", href: "/upload" },
  { label: "Dashboard", href: "/dashboard" },
];

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "ta", label: "தமிழ்" },
  { code: "hi", label: "हिन्दी" },
  { code: "te", label: "తెలుగు" },
  { code: "ml", label: "മലയാളം" },
  { code: "kn", label: "ಕನ್ನಡ" },
];

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [fontSize, setFontSize] = useState<"sm" | "base" | "lg">("base");
  const [isDark, setIsDark] = useState(false);
  const { locale, setLocale, t } = useTranslation();
  const [isLangOpen, setIsLangOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-card/80 backdrop-blur-md border-b border-border">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <a href="#" className="flex items-center gap-2" aria-label={t("TrueTerms AI Home")}>
              <div className="h-8 w-8 rounded-md bg-primary flex items-center justify-center">
                <span className="text-white font-bold text-sm">TT</span>
              </div>
              <span className="text-lg font-semibold text-text-primary">TrueTerms</span>
            </a>

            <nav className="hidden md:flex items-center gap-6" aria-label={t("Main navigation")}>
              {NAV_LINKS.map((link) => (
                <Link
                  key={t(link.label)}
                  href={link.href}
                  className="text-sm text-text-secondary hover:text-text-primary transition-colors"
                >
                  {t(link.label)}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden lg:flex items-center gap-2 border-r border-border pr-4">
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setFontSize("sm")}
                  className={cn(
                    "p-1.5 rounded text-xs font-medium transition-colors",
                    fontSize === "sm" ? "bg-border text-text-primary" : "text-text-tertiary hover:text-text-secondary"
                  )}
                  aria-label={t("Decrease font size")}
                >
                  A-
                </button>
                <button
                  onClick={() => setFontSize("base")}
                  className={cn(
                    "p-1.5 rounded text-sm font-medium transition-colors",
                    fontSize === "base" ? "bg-border text-text-primary" : "text-text-tertiary hover:text-text-secondary"
                  )}
                  aria-label={t("Reset font size")}
                >
                  A
                </button>
                <button
                  onClick={() => setFontSize("lg")}
                  className={cn(
                    "p-1.5 rounded text-base font-medium transition-colors",
                    fontSize === "lg" ? "bg-border text-text-primary" : "text-text-tertiary hover:text-text-secondary"
                  )}
                  aria-label={t("Increase font size")}
                >
                  A+
                </button>
              </div>

              <button
                onClick={() => setIsDark(!isDark)}
                className="p-2 rounded-md text-text-secondary hover:text-text-primary hover:bg-border-subtle transition-colors"
                aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              >
                {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>

              <div className="relative">
                <button
                  onClick={() => setIsLangOpen(!isLangOpen)}
                  className="flex items-center gap-1.5 px-2 py-1.5 rounded-md text-sm text-text-secondary hover:text-text-primary hover:bg-border-subtle transition-colors"
                  aria-expanded={isLangOpen}
                  aria-haspopup="listbox"
                >
                  <Globe className="h-4 w-4" />
                  <span className="hidden xl:inline">{LANGUAGES.find((l) => l.code === locale)?.label}</span>
                </button>
                {isLangOpen && (
                  <div
                    className="absolute right-0 top-full mt-2 w-40 bg-card border border-border rounded-lg shadow-lg py-1 z-50"
                    role="listbox"
                  >
                    {LANGUAGES.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setLocale(lang.code as Locale);
                          setIsLangOpen(false);
                        }}
                        className={cn(
                          "w-full px-4 py-2 text-left text-sm transition-colors",
                          locale === lang.code
                            ? "bg-border-subtle text-text-primary"
                            : "text-text-secondary hover:bg-border-subtle"
                        )}
                        role="option"
                        aria-selected={locale === lang.code}
                      >
                        {lang.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

<Link href="/signin">
                <Button size="sm" className="hidden sm:inline-flex">
                Sign In
                </Button>
              </Link>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-md text-text-secondary hover:text-text-primary hover:bg-border-subtle transition-colors"
              aria-expanded={isMobileMenuOpen}
              aria-label={t("Toggle menu")}
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-border py-4">
            <nav className="flex flex-col gap-2" aria-label={t("Mobile navigation")}>
{NAV_LINKS.map((link) => (
                  <Link
                    key={t(link.label)}
                    href={link.href}
                    className="px-4 py-2 text-sm text-text-secondary hover:text-text-primary hover:bg-border-subtle rounded-md transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {t(link.label)}
                  </Link>
                ))}
              <div className="mt-4 pt-4 border-t border-border-subtle flex items-center justify-between px-4">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setFontSize("sm")}
                    className="p-2 rounded text-xs font-medium text-text-tertiary hover:text-text-secondary"
                    aria-label={t("Decrease font size")}
                  >
                    A-
                  </button>
                  <button
                    onClick={() => setFontSize("base")}
                    className="p-2 rounded text-sm font-medium text-text-tertiary hover:text-text-secondary"
                    aria-label={t("Reset font size")}
                  >
                    A
                  </button>
                  <button
                    onClick={() => setFontSize("lg")}
                    className="p-2 rounded text-base font-medium text-text-tertiary hover:text-text-secondary"
                    aria-label={t("Increase font size")}
                  >
                    A+
                  </button>
                </div>
                <Button size="sm">Sign In</Button>
              </div>
            </nav>
          </div>
        )}
      </Container>
    </header>
  );
}
