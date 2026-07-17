"use client";

import { Container } from "../components/container";
import { Button } from "../components/button";
import Link from "next/link";
import { Card, CardContent } from "../components/card";
import { useTranslation } from "@/lib/i18n";
import { FileText, AlertCircle, CheckCircle, ArrowRight } from "lucide-react";

function DashboardIllustration({ t }: { t: (key: string, params?: Record<string, string | number>) => string }) {
  return (
    <div className="relative w-full max-w-lg mx-auto">
      <Card className="bg-card shadow-xl border border-border">
        <CardContent className="p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-border-subtle pb-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-text-primary">{t("hero.illustration.fileName")}</p>
                <p className="text-xs text-text-muted">{t("hero.illustration.uploadedTime")}</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-status-green/10 text-status-green">
              <CheckCircle className="h-3 w-3" />
              {t("hero.illustration.status")}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-background rounded-lg border border-border-subtle">
              <p className="text-xs text-text-tertiary mb-1">{t("hero.illustration.loanAmount")}</p>
              <p className="text-lg font-semibold text-text-primary">₹ 15,00,000</p>
            </div>
            <div className="p-3 bg-background rounded-lg border border-border-subtle">
              <p className="text-xs text-text-tertiary mb-1">{t("hero.illustration.interestRate")}</p>
              <p className="text-lg font-semibold text-text-primary">10.5%</p>
            </div>
            <div className="p-3 bg-background rounded-lg border border-border-subtle">
              <p className="text-xs text-text-tertiary mb-1">{t("hero.illustration.tenure")}</p>
              <p className="text-lg font-semibold text-text-primary">5 Years</p>
            </div>
            <div className="p-3 bg-background rounded-lg border border-border-subtle">
              <p className="text-xs text-text-tertiary mb-1">{t("hero.illustration.emi")}</p>
              <p className="text-lg font-semibold text-text-primary">₹ 32,250</p>
            </div>
          </div>

          <div className="p-4 bg-accent/5 rounded-lg border border-accent/20">
            <div className="flex items-start gap-3">
              <div className="h-8 w-8 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                <span className="text-accent font-bold text-sm">85</span>
              </div>
              <div>
                <p className="text-sm font-medium text-text-primary">{t("hero.illustration.loanHealthScore")}</p>
                <p className="text-xs text-text-secondary mt-0.5">{t("hero.illustration.goodTerms")}</p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium text-text-tertiary uppercase tracking-wider">{t("hero.illustration.keyFindings")}</p>
            <div className="space-y-2">
              <div className="flex items-start gap-2 p-2 rounded-md bg-status-green/5 border border-status-green/20">
                <CheckCircle className="h-4 w-4 text-status-green flex-shrink-0 mt-0.5" />
                <p className="text-xs text-text-secondary">{t("hero.illustration.competitiveRate")}</p>
              </div>
              <div className="flex items-start gap-2 p-2 rounded-md bg-status-amber/5 border border-status-amber/20">
                <AlertCircle className="h-4 w-4 text-status-amber flex-shrink-0 mt-0.5" />
                <p className="text-xs text-text-secondary">{t("hero.illustration.prepaymentCharges")}</p>
              </div>
              <div className="flex items-start gap-2 p-2 rounded-md bg-status-green/5 border border-status-green/20">
                <CheckCircle className="h-4 w-4 text-status-green flex-shrink-0 mt-0.5" />
                <p className="text-xs text-text-secondary">{t("hero.illustration.noHiddenFees")}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-lg bg-gradient-to-br from-primary/5 to-accent/5" />
    </div>
  );
}

export function HeroSection() {
  const { t } = useTranslation();
  return (
    <section className="relative overflow-hidden" aria-labelledby="hero-heading">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.02] via-transparent to-accent/[0.02]" />
      
      <Container className="relative">
        <div className="py-16 lg:py-24 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1
                id="hero-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-text-primary leading-tight"
              >
                {t("hero.title")}
              </h1>
              <p className="text-base sm:text-lg text-text-secondary max-w-xl leading-relaxed">
                {t("hero.description")}
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link href="/upload">
                <Button size="lg" className="group">
                  {t("hero.analyzeLoan")}
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <a href="#about" className="inline-block">
                <Button variant="secondary" size="lg">
                  {t("hero.learnMore")}
                </Button>
              </a>
            </div>

            <div className="flex items-center gap-6 text-sm text-text-tertiary">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-status-green" />
                <span>{t("hero.freeAnalysis")}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-status-green" />
                <span>{t("hero.securePrivate")}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-status-green" />
                <span>{t("hero.instantResults")}</span>
              </div>
            </div>
          </div>

          <div className="relative lg:pl-8">
            <DashboardIllustration t={t} />
          </div>
        </div>
      </Container>
    </section>
  );
}
