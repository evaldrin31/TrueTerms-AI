"use client";

import { Container } from "../components/container";
import { Card, CardContent } from "../components/card";
import { Eye, FileCheck, Shield } from "lucide-react";
import { useTranslation } from "@/lib/i18n";

const TRUST_CARDS = [
  {
    icon: Eye,
    key: "transparentAnalysis",
  },
  {
    icon: FileCheck,
    key: "explainableInsights",
  },
  {
    icon: Shield,
    key: "privacyFirst",
  },
];

export function TrustSection() {
  const { t } = useTranslation();
  return (
    <section className="py-16 lg:py-20 bg-card border-y border-border" aria-labelledby="trust-heading">
      <Container>
        <div className="text-center mb-12">
          <h2 id="trust-heading" className="text-2xl sm:text-3xl font-semibold tracking-tight text-text-primary">
            {t("trust.sectionTitle")}
          </h2>
          <p className="mt-4 text-text-secondary max-w-2xl mx-auto">
            {t("trust.sectionSubtitle")}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {TRUST_CARDS.map((card) => (
            <Card key={card.key} variant="outlined" className="h-full">
              <CardContent className="p-6 text-center">
                <div className="h-12 w-12 mx-auto mb-4 rounded-lg bg-primary/5 flex items-center justify-center">
                  <card.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-medium text-text-primary mb-2">
                  {t(`trust.${card.key}.title`)}
                </h3>
                <p className="text-sm text-text-secondary">
                  {t(`trust.${card.key}.description`)}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
