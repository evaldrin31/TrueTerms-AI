import { Header } from "./sections/header";
import { HeroSection } from "./sections/hero-section";
import { TrustSection } from "./sections/trust-section";
import { HowItWorksSection } from "./sections/how-it-works-section";
import { FeaturesSection } from "./sections/features-section";
import { Footer } from "./sections/footer";
import { AboutSection } from "./sections/about-section";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <TrustSection />
        <HowItWorksSection />
<FeaturesSection />
        <AboutSection />
        </main>
        <Footer />
    </div>
  );
}
