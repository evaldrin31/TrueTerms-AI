/**
 * Generates a concise executive summary (max 150 words) from the finance output.
 * The implementation is deterministic and does not call any external service.
 */
import type { AIInput } from "./types";

export function generateExecutiveSummary({ loanData, financeReport }: AIInput): string {
  const { principal, interestRate, effectiveAPR, tenureMonths } = loanData;
  const { loanHealth, recommendation, trueCost } = financeReport;

  const formatter = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
  const principalStr = formatter.format(principal);
  const totalRepaymentStr = formatter.format(trueCost.totalRepayment);

  const summaryParts = [] as string[];
  summaryParts.push(`The loan amount of ${principalStr} carries an interest rate of ${interestRate}% and an effective APR of ${effectiveAPR}%.`);
  summaryParts.push(`The loan term spans ${tenureMonths} months, resulting in a monthly EMI of ₹${loanData.emi?.toLocaleString() ?? "-"}.`);
  summaryParts.push(`Overall loan health is rated ${loanHealth.grade} (${loanHealth.score}/100) with key reasons: ${loanHealth.reasons.slice(0, 2).join(", ")}.`);
  summaryParts.push(`Recommendation: ${recommendation.recommendation.toUpperCase()} – ${recommendation.reason}`);
  summaryParts.push(`Total repayment, including fees and insurance, amounts to ${totalRepaymentStr}.`);

  // Join and truncate to 150 words if necessary.
  const joined = summaryParts.join(" ");
  const words = joined.split(/\s+/);
  if (words.length <= 150) return joined;
  return words.slice(0, 150).join(" ") + "...";
}
