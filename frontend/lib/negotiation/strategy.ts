import type { LoanData } from "@/types/loan";
import type { FinanceReport } from "@/types/finance";
import type { NegotiationOpportunity } from "./types";

export function detectOpportunities(loanData: LoanData, financeReport: FinanceReport): NegotiationOpportunity[] {
  const opportunities: NegotiationOpportunity[] = [];

  // High Processing Fee
  if (loanData.processingFee && loanData.processingFee > 0) {
    opportunities.push({
      id: "processingFee",
      title: "High Processing Fee",
      description: "The processing fee is higher than typical market rates.",
      severity: "high",
    });
  }

  // High APR
  if (financeReport.effectiveAPR && financeReport.effectiveAPR > 10) {
    opportunities.push({
      id: "highAPR",
      title: "High APR",
      description: "Effective Annual Percentage Rate is higher than average.",
      severity: "high",
    });
  }

  // Mandatory Insurance
  if (loanData.insurance && loanData.insurance > 0) {
    opportunities.push({
      id: "insurance",
      title: "Mandatory Insurance",
      description: "Insurance is required and adds to total cost.",
      severity: "high",
    });
  }

  // Foreclosure Charges
  if (loanData.foreclosureCharges && loanData.foreclosureCharges > 0) {
    opportunities.push({
      id: "foreclosureCharges",
      title: "Foreclosure Charges",
      description: "Charges applied if you close the loan early.",
      severity: "high",
    });
  }

  // Prepayment Penalties
  if (loanData.prepaymentPenalty && loanData.prepaymentPenalty > 0) {
    opportunities.push({
      id: "prepaymentPenalty",
      title: "Prepayment Penalties",
      description: "Penalty for paying back before schedule.",
      severity: "high",
    });
  }

  // Documentation Charges
  if (loanData.documentationCharges && loanData.documentationCharges > 0) {
    opportunities.push({
      id: "documentationCharges",
      title: "Documentation Charges",
      description: "Charges for processing loan documentation.",
      severity: "medium",
    });
  }

  // Late Payment Charges
  if (loanData.latePaymentPenalty && loanData.latePaymentPenalty > 0) {
    opportunities.push({
      id: "latePaymentPenalty",
      title: "Late Payment Charges",
      description: "Penalties applied for delayed EMI payments.",
      severity: "medium",
    });
  }

  // Hidden Fees (otherCharges)
  if (loanData.otherCharges && loanData.otherCharges > 0) {
    opportunities.push({
      id: "hiddenFees",
      title: "Hidden Fees",
      description: "Additional fees not clearly disclosed.",
      severity: "high",
    });
  }

  // Long Lock‑in Period (tenure >= 60 months => 5 years)
  if (loanData.tenureMonths && loanData.tenureMonths >= 60) {
    opportunities.push({
      id: "longLockIn",
      title: "Long Lock‑in Period",
      description: "Loan tenure is long, reducing flexibility.",
      severity: "medium",
    });
  }

  return opportunities;
}
