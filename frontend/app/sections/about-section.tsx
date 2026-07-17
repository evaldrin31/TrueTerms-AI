"use client";

import { Container } from "../components/container";
import { useTranslation } from "@/lib/i18n";
import { Card, CardContent } from "../components/card";

export function AboutSection() {
  const { t } = useTranslation();
  return (
    <section id="about" className="py-16 lg:py-20 bg-background border-y border-border" aria-labelledby="about-heading">
      <Container>
        <div className="text-center mb-12">
          <h2 id="about-heading" className="text-2xl sm:text-3xl font-semibold tracking-tight text-text-primary">
            {t("about.title")}
          </h2>
          <p className="mt-4 text-text-secondary max-w-2xl mx-auto">
            {t("about.description1")}
          </p>
        </div>
        <Card className="max-w-3xl mx-auto">
          <CardContent className="p-6">
            <p className="text-text-secondary">
              {t("about.description2")}
            </p>
          </CardContent>
        </Card>
      </Container>
    </section>
  );
}
