"use client";

import { Container } from "../components/container";
import { Card, CardContent } from "../components/card";
import { Header } from "../sections/header";
import { Footer } from "../sections/footer";

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-background py-12">
        <Container>
          <Card className="max-w-2xl mx-auto">
            <CardContent className="p-8">
              <h1 className="text-2xl font-semibold mb-4">Contact Us</h1>
              <p className="text-text-secondary mb-4">
                This is a placeholder contact page. For inquiries, please email support@trueterms.ai.
              </p>
            </CardContent>
          </Card>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
