"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Container } from "../components/container";
import { Card, CardContent } from "../components/card";
import { Button } from "../components/button";
import { ProcessingHeader } from "./components/processing-header";
import { ProgressBar } from "./components/progress-bar";
import { ProgressTimeline } from "./components/progress-timeline";
import { CompletionCard } from "./components/completion-card";
import {
  TOTAL_ESTIMATED_DURATION,
  getInitialSteps,
  type ProcessingStep,
} from "@/data/processingSteps";
import { ChevronRight, AlertCircle } from "lucide-react";
import { useTranslation } from "@/lib/i18n";

export default function ProcessingPage() {
  const router = useRouter();
  const { t } = useTranslation();
  const [steps, setSteps] = useState<ProcessingStep[]>(getInitialSteps);
  const [isComplete, setIsComplete] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  const progress = useMemo(() => {
    if (isComplete) return 100;
    const completedSteps = steps.filter((s) => s.status === "completed").length;
    const currentStepProgress =
      steps[currentStepIndex]?.status === "current" ? 0.5 : 0;
    return Math.round(
      ((completedSteps + currentStepProgress) / steps.length) * 100
    );
  }, [steps, currentStepIndex, isComplete]);

  const estimatedTimeRemaining = useMemo(() => {
    if (isComplete) return 0;
    const remainingSteps = steps.filter(
      (s, i) => i >= currentStepIndex && s.status !== "completed"
    ).length;
    const avgStepDuration = TOTAL_ESTIMATED_DURATION / steps.length;
    return remainingSteps * avgStepDuration;
  }, [steps, currentStepIndex, isComplete]);

  const currentStatusText = useMemo(() => {
    if (isComplete) return t("Analysis complete");
    const currentStep = steps[currentStepIndex];
    return currentStep ? currentStep.title : t("Initializing...");
  }, [steps, currentStepIndex, isComplete]);

  const processNextStep = useCallback(() => {
    setSteps((prevSteps) => {
      const newSteps = [...prevSteps];
      const currentIdx = newSteps.findIndex((s) => s.status === "current");

      if (currentIdx === -1) {
        const firstPending = newSteps.findIndex((s) => s.status === "pending");
        if (firstPending !== -1) {
          newSteps[firstPending].status = "current";
          setCurrentStepIndex(firstPending);
        }
        return newSteps;
      }

      newSteps[currentIdx].status = "completed";

      const nextPending = newSteps.findIndex(
        (s, i) => i > currentIdx && s.status === "pending"
      );

      if (nextPending !== -1) {
        newSteps[nextPending].status = "current";
        setCurrentStepIndex(nextPending);
      } else {
        setIsComplete(true);
      }

      return newSteps;
    });
  }, []);

  useEffect(() => {
    if (isComplete) return;

    const currentStep = steps[currentStepIndex];
    if (!currentStep) return;

    const duration = currentStep.estimatedDuration;
    const timer = setTimeout(processNextStep, duration);

    return () => clearTimeout(timer);
  }, [currentStepIndex, steps, isComplete, processNextStep]);

  const handleRetry = () => {
    setSteps(getInitialSteps());
    setIsComplete(false);
    setHasError(false);
    setCurrentStepIndex(0);
  };

  if (hasError) {
    return (
      <main className="flex-1 bg-background min-h-screen">
        <Container className="py-8 lg:py-12">
          <div className="max-w-2xl mx-auto">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex items-center gap-2 text-sm text-text-tertiary">
                <li>
                  <Link href="/" className="hover:text-text-primary transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <ChevronRight className="h-4 w-4" />
                </li>
                <li>
                  <Link href="/upload" className="hover:text-text-primary transition-colors">
                    Upload
                  </Link>
                </li>
                <li>
                  <ChevronRight className="h-4 w-4" />
                </li>
                <li className="text-text-primary">Processing</li>
              </ol>
            </nav>

            <Card className="border-status-red/20">
              <CardContent className="p-8 text-center">
                <div className="h-20 w-20 mx-auto mb-6 rounded-full bg-status-red/10 flex items-center justify-center">
                  <AlertCircle className="h-10 w-10 text-status-red" />
                </div>

                <h2 className="text-2xl font-semibold text-text-primary mb-2">
                  {t("Processing Failed")}
                </h2>
                <p className="text-text-secondary mb-6 max-w-md mx-auto">
                  {t("We encountered an issue while analyzing your document. Please try again or contact support if the problem persists.")}
                </p>

                <div className="flex items-center justify-center gap-4">
                  <Button variant="secondary" onClick={handleRetry}>
                    {t("Try Again")}
                  </Button>
                  <Button variant="ghost" onClick={() => router.push("/upload")}>
                    {t("Back to Upload")}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </Container>
      </main>
    );
  }

  return (
    <main className="flex-1 bg-background min-h-screen">
      <Container className="py-8 lg:py-12">
        <div className="max-w-3xl mx-auto">
          {!isComplete && (
            <>
              <nav aria-label="Breadcrumb" className="mb-6">
                <ol className="flex items-center gap-2 text-sm text-text-tertiary">
                  <li>
                    <Link href="/" className="hover:text-text-primary transition-colors">
{t("Home")}
                    </Link>
                  </li>
                  <li>
                    <ChevronRight className="h-4 w-4" />
                  </li>
                  <li>
                    <Link href="/upload" className="hover:text-text-primary transition-colors">
{t("Upload")}
                    </Link>
                  </li>
                  <li>
                    <ChevronRight className="h-4 w-4" />
                  </li>
<li className="text-text-primary">{t("Processing")}</li>
                </ol>
              </nav>

              <ProcessingHeader
                fileName="Loan_Agreement.pdf"
                estimatedTimeRemaining={estimatedTimeRemaining}
              />

              <Card className="mb-6">
                <CardContent className="p-6">
                  <ProgressBar progress={progress} className="mb-6" />

                  <div
                    className="flex items-center justify-between text-sm mb-6"
                    aria-live="polite"
                    aria-atomic="true"
                  >
                    <span className="text-text-tertiary">{t("Current step:")}</span>
                    <span className="font-medium text-text-primary">
                      {currentStatusText}
                    </span>
                  </div>

                  <ProgressTimeline steps={steps} />
                </CardContent>
              </Card>

              <Card variant="outlined">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="h-2 w-2 rounded-full bg-accent mt-1.5 flex-shrink-0 animate-pulse" />
                    <div className="text-sm text-text-secondary">
                      <p className="font-medium text-text-primary mb-1">
                        Processing locally in your browser
                      </p>
                      <p>
                        Your document is being analyzed securely. Do not close this window until the analysis is complete.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </>
          )}

          {isComplete && (
            <CompletionCard
              fileName="Loan_Agreement.pdf"
              onViewReport={() => {}}
            />
          )}
        </div>
      </Container>
    </main>
  );
}
