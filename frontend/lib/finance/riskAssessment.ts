/**
 * Simple deterministic risk assessment based on loan data.
 *
 * The function evaluates four risk categories and assigns a severity.
 *
 * - Financial: high total interest, high hidden charges.
 * - Legal: presence of penalties, undocumented charges.
 * - Flexibility: long tenure, pre‑payment restrictions.
 * - Transparency: missing documentation charges, large APR gap.
 */
import type { LoanData } from "@/types/loan";
import type { RiskAssessmentItem } from "@/types/finance";

export function assessRisks(data: LoanData): RiskAssessmentItem[] {
  const risks: RiskAssessmentItem[] = [];
  const principal = data.principal ?? 0;
  const totalHidden =
    (data.processingFee ?? 0) +
    (data.insurance ?? 0) +
    (data.documentationCharges ?? 0) +
    (data.prepaymentPenalty ?? 0) +
    (data.foreclosureCharges ?? 0) +
    (data.latePaymentPenalty ?? 0) +
    (data.otherCharges ?? 0);

  // Financial risks
  if (data.interestRate && data.interestRate > 9) {
    risks.push({
      category: "financial",
      title: "High Interest Rate",
      description: "Interest rate exceeds 9% which increases total cost.",
      severity: "high",
    });
  }
  if (totalHidden / principal > 0.05) {
    risks.push({
      category: "financial",
      title: "Significant Hidden Charges",
      description: "Hidden charges exceed 5% of the principal amount.",
      severity: "medium",
    });
  }

  // Legal risks
  if (data.prepaymentPenalty && data.prepaymentPenalty > 0) {
    risks.push({
      category: "legal",
      title: "Pre‑payment Penalty",
      description: "Penalty for early repayment reduces flexibility.",
      severity: "medium",
    });
  }
  if (data.foreclosureCharges && data.foreclosureCharges > 0) {
    risks.push({
      category: "legal",
      title: "Foreclosure Penalty",
      description: "Charges for early foreclosure are present.",
      severity: "high",
    });
  }

  // Flexibility risks
  if ((data.tenureMonths ?? 0) > 240) {
    risks.push({
      category: "flexibility",
      title: "Long Tenure",
      description: "Tenure exceeds 20 years, limiting flexibility.",
      severity: "low",
    });
  }

  // Transparency risks
  const aprGap = (data.effectiveAPR ?? 0) - (data.interestRate ?? 0);
  if (aprGap > 5) {
    risks.push({
      category: "transparency",
      title: "Large APR Gap",
      description: "Effective APR is significantly higher than the nominal rate.",
      severity: "high",
    });
  } else if (aprGap > 2) {
    risks.push({
      category: "transparency",
      title: "APR Gap",
      description: "Effective APR exceeds nominal rate by more than 2%.",
      severity: "medium",
    });
  }

  if (!data.documentationCharges || data.documentationCharges === 0) {
    risks.push({
      category: "transparency",
      title: "Missing Documentation Charges",
      description: "Documentation fees are not clearly disclosed.",
      severity: "low",
    });
  }

  return risks;
}
