/**
 * Generates plain‑language explanations for each hidden charge.
 * Returns an array of strings, one per charge.
 */
import type { AIInput } from "./types";
import { formatCurrency } from "@/data/mockDashboard";

export function explainHiddenCharges({ financeReport, importantClauses }: AIInput): string[] {
  const explanations: string[] = [];

  // Use the hidden charges reported in the finance report's trueCost (fees) if available.
  // Since the mock report aggregates fees, we will fabricate per‑charge details from importantClauses if provided.
  if (importantClauses && importantClauses.length > 0) {
    for (const clause of importantClauses) {
      const amount = (financeReport.trueCost.fees * 0.5) / importantClauses.length; // placeholder split
      explanations.push(`${clause.title} (${clause.severity} severity): ${clause.description} – Amount approx. ${formatCurrency(Math.round(amount))}.`);
    }
  } else {
    // Fallback generic explanation using total fees only.
    const totalFees = financeReport.trueCost.fees;
    explanations.push(`Total hidden fees amount to ${formatCurrency(totalFees)}. Review the agreement for detailed breakdown of each charge.`);
  }

  return explanations;
}
