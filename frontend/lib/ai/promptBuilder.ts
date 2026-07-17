/**
 * Generates a list of practical questions for the borrower to ask the bank.
 * The logic uses the loan data and finance report to create dynamic content.
 */
import type { AIInput } from "./types";
import { formatCurrency } from "@/data/mockDashboard";

export function generateSuggestedQuestions({ loanData, financeReport }: AIInput): string[] {
  const questions: string[] = [];
  const { processingFee, insurance, prepaymentPenalty, foreclosureCharges, documentationCharges } = loanData;

  if (processingFee && processingFee > 0) {
    questions.push(`Why is the processing fee ${formatCurrency(processingFee)} so high?`);
  }
  if (insurance && insurance > 0) {
    questions.push(`Can the mandatory insurance premium of ${formatCurrency(insurance)} be removed or reduced?`);
  }
  if (foreclosureCharges && foreclosureCharges > 0) {
    questions.push(`Is there a foreclosure penalty after the initial ${Math.min(3, Math.floor(loanData.tenureMonths / 12))} years?`);
  }
  if (prepaymentPenalty && prepaymentPenalty > 0) {
    questions.push(`Can the pre‑payment penalty of ${formatCurrency(prepaymentPenalty)} be waived?`);
  }
  if (documentationCharges && documentationCharges > 0) {
    questions.push(`Why are documentation charges ${formatCurrency(documentationCharges)} applied?`);
  }

  // Add a generic APR question
  if (financeReport.effectiveAPR && financeReport.effectiveAPR > loanData.interestRate) {
    questions.push(`Can the APR be reduced closer to the nominal interest rate of ${loanData.interestRate}%?`);
  }

  // Ensure we have at least 3 questions
  while (questions.length < 3) {
    questions.push("What alternative loan products could better suit my needs?");
  }

  return questions.slice(0, 5);
}
