"use client";

import { Container } from "../components/container";
import { Card, CardContent } from "../components/card";
import { Header } from "../sections/header";
import { Footer } from "../sections/footer";

export default function PrivacyPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-background py-12">
        <Container>
          <Card className="max-w-2xl mx-auto">
            <CardContent className="p-8">
              <h1 className="text-2xl font-semibold mb-4">Privacy Policy</h1>
              <p className="text-text-secondary mb-4">
                This is a placeholder privacy policy. Your documents are processed locally in your browser and are not stored on our servers.
              </p>
            </CardContent>
          </Card>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
