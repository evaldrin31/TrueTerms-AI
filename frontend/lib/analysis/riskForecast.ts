// Risk Forecast module

import type { LoanHealthScore } from "@/types/finance";

/**
 * Provides a textual risk forecast based on the loan health score.
 */
export function getRiskForecast(score: LoanHealthScore): string {
  const { grade } = score;
  switch (grade) {
    case "Excellent":
      return "Low risk – loan terms are favorable and well‑balanced.";
    case "Good":
      return "Moderate risk – overall healthy but some areas could be improved.";
    case "Moderate":
      return "Potential concerns – consider negotiating key terms.";
    case "Poor":
      return "High risk – significant issues identified; review carefully before signing.";
    default:
      return "Risk level unknown.";
  }
}
