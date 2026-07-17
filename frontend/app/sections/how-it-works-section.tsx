"use client";

import { Container } from "../components/container";
import { Card, CardContent } from "../components/card";
import { useTranslation } from "@/lib/i18n";
import { Upload, FileSearch, Brain, CheckCircle, ArrowRight } from "lucide-react";

const STEPS = [
  {
    icon: Upload,
    key: "upload",
  },
  {
    icon: FileSearch,
    key: "extract",
  },
  {
    icon: Brain,
    key: "analyze",
  },
  {
    icon: CheckCircle,
    key: "decide",
  },
];

export function HowItWorksSection() {
  const { t } = useTranslation();
  return (
    <section id="how-it-works" className="py-16 lg:py-20" aria-labelledby="how-it-works-heading">
      <Container>
        <div className="text-center mb-12">
          <h2 id="how-it-works-heading" className="text-2xl sm:text-3xl font-semibold tracking-tight text-text-primary">
            {t("howItWorks.title")}
          </h2>
          <p className="mt-4 text-text-secondary max-w-2xl mx-auto">
            {t("howItWorks.subtitle")}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((step, index) => (
            <div key={step.key} className="relative">
              <Card className="h-full">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="h-10 w-10 rounded-lg bg-primary flex items-center justify-center">
                      <step.icon className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-2xl font-bold text-text-muted">{index + 1}</span>
                  </div>
                  <h3 className="text-lg font-medium text-text-primary mb-2">
                    {t(`howItWorks.steps.${step.key}.title`)}
                  </h3>
                  <p className="text-sm text-text-secondary">
                    {t(`howItWorks.steps.${step.key}.description`)}
                  </p>
                </CardContent>
              </Card>

              {index < STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2">
                  <ArrowRight className="h-5 w-5 text-text-muted" />
                </div>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
