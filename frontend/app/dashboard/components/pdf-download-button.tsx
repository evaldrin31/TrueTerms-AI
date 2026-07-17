"use client";

import { exportPdf } from "@/lib/report";
import type { LoanData } from "@/types/loan";
import type { FinanceReport } from "@/types/finance";
import type { AIInsights } from "@/lib/ai/types";
import type { NegotiationResult } from "@/lib/negotiation";
import type { BankComparisonResult } from "@/lib/comparison/types";
import type { PersonalizedFinancialAnalysis } from "@/lib/analysis/types";
import { Button } from "@/app/components/button";

interface PdfDownloadButtonProps {
  loanData: LoanData;
  financeReport: FinanceReport;
  aiInsights: AIInsights;
  negotiationResult: NegotiationResult;
  bankComparisonResult: BankComparisonResult;
  personalizedAnalysis: PersonalizedFinancialAnalysis;
}

export function PdfDownloadButton({
  loanData,
  financeReport,
  aiInsights,
  negotiationResult,
  bankComparisonResult,
  personalizedAnalysis,
}: PdfDownloadButtonProps) {
  const handleDownload = async () => {
    const reportData = {
      loanData,
      financeReport,
      aiInsights,
      negotiationResult,
      bankComparisonResult,
      personalizedAnalysis,
    };
    await exportPdf(reportData);
  };

  return (
    <Button variant="primary" size="md" onClick={handleDownload}>
      Download Report
    </Button>
  );
}
