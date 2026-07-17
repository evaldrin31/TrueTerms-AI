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
    title: "Executive Summary",
    description: "A concise overview of your loan terms, highlighting the most critical information at a glance.",
    highlights: ["Key terms summary", "Important dates", "Principal highlights"],
  },
  {
    icon: Activity,
    title: "Loan Health Score",
    description: "An overall assessment of your loan agreement's fairness and transparency.",
    highlights: ["Overall rating", "Fairness assessment", "Transparency index"],
  },
  {
    icon: Calculator,
    title: "True Cost Calculator",
    description: "Detailed breakdown of all costs including hidden fees and charges over the loan tenure.",
    highlights: ["Total interest cost", "Processing fees", "Additional charges"],
  },
  {
    icon: AlertTriangle,
    title: "Risk Analysis",
    description: "Identification of potential risks and unfavorable clauses in your agreement.",
    highlights: ["Penalty clauses", "Variable rate risks", "Hidden obligations"],
  },
  {
    icon: ThumbsUp,
    title: "Recommendation",
    description: "Actionable advice on whether to proceed and what to negotiate.",
    highlights: ["Proceed or negotiate", "Key negotiation points", "Alternative options"],
  },
];

export function FeaturesSection() {
  const { t } = useTranslation();
  return (
    <section id="features" className="py-16 lg:py-20 bg-card border-y border-border" aria-labelledby="features-heading">
      <Container>
        <div className="text-center mb-12">
          <h2 id="features-heading" className="text-2xl sm:text-3xl font-semibold tracking-tight text-text-primary">
            {t("Comprehensive Analysis")}
          </h2>
          <p className="mt-4 text-text-secondary max-w-2xl mx-auto">
            {t("Every loan agreement is analyzed across five key dimensions")}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature) => (
            <Card key={feature.title} className="h-full group hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-primary/5 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                    <feature.icon className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle className="text-base">{t(feature.title)}</CardTitle>
                </div>
                <CardDescription className="pt-2">
                  {t(feature.description)}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {feature.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-center gap-2 text-sm text-text-secondary">
                      <div className="h-1.5 w-1.5 rounded-full bg-accent" />
{t(highlight)}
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
