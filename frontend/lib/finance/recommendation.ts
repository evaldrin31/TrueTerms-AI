/**
 * Rule‑based recommendation based on loan health score and risk profile.
 *
 * - If health score >= 85 and no high‑severity risks → "proceed".
 * - If health score between 60‑84 or any medium/high severity risk → "negotiate".
 * - If health score < 60 or any high‑severity risk that impacts core terms → "avoid".
 */
import type { LoanHealthScore } from "@/types/finance";
import type { RiskAssessmentItem } from "@/types/finance";
import type { RecommendationResult } from "@/types/finance";

export function generateRecommendation(
  health: LoanHealthScore,
  risks: RiskAssessmentItem[]
): RecommendationResult {
  const hasHighRisk = risks.some((r) => r.severity === "high");

  if (health.score >= 85 && !hasHighRisk) {
    return { recommendation: "proceed", reason: "Loan terms are favorable with low risk." };
  }

  if (health.score < 60 || hasHighRisk) {
    return { recommendation: "avoid", reason: "Significant concerns outweigh benefits." };
  }

  // For scores 60‑84 or presence of medium risk
  return { recommendation: "negotiate", reason: "Consider negotiating fees and penalty clauses." };
}
