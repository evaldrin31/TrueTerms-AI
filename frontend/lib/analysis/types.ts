// Types for Personalized Financial Analysis Engine

import type { LoanHealthScore } from "@/types/finance";
import type { CashflowImpact } from "./cashflow";
import type { FutureSavings } from "./futureSavings";

export interface PersonalizedFinancialAnalysis {
  // Core finance health
  financialHealthScore: LoanHealthScore;

  // Affordability classification
  affordabilityRating: AffordabilityRating;

  // Cashflow impact details
  monthlyCashflowImpact: CashflowImpact;

  // Loan burden details
  loanBurden: {
    emi: number;
    totalRepayment: number;
  };

  // Risk level derived from health score
  debtRiskLevel: string; // e.g., "Healthy", "High Risk"

  // Interest burden (effective APR)
  interestBurden: number;

  // Estimated future savings (from negotiations, better terms, etc.)
  futureSavingsEstimate: FutureSavings;

  // Recommended repayment or negotiation strategy
  recommendedRepaymentStrategy: string;

  // Top identified risks (short titles)
  topFinancialRisks: string[];

  // Top opportunities for improvement/savings
  topFinancialOpportunities: string[];

  // Actionable prioritized steps
  priorityActions: string[];

  // Concise human‑readable summary
  shortSummary: string;

  // Full explanation for the user
  longExplanation: string;
}

// Export supporting types
export type AffordabilityRating = "Comfortable" | "Manageable" | "Tight" | "High Stress";
