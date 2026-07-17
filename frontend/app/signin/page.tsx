"use client";

import { Container } from "../components/container";
import { Card, CardContent } from "../components/card";
import { Button } from "../components/button";
import { Header } from "../sections/header";
import { Footer } from "../sections/footer";

export default function SignInPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-background py-12">
        <Container>
          <Card className="max-w-lg mx-auto">
            <CardContent className="p-8 text-center">
              <h1 className="text-2xl font-semibold mb-4">Sign In (Placeholder)</h1>
              <p className="text-text-secondary mb-6">
                Authentication is not implemented in this phase. This page serves as a placeholder for future sign‑in functionality.
              </p>
              <Button size="lg" onClick={() => {}}>
                Sign In
              </Button>
            </CardContent>
          </Card>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
