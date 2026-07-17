/**
 * Calculate loan health score based on simple deterministic rules.
 *
 * Scoring factors (each contributes to a deduction from a base score of 100):
 *   1. Interest Rate
 *   2. APR Gap (effectiveAPR - interestRate)
 *   3. Hidden Charges (% of principal)
 *   4. Penalty Clauses (prepayment & foreclosure)
 *   5. Documentation Transparency (presence of documentationCharges)
 *   6. Tenure Flexibility (long tenures > 20 years)
 *
 * Deductions are additive and capped so the final score stays within 0‑100.
 * Reasons are collected for each deduction applied.
 */
import type { LoanData } from "@/types/loan";
import type { LoanHealthScore } from "@/types/finance";

/**
 * Helper to compute percentage of value relative to principal.
 */
function percentOf(value: number, principal: number): number {
  return principal ? (value / principal) * 100 : 0;
}

export function calculateLoanHealthScore(data: LoanData): LoanHealthScore {
  let score = 100;
  const reasons: string[] = [];

  const principal = data.principal || 0;

  // 1. Interest Rate deduction
  const ir = data.interestRate ?? 0;
  if (ir <= 5) {
    // Excellent interest rate, no deduction
  } else if (ir <= 7) {
    score -= 5;
    reasons.push("Interest rate is moderate (5‑7%).");
  } else if (ir <= 9) {
    score -= 10;
    reasons.push("Interest rate is high (7‑9%).");
  } else {
    score -= 20;
    reasons.push("Interest rate is very high (>9%).");
  }

  // 2. APR Gap deduction
  const aprGap = (data.effectiveAPR ?? 0) - ir;
  if (aprGap > 5) {
    score -= 20;
    reasons.push("Effective APR is significantly higher than nominal rate.");
  } else if (aprGap > 2) {
    score -= 10;
    reasons.push("Effective APR exceeds nominal rate by more than 2%.");
  } else if (aprGap > 0) {
    score -= 5;
    reasons.push("Effective APR slightly exceeds nominal rate.");
  }

  // 3. Hidden Charges deduction (as % of principal)
  const totalHidden =
    (data.processingFee ?? 0) +
    (data.insurance ?? 0) +
    (data.documentationCharges ?? 0) +
    (data.prepaymentPenalty ?? 0) +
    (data.foreclosureCharges ?? 0) +
    (data.latePaymentPenalty ?? 0) +
    (data.otherCharges ?? 0);
  const hiddenPct = percentOf(totalHidden, principal);
  if (hiddenPct > 5) {
    score -= 15;
    reasons.push("Total hidden charges exceed 5% of principal.");
  } else if (hiddenPct > 2) {
    score -= 10;
    reasons.push("Hidden charges between 2%‑5% of principal.");
  } else if (hiddenPct > 0) {
    score -= 5;
    reasons.push("Some hidden charges present.");
  }

  // 4. Penalty clauses deduction
  if (data.prepaymentPenalty && data.prepaymentPenalty > 0) {
    score -= 5;
    reasons.push("Pre‑payment penalty detected.");
  }
  if (data.foreclosureCharges && data.foreclosureCharges > 0) {
    score -= 5;
    reasons.push("Foreclosure penalty detected.");
  }

  // 5. Documentation transparency
  if (!data.documentationCharges || data.documentationCharges === 0) {
    score -= 3;
    reasons.push("Documentation charges not disclosed clearly.");
  }

  // 6. Flexibility (tenure)
  const tenure = data.tenureMonths ?? 0;
  if (tenure > 240) {
    score -= 5;
    reasons.push("Long tenure reduces flexibility.");
  }

  // Ensure score bounds
  if (score < 0) score = 0;
  if (score > 100) score = 100;

  // Determine grade
  let grade: LoanHealthScore["grade"];
  if (score >= 90) grade = "Excellent";
  else if (score >= 75) grade = "Good";
  else if (score >= 60) grade = "Moderate";
  else grade = "Poor";

  return { score, grade, reasons };
}
