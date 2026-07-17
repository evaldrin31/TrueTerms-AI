/**
 * Generates positive highlights and things to watch based on the finance report.
 * These are simple rule‑based selections – no AI call.
 */
import type { AIInput } from "./types";

export function generatePositiveHighlights({ financeReport }: AIInput): string[] {
  const highlights: string[] = [];
  // Use loan health score if good
  if (financeReport.loanHealth.score >= 80) {
    highlights.push("Strong loan health score indicating favorable terms.");
  }
  // Low effective APR compared to interest rate
  if (financeReport.effectiveAPR - financeReport.trueCost.interest <= 0) {
    highlights.push("Effective APR aligns closely with the nominal interest rate.");
  }
  // Presence of low‑severity hidden charges only
  const lowSeverityCharges = financeReport.trueCost.fees <= financeReport.trueCost.principal * 0.01;
  if (lowSeverityCharges) {
    highlights.push("Hidden charges represent a small percentage of the principal.");
  }
  // Add a generic positive note
  highlights.push("Transparent fee structure with clear breakdown.");

  return highlights.slice(0, 5);
}

export function generateThingsToWatch({ financeReport }: AIInput): string[] {
  const concerns: string[] = [];

  // High severity hidden charges or penalties
  if (financeReport.trueCost.fees > financeReport.trueCost.principal * 0.05) {
    concerns.push("Hidden charges exceed 5% of the loan principal.");
  }

  // Check for pre‑payment or foreclosure penalties in the risk assessment
  const hasPenaltyRisk = financeReport.riskAssessment.some((r) =>
    r.title.toLowerCase().includes("penalty") || r.title.toLowerCase().includes("foreclosure"),
  );
  if (hasPenaltyRisk) {
    concerns.push("Potential penalties for early repayment or foreclosure.");
  }

  // Low loan health score
  if (financeReport.loanHealth.score < 60) {
    concerns.push("Loan health score indicates moderate or poor risk.");
  }

  // Long tenure – reduced flexibility
  if (financeReport.trueCost.principal && financeReport.trueCost.interest > 0) {
    // This data alone doesn't give tenure, fallback to generic message
    concerns.push("Long loan tenure may limit flexibility to refinance later.");
  }

  return concerns.slice(0, 5);
}
