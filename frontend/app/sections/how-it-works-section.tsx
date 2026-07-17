import { Container } from "../components/container";
import { Card, CardContent } from "../components/card";
import { Upload, FileSearch, Brain, CheckCircle, ArrowRight } from "lucide-react";

const STEPS = [
  {
    icon: Upload,
    title: "Upload",
    description: "Upload your loan agreement PDF or image",
  },
  {
    icon: FileSearch,
    title: "Extract",
    description: "System extracts key terms and clauses",
  },
  {
    icon: Brain,
    title: "Analyze",
    description: "Comprehensive analysis of costs and risks",
  },
  {
    icon: CheckCircle,
    title: "Decide",
    description: "Make informed decisions with clarity",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-16 lg:py-20" aria-labelledby="how-it-works-heading">
      <Container>
        <div className="text-center mb-12">
          <h2 id="how-it-works-heading" className="text-2xl sm:text-3xl font-semibold tracking-tight text-text-primary">
            How It Works
          </h2>
          <p className="mt-4 text-text-secondary max-w-2xl mx-auto">
            Four simple steps to understanding your loan agreement
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((step, index) => (
            <div key={step.title} className="relative">
              <Card className="h-full">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="h-10 w-10 rounded-lg bg-primary flex items-center justify-center">
                      <step.icon className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-2xl font-bold text-text-muted">{index + 1}</span>
                  </div>
                  <h3 className="text-lg font-medium text-text-primary mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-text-secondary">
                    {step.description}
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
