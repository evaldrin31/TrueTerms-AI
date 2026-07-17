"use client";

import { Card, CardContent } from "@/app/components/card";
import { Button } from "@/app/components/button";
import { CheckCircle, ArrowRight, FileText } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

interface CompletionCardProps {
  fileName?: string;
  onViewReport?: () => void;
}

export function CompletionCard({ fileName, onViewReport }: CompletionCardProps) {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/dashboard");
    }, 5000);

    return () => clearTimeout(timer);
  }, [router]);

  const handleViewReport = () => {
    if (onViewReport) {
      onViewReport();
    }
    router.push("/dashboard");
  };

  return (
    <Card className="border-status-green/20">
      <CardContent className="p-8 text-center">
        <div className="h-20 w-20 mx-auto mb-6 rounded-full bg-status-green/10 flex items-center justify-center">
          <CheckCircle className="h-10 w-10 text-status-green" />
        </div>

        <h2 className="text-2xl font-semibold text-text-primary mb-2">
          Analysis Complete
        </h2>
        <p className="text-text-secondary mb-6 max-w-md mx-auto">
          Your personalized report is ready. We&apos;ve analyzed your document and
          prepared a comprehensive breakdown of costs, risks, and recommendations.
        </p>

        {fileName && (
          <div className="flex items-center justify-center gap-2 mb-6 p-3 bg-background rounded-lg max-w-sm mx-auto">
            <FileText className="h-4 w-4 text-text-tertiary" />
            <span className="text-sm text-text-secondary truncate">{fileName}</span>
          </div>
        )}

        <Button size="lg" onClick={handleViewReport} className="group">
          View Report
          <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" />
        </Button>

        <p className="text-xs text-text-tertiary mt-6">
          Redirecting to dashboard in 5 seconds...
        </p>
      </CardContent>
    </Card>
  );
}
