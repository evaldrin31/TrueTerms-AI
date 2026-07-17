"use client";

import { Container } from "../components/container";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/card";
import { useTranslation } from "@/lib/i18n";
import {
  FileText,
  Activity,
  Calculator,
  AlertTriangle,
  ThumbsUp
} from "lucide-react";

const FEATURES = [
  {
    icon: FileText,
    key: "executiveSummary",
    highlights: ["keyTermsSummary", "importantDates", "principalHighlights"],
  },
  {
    icon: Activity,
    key: "loanHealthScore",
    highlights: ["overallRating", "fairnessAssessment", "transparencyIndex"],
  },
  {
    icon: Calculator,
    key: "trueCostCalculator",
    highlights: ["totalInterestCost", "processingFees", "additionalCharges"],
  },
  {
    icon: AlertTriangle,
    key: "riskAnalysis",
    highlights: ["penaltyClauses", "variableRateRisks", "hiddenObligations"],
  },
  {
    icon: ThumbsUp,
    key: "recommendation",
    highlights: ["proceedOrNegotiate", "keyNegotiationPoints", "alternativeOptions"],
  },
];

export function FeaturesSection() {
  const { t } = useTranslation();
  return (
    <section id="features" className="py-16 lg:py-20 bg-card border-y border-border" aria-labelledby="features-heading">
      <Container>
        <div className="text-center mb-12">
          <h2 id="features-heading" className="text-2xl sm:text-3xl font-semibold tracking-tight text-text-primary">
            {t("features.sectionTitle")}
          </h2>
          <p className="mt-4 text-text-secondary max-w-2xl mx-auto">
            {t("features.sectionSubtitle")}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature) => (
            <Card key={feature.key} className="h-full group hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-primary/5 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                    <feature.icon className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle className="text-base">{t(`features.${feature.key}.title`)}</CardTitle>
                </div>
                <CardDescription className="pt-2">
                  {t(`features.${feature.key}.description`)}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {feature.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-center gap-2 text-sm text-text-secondary">
                      <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                      {t(`features.${feature.key}.highlights.${highlight}`)}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
