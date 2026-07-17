"use client";

import { Container } from "../components/container";
import { Card, CardContent } from "../components/card";
import { Button } from "../components/button";
import { Header } from "../sections/header";
import { Footer } from "../sections/footer";
import { useTranslation } from "@/lib/i18n";

export default function SignInPage() {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-background py-12">
        <Container>
          <Card className="max-w-lg mx-auto">
            <CardContent className="p-8 text-center">
              <h1 className="text-2xl font-semibold mb-4">{t("auth.signIn")}</h1>
              <p className="text-text-secondary mb-6">
                {t("auth.placeholder")}
              </p>
              <Button size="lg" onClick={() => {}}>
                {t("auth.signIn")}
              </Button>
            </CardContent>
          </Card>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
