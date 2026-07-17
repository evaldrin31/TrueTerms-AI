"use client";

import { Container } from "../components/container";
import { Card, CardContent } from "../components/card";
import { Eye, FileCheck, Shield } from "lucide-react";
import { useTranslation } from "@/lib/i18n";

const TRUST_CARDS = [
  {
    icon: Eye,
    title: "Transparent Analysis",
    description: "Every fee, charge, and clause explained in plain language you can understand.",
  },
  {
    icon: FileCheck,
    title: "Explainable Financial Insights",
    description: "Clear breakdowns of how costs are calculated and what they mean for your finances.",
  },
  {
    icon: Shield,
    title: "Privacy First",
    description: "Your documents are processed securely and never stored on our servers.",
  },
];

export function TrustSection() {
  const { t } = useTranslation();
  return (
    <section className="py-16 lg:py-20 bg-card border-y border-border" aria-labelledby="trust-heading">
      <Container>
        <div className="text-center mb-12">
          <h2 id="trust-heading" className="text-2xl sm:text-3xl font-semibold tracking-tight text-text-primary">
            {t("Why Choose TrueTerms")}
          </h2>
          <p className="mt-4 text-text-secondary max-w-2xl mx-auto">
            {t("Built with transparency and trust at the core")}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {TRUST_CARDS.map((card) => (
            <Card key={card.title} variant="outlined" className="h-full">
              <CardContent className="p-6 text-center">
                <div className="h-12 w-12 mx-auto mb-4 rounded-lg bg-primary/5 flex items-center justify-center">
                  <card.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-medium text-text-primary mb-2">
{t(card.title)}
                </h3>
                <p className="text-sm text-text-secondary">
                  {t(card.description)}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
