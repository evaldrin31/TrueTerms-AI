"use client";

import { Card, CardContent } from "@/app/components/card";
import { FileText, Clock, Shield } from "lucide-react";
import { useTranslation } from "@/lib/i18n";

interface ProcessingHeaderProps {
  fileName?: string;
  estimatedTimeRemaining: number;
}

export function ProcessingHeader({
  fileName,
  estimatedTimeRemaining,
}: ProcessingHeaderProps) {
  const { t } = useTranslation();
  const formatTime = (ms: number): string => {
    if (ms < 60000) {
      return `${Math.ceil(ms / 1000)} seconds`;
    }
    const minutes = Math.ceil(ms / 60000);
    return `${minutes} minute${minutes > 1 ? "s" : ""}`;
  };

  return (
    <Card className="mb-6">
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <FileText className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-text-primary">
                {t("Analyzing Your Loan Document")}
              </h1>
              <p className="text-sm text-text-secondary mt-1">
                {t("Please wait while we securely analyze your document.")}
              </p>
              {fileName && (
                <p className="text-sm text-text-tertiary mt-2 font-medium">
                  {fileName}
                </p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-6 md:justify-end">
            <div className="flex items-center gap-2 text-sm text-text-tertiary">
              <Clock className="h-4 w-4" />
              <span>{t(`Est. ${formatTime(estimatedTimeRemaining)} remaining`)}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-text-tertiary">
              <Shield className="h-4 w-4" />
              <span>Secure processing</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
