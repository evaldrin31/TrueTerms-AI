// Action Plan module

import type { LoanData } from "@/types/loan";
import type { FinanceReport } from "@/types/finance";
import type { AIInsights } from "@/lib/ai/types";
import type { NegotiationResult } from "@/lib/negotiation";
import type { BankComparisonResult } from "@/lib/comparison/types";

/**
 * Generate a prioritized list of actionable recommendations based on various analysis inputs.
 */
export function generateActionPlan({
  loanData,
  financeReport,
  negotiationResult,
  aiInsights,
  bankComparisonResult,
}: {
  loanData: LoanData;
  financeReport: FinanceReport;
  negotiationResult: NegotiationResult;
  aiInsights: AIInsights;
  bankComparisonResult: BankComparisonResult;
}): string[] {
  const actions: string[] = [];

  // 1. Negotiation opportunities
  if (negotiationResult?.opportunities?.length) {
    negotiationResult.opportunities.forEach((opp) => {
      actions.push(`Negotiate ${opp.title}`);
    });
  }

  // 2. AI suggested questions – treat as actions to ask the bank
  if (aiInsights?.suggestedQuestions?.length) {
    aiInsights.suggestedQuestions.slice(0, 3).forEach((question) => {
      actions.push(`Ask the bank: ${question}`);
    });
  }

  // 3. Bank comparison – consider better bank if totalScore improves overall cost
  if (bankComparisonResult) {
    const currentScore = financeReport.loanHealth.score;
    if (bankComparisonResult.totalScore > currentScore) {
      actions.push(
        `Consider switching to ${bankComparisonResult.bank.bankName} for better overall terms`
      );
    }
  }

  // 4. Risk mitigation – address top risks identified in the finance report
  if (financeReport.riskAssessment?.length) {
    financeReport.riskAssessment.slice(0, 2).forEach((risk) => {
      actions.push(`Mitigate risk: ${risk.title}`);
    });
  }

  // 5. Savings opportunities – from future savings estimates, recommend actions
  // (Placeholder: if any future savings amount > 0, suggest to pursue)
  // This logic will be handled by the caller using FutureSavings data.

  // Remove duplicates while preserving order
  const uniqueActions = Array.from(new Set(actions));
  return uniqueActions;
}
