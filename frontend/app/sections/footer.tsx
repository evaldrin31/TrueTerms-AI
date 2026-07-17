"use client";

import { Container } from "../components/container";
import Link from "next/link";
import { useTranslation } from "@/lib/i18n";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { t } = useTranslation();

  return (
    <footer className="bg-card border-t border-border" role="contentinfo">
      <Container>
        <div className="py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-md bg-primary flex items-center justify-center">
                <span className="text-white font-bold text-sm">TT</span>
              </div>
              <span className="text-lg font-semibold text-text-primary">TrueTerms</span>
            </div>

            <nav aria-label="Footer navigation">
              <ul className="flex items-center gap-6 text-sm">
                <li>
                  <Link href="/privacy" className="text-text-secondary hover:text-text-primary transition-colors">
                    {t("Privacy")}
                  </Link>
                </li>
                <li>
<Link href="/terms" className="text-text-secondary hover:text-text-primary transition-colors">
                     Terms
                   </Link>
                </li>
                <li>
<Link href="/contact" className="text-text-secondary hover:text-text-primary transition-colors">
                     Contact
                   </Link>
                </li>
              </ul>
            </nav>

            <p className="text-sm text-text-tertiary">
              © {currentYear} TrueTerms AI. All rights reserved.
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
