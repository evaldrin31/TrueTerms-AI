// Affordability calculation module

import type { LoanData } from "@/types/loan";
import type { FinanceReport } from "@/types/finance";
import type { AffordabilityRating } from "./types";

/**
 * Compute affordability rating based on EMI relative to loan principal.
 * This simple heuristic does not duplicate any finance engine calculations.
 */
export function computeAffordability(
  loanData: LoanData,
  financeReport: FinanceReport
): { rating: AffordabilityRating; detail: string } {
  const principal = loanData.principal;
  const emi = financeReport.emi;
  if (!principal || principal === 0) {
    return { rating: "High Stress", detail: "Principal amount missing or zero." };
  }
  const ratio = emi / principal; // proportion of EMI to principal

  let rating: AffordabilityRating;
  let detail: string;

  if (ratio < 0.15) {
    rating = "Comfortable";
    detail = "EMI is less than 15% of the loan amount.";
  } else if (ratio < 0.25) {
    rating = "Manageable";
    detail = "EMI is between 15% and 25% of the loan amount.";
  } else if (ratio < 0.35) {
    rating = "Tight";
    detail = "EMI is between 25% and 35% of the loan amount.";
  } else {
    rating = "High Stress";
    detail = "EMI exceeds 35% of the loan amount, indicating high financial pressure.";
  }

  return { rating, detail };
}
