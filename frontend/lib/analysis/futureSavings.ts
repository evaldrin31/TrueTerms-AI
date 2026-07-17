// Future Savings module

import type { LoanData } from "@/types/loan";
import type { FinanceReport } from "@/types/finance";
import type { NegotiationResult } from "@/lib/negotiation";
import type { BankComparisonResult } from "@/lib/comparison";

/**
 * Detailed amount and explanation for a specific savings opportunity.
 */
export interface SavingsDetail {
  amount: number; // in INR
  explanation: string;
}

/**
 * Aggregated future savings estimates from various improvement avenues.
 */
export interface FutureSavings {
  lowerAPR: SavingsDetail;
  negotiation: SavingsDetail;
  earlyRepayment: SavingsDetail;
  lowerProcessingFee: SavingsDetail;
  betterBankSelection: SavingsDetail;
}

/**
 * Compute future savings estimates based on the provided data.
 *
 * The calculations are heuristic and intended for UI presentation only.
 */
export function computeFutureSavings(
  loanData: LoanData,
  financeReport: FinanceReport,
  negotiationResult?: NegotiationResult,
  bankComparisonResult?: BankComparisonResult
): FutureSavings {
  // 1. Lower APR – assume a 0.5% APR reduction could save roughly 5% of total interest.
  const aprGap = financeReport.effectiveAPR - loanData.interestRate;
  const lowerAPRAmount = aprGap > 0 ? Number((financeReport.trueCost.interest * 0.05).toFixed(0)) : 0;
  const lowerAPR: SavingsDetail = {
    amount: lowerAPRAmount,
    explanation: `Potential savings if effective APR is reduced by ${aprGap.toFixed(2)}% (approx. 5% of total interest).`,
  };

  // 2. Negotiation – sum of estimated savings from negotiation opportunities.
  const negotiationAmount = negotiationResult?.estimatedSavings
    ? Object.values(negotiationResult.estimatedSavings).reduce((sum, v) => sum + v, 0)
    : 0;
  const negotiation: SavingsDetail = {
    amount: negotiationAmount,
    explanation: "Savings from negotiating fees, penalties, and other terms.",
  };

  // 3. Early repayment – assume paying off 2 years early saves ~10% of interest.
  const earlyRepaymentAmount = Number((financeReport.trueCost.interest * 0.1).toFixed(0));
  const earlyRepayment: SavingsDetail = {
    amount: earlyRepaymentAmount,
    explanation: "Estimated interest saved by repaying the loan early (≈10% of total interest).",
  };

  // 4. Lower processing fee – current processing fee amount can potentially be reduced.
  const lowerProcessingFeeAmount = loanData.processingFee ?? 0;
  const lowerProcessingFee: SavingsDetail = {
    amount: lowerProcessingFeeAmount,
    explanation: "Potential reduction of the upfront processing fee.",
  };

  // 5. Better bank selection – use estimatedSavings from bank comparison if available.
  const betterBankSelectionAmount = bankComparisonResult?.estimatedSavings ?? 0;
  const betterBankSelection: SavingsDetail = {
    amount: betterBankSelectionAmount,
    explanation: "Savings from switching to a more favorable bank offering lower overall cost.",
  };

  return { lowerAPR, negotiation, earlyRepayment, lowerProcessingFee, betterBankSelection };
}
