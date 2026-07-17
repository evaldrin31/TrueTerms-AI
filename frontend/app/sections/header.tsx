"use client";

import { useState } from "react";
import { useTranslation } from "@/lib/i18n";
import Link from "next/link";
import { Container } from "../components/container";
import { Button } from "../components/button";
import { LanguageSelector } from "../components/language-selector";
import { cn } from "@/lib/utils";
import { Menu, X, Moon, Sun } from "lucide-react";

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [fontSize, setFontSize] = useState<"sm" | "base" | "lg">("base");
  const [isDark, setIsDark] = useState(false);
  const { t } = useTranslation();

  const NAV_LINKS = [
    { label: t("navigation.home"), href: "/" },
    { label: t("navigation.features"), href: "#features" },
    { label: t("navigation.howItWorks"), href: "#how-it-works" },
    { label: t("navigation.about"), href: "#about" },
    { label: t("navigation.upload"), href: "/upload" },
    { label: t("navigation.dashboard"), href: "/dashboard" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-card/80 backdrop-blur-md border-b border-border">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2" aria-label={t("metadata.title")}>
              <div className="h-8 w-8 rounded-md bg-primary flex items-center justify-center">
                <span className="text-white font-bold text-sm">{t("brand.logoText")}</span>
              </div>
              <span className="text-lg font-semibold text-text-primary">{t("brand.name")}</span>
            </Link>

            <nav className="hidden md:flex items-center gap-6" aria-label={t("navigation.mainNav")}>
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-text-secondary hover:text-text-primary transition-colors"
                >
                  {link.label}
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
                  aria-label={t("accessibility.decreaseFontSize")}
                >
                  A-
                </button>
                <button
                  onClick={() => setFontSize("base")}
                  className={cn(
                    "p-1.5 rounded text-sm font-medium transition-colors",
                    fontSize === "base" ? "bg-border text-text-primary" : "text-text-tertiary hover:text-text-secondary"
                  )}
                  aria-label={t("accessibility.resetFontSize")}
                >
                  A
                </button>
                <button
                  onClick={() => setFontSize("lg")}
                  className={cn(
                    "p-1.5 rounded text-base font-medium transition-colors",
                    fontSize === "lg" ? "bg-border text-text-primary" : "text-text-tertiary hover:text-text-secondary"
                  )}
                  aria-label={t("accessibility.increaseFontSize")}
                >
                  A+
                </button>
              </div>

              <button
                onClick={() => setIsDark(!isDark)}
                className="p-2 rounded-md text-text-secondary hover:text-text-primary hover:bg-border-subtle transition-colors"
                aria-label={isDark ? t("accessibility.switchToLight") : t("accessibility.switchToDark")}
              >
                {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>

              <LanguageSelector variant="minimal" />
            </div>

            <Link href="/signin">
              <Button size="sm" className="hidden sm:inline-flex">
                {t("auth.signIn")}
              </Button>
            </Link>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-md text-text-secondary hover:text-text-primary hover:bg-border-subtle transition-colors"
              aria-expanded={isMobileMenuOpen}
              aria-label={t("navigation.toggleMenu")}
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-border py-4">
            <nav className="flex flex-col gap-2" aria-label={t("navigation.mobileNav")}>
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-4 py-2 text-sm text-text-secondary hover:text-text-primary hover:bg-border-subtle rounded-md transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-4 pt-4 border-t border-border-subtle flex items-center justify-between px-4">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setFontSize("sm")}
                    className="p-2 rounded text-xs font-medium text-text-tertiary hover:text-text-secondary"
                    aria-label={t("accessibility.decreaseFontSize")}
                  >
                    A-
                  </button>
                  <button
                    onClick={() => setFontSize("base")}
                    className="p-2 rounded text-sm font-medium text-text-tertiary hover:text-text-secondary"
                    aria-label={t("accessibility.resetFontSize")}
                  >
                    A
                  </button>
                  <button
                    onClick={() => setFontSize("lg")}
                    className="p-2 rounded text-base font-medium text-text-tertiary hover:text-text-secondary"
                    aria-label={t("accessibility.increaseFontSize")}
                  >
                    A+
                  </button>
                </div>
                <Button size="sm">{t("auth.signIn")}</Button>
              </div>
            </nav>
          </div>
        )}
      </Container>
    </header>
  );
}
