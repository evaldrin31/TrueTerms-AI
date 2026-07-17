/**
 * Financial Profile classification based on loan health score.
 * Maps the LoanHealthScore grade to a higher-level profile.
 */
import type { LoanHealthScore } from "@/types/finance";

export type FinancialProfileCategory =
  | "Excellent"
  | "Healthy"
  | "Moderate"
  | "Needs Improvement"
  | "High Risk";

/**
 * Classify a loan into a financial profile category.
 *
 * The mapping is:
 * - score >= 90 -> Excellent
 * - score >= 75 && score < 90 -> Healthy
 * - score >= 60 && score < 75 -> Moderate
 * - score >= 40 && score < 60 -> Needs Improvement
 * - score < 40 -> High Risk
 */
export function classifyFinancialProfile(score: LoanHealthScore): {
  category: FinancialProfileCategory;
  explanation: string;
} {
  const { score: numericScore, grade, reasons } = score;
  let category: FinancialProfileCategory;
  if (numericScore >= 90) {
    category = "Excellent";
  } else if (numericScore >= 75) {
    category = "Healthy";
  } else if (numericScore >= 60) {
    category = "Moderate";
  } else if (numericScore >= 40) {
    category = "Needs Improvement";
  } else {
    category = "High Risk";
  }

  const explanation = `The loan health score is ${numericScore} (${grade}). ${reasons.join(" ")}`;
  return { category, explanation };
}
