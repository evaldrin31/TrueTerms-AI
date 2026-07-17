import type { NegotiationOpportunity } from "./types";

/**
 * Generate a list of practical negotiation questions based on identified opportunities.
 * Each opportunity maps to a common question template.
 */
export function generateNegotiationQuestions(opportunities: NegotiationOpportunity[]): string[] {
  const questionMap: Record<string, string> = {
    processingFee: "Can the processing fee be reduced?",
    highAPR: "Is it possible to lower the APR closer to the nominal interest rate?",
    insurance: "Is the mandatory insurance optional or can it be reduced?",
    foreclosureCharges: "Can the foreclosure charges be waived?",
    prepaymentPenalty: "Can the pre‑payment penalty be waived?",
    documentationCharges: "Why are documentation charges applied?",
    latePaymentPenalty: "Can late‑payment penalties be reduced?",
    hiddenFees: "Are there any hidden fees that can be removed?",
    longLockIn: "Can the lock‑in period be shortened?",
  };

  const questions = opportunities.map((opp) => questionMap[opp.id] ?? "Can any terms be improved?");

  // Ensure at least three questions by adding generic ones if needed
  while (questions.length < 3) {
    questions.push("What alternative loan products could better suit my needs?");
  }

  // Limit to maximum 5 questions
  return questions.slice(0, 5);
}
