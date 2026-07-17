// Analysis Engine – orchestrates the personalized financial analysis.

import type { LoanData } from "@/types/loan";
import type { FinanceReport } from "@/types/finance";
import type { AIInsights } from "@/lib/ai/types";
import type { NegotiationResult } from "@/lib/negotiation";
import type { BankComparisonResult } from "@/lib/comparison/types";
import type { PersonalizedFinancialAnalysis } from "./types";

import { computeAffordability } from "./affordability";
import { computeCashflowImpact } from "./cashflow";
import { computeFutureSavings } from "./futureSavings";
import { generateActionPlan } from "./actionPlan";
import { classifyFinancialProfile } from "./financialProfile";
import { getRiskForecast } from "./riskForecast";

/**
 * Main entry point for the Personalized Financial Analysis Engine.
 * It consumes the core loan data, finance report, AI insights, negotiation findings,
 * and bank comparison results to produce a comprehensive analysis object.
 */
export function runAnalysisEngine({
  loanData,
  financeReport,
  aiInsights,
  negotiationResult,
  bankComparisonResult,
}: {
  loanData: LoanData;
  financeReport: FinanceReport;
  aiInsights: AIInsights;
  negotiationResult: NegotiationResult;
  bankComparisonResult: BankComparisonResult;
}): PersonalizedFinancialAnalysis {
  // 1. Financial health score & profile
  const financialHealthScore = financeReport.loanHealth;
  const { category: financialProfile, explanation: profileExplanation } =
    classifyFinancialProfile(financialHealthScore);

  // 2. Affordability rating
  const { rating: affordabilityRating, detail: affordabilityDetail } = computeAffordability(
    loanData,
    financeReport
  );

  // 3. Cashflow impact
  const monthlyCashflowImpact = computeCashflowImpact(loanData, financeReport);

  // 4. Loan burden
  const loanBurden = {
    emi: financeReport.emi,
    totalRepayment: financeReport.trueCost.totalRepayment,
  };

  // 5. Debt risk level – derived from financial profile
  const debtRiskLevel = financialProfile;

  // 6. Interest burden – effective APR
  const interestBurden = financeReport.effectiveAPR;

  // 7. Future savings estimate
  const futureSavingsEstimate = computeFutureSavings(
    loanData,
    financeReport,
    negotiationResult,
    bankComparisonResult
  );

  // 8. Recommended repayment/negotiation strategy – use negotiation recommendation if present
  const recommendedRepaymentStrategy = negotiationResult?.finalRecommendation ??
    financeReport.recommendation.recommendation;

  // 9. Top financial risks – pick top 3 risks by severity (high first)
  const sortedRisks = [...financeReport.riskAssessment].sort((a, b) => {
    const order = { high: 3, medium: 2, low: 1 };
    return order[b.severity] - order[a.severity];
  });
  const topFinancialRisks = sortedRisks.slice(0, 3).map((r) => r.title);

  // 10. Top financial opportunities – combine negotiation opportunities and AI insights highlights
  const negotiationOpps = negotiationResult?.opportunities?.map((o) => o.title) ?? [];
  const aiOpportunities = aiInsights?.positiveHighlights ?? [];
  const combinedOps = [...negotiationOpps, ...aiOpportunities];
  const topFinancialOpportunities = combinedOps.slice(0, 5);

  // 11. Priority actions – from ActionPlan generation
  const priorityActions = generateActionPlan({
    loanData,
    financeReport,
    negotiationResult,
    aiInsights,
    bankComparisonResult,
  });

  // 12. Short summary – a concise sentence incorporating health and recommendation
  const shortSummary = `${profileExplanation} Recommended action: ${recommendedRepaymentStrategy}.
  Affordability: ${affordabilityRating}.`;

  // 13. Long explanation – full description assembling key parts
  const longExplanation = `
  **Financial Profile:** ${financialProfile} – ${profileExplanation}

  **Loan Health Score:** ${financialHealthScore.score} (${financialHealthScore.grade}) – ${financialHealthScore.reasons.join(" ")}

  **Affordability:** ${affordabilityRating} – ${affordabilityDetail}

  **Cashflow Impact:** Monthly EMI ${monthlyCashflowImpact.emi.toLocaleString()} INR. First month interest: ${monthlyCashflowImpact.firstMonthInterest.toLocaleString()} INR, principal: ${monthlyCashflowImpact.firstMonthPrincipal.toLocaleString()} INR.

  **Debt Risk Level:** ${debtRiskLevel}

  **Interest Burden (APR):** ${interestBurden}%

  **Future Savings Estimates:**
  - Lower APR: ₹${futureSavingsEstimate.lowerAPR.amount.toLocaleString()} – ${futureSavingsEstimate.lowerAPR.explanation}
  - Negotiation: ₹${futureSavingsEstimate.negotiation.amount.toLocaleString()} – ${futureSavingsEstimate.negotiation.explanation}
  - Early Repayment: ₹${futureSavingsEstimate.earlyRepayment.amount.toLocaleString()} – ${futureSavingsEstimate.earlyRepayment.explanation}
  - Lower Processing Fee: ₹${futureSavingsEstimate.lowerProcessingFee.amount.toLocaleString()} – ${futureSavingsEstimate.lowerProcessingFee.explanation}
  - Better Bank Selection: ₹${futureSavingsEstimate.betterBankSelection.amount.toLocaleString()} – ${futureSavingsEstimate.betterBankSelection.explanation}

  **Top Risks:** ${topFinancialRisks.join(", ")}

  **Top Opportunities:** ${topFinancialOpportunities.join(", ")}

  **Recommended Strategy:** ${recommendedRepaymentStrategy}

  **Priority Actions:**\n${priorityActions.map((a, i) => `${i + 1}. ${a}`).join("\n")}

  **Risk Forecast:** ${getRiskForecast(financialHealthScore)}
  `;

  return {
    financialHealthScore,
    affordabilityRating,
    monthlyCashflowImpact,
    loanBurden,
    debtRiskLevel,
    interestBurden,
    futureSavingsEstimate,
    recommendedRepaymentStrategy,
    topFinancialRisks,
    topFinancialOpportunities,
    priorityActions,
    shortSummary: shortSummary.trim(),
    longExplanation: longExplanation.trim(),
  };
}
