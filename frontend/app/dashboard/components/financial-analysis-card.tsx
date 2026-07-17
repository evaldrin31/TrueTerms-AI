// Financial Analysis Card – shows short summary and optionally offers more detail.
"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/app/components/card";
import { FileText } from "lucide-react"; // using an icon for analysis
import type { PersonalizedFinancialAnalysis } from "@/lib/analysis/types";

interface FinancialAnalysisCardProps {
  analysis: PersonalizedFinancialAnalysis;
}

export function FinancialAnalysisCard({ analysis }: FinancialAnalysisCardProps) {
  const { shortSummary, longExplanation } = analysis;
  return (
    <Card variant="default" className="h-full">
      <CardHeader>
        <div className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-accent" />
          <CardTitle>Personalized Financial Analysis</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 text-sm text-text-secondary">
        <section>
          <h4 className="font-medium text-text-primary mb-2">Summary</h4>
          <p>{shortSummary}</p>
        </section>
        {/* For brevity, we could show an expandable section, but per spec just render the long explanation as well */}
        <section>
          <h4 className="font-medium text-text-primary mb-2">Detailed Explanation</h4>
          <p className="whitespace-pre-line">{longExplanation}</p>
        </section>
      </CardContent>
    </Card>
  );
}
