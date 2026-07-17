import type { LoanData } from "@/types/loan";
import type { FinanceReport } from "@/types/finance";
import type { NegotiationResult } from "./types";
import { detectOpportunities } from "./strategy";
import { calculateNegotiationScore, getPriority } from "./priority";
import { generateChecklist } from "./checklist";
import type { AIInsights } from "@/lib/ai/types";
// No formatting needed in engine; UI handles display

/**
 * Generates a NegotiationResult based on loan data, finance calculations, and AI insights.
 * This function contains no financial calculations beyond looking up existing values.
 */
import { generateNegotiationQuestions } from "./questionGenerator";

export function generateNegotiationResult(
  loanData: LoanData,
  financeReport: FinanceReport,
  // AIInsights can provide suggested questions; we only need questions list
  // but we accept the whole object for extensibility.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _aiInsights?: AIInsights
): NegotiationResult {
  // 1. Detect negotiation opportunities
  const opportunities = detectOpportunities(loanData, financeReport);

  // 2. Calculate negotiation score and priority
  const negotiationScore = calculateNegotiationScore(opportunities);
  const priority = getPriority(negotiationScore);

  // 3. Expected benefits based on opportunities (simple mapping)
  const benefitMap: Record<string, string> = {
    processingFee: "Potential reduction in processing fee",
    highAPR: "Lower APR reduces total interest",
    insurance: "Removing mandatory insurance lowers cost",
    foreclosureCharges: "Waiving foreclosure penalties saves money if loan is closed early",
    prepaymentPenalty: "Eliminating pre‑payment penalty gives flexibility",
    documentationCharges: "Reduced documentation fees cut expenses",
    latePaymentPenalty: "Lower late‑payment charges reduce penalties",
    hiddenFees: "Eliminating hidden fees reduces overall cost",
    longLockIn: "Shorter lock‑in period increases flexibility",
  };
  const expectedBenefits = opportunities.map((opp) => benefitMap[opp.id] ?? "Potential benefit");

  // 4. Estimated savings – map opportunity id to amount if available
  const estimatedSavings: Record<string, number> = {};
  opportunities.forEach((opp) => {
    switch (opp.id) {
      case "processingFee":
        if (loanData.processingFee) estimatedSavings[opp.id] = loanData.processingFee;
        break;
      case "insurance":
        if (loanData.insurance) estimatedSavings[opp.id] = loanData.insurance;
        break;
      case "foreclosureCharges":
        if (loanData.foreclosureCharges) estimatedSavings[opp.id] = loanData.foreclosureCharges;
        break;
      case "prepaymentPenalty":
        if (loanData.prepaymentPenalty) estimatedSavings[opp.id] = loanData.prepaymentPenalty;
        break;
      case "documentationCharges":
        if (loanData.documentationCharges) estimatedSavings[opp.id] = loanData.documentationCharges;
        break;
      case "latePaymentPenalty":
        if (loanData.latePaymentPenalty) estimatedSavings[opp.id] = loanData.latePaymentPenalty;
        break;
      case "hiddenFees":
        if (loanData.otherCharges) estimatedSavings[opp.id] = loanData.otherCharges;
        break;
      // highAPR and longLockIn are not direct monetary values, skip
    }
  });

// 5. Suggested questions – generated based on opportunities
   const suggestedQuestions = generateNegotiationQuestions(opportunities);

  // 6. Checklist items – simple list based on opportunities
  const checklist = generateChecklist(opportunities);

  // 7. Final recommendation based on priority
  const finalRecommendationMap = {
    Low: "The loan terms look reasonable; consider minor adjustments if desired.",
    Medium: "There are a few areas worth negotiating to improve the loan's cost and flexibility.",
    High: "Strongly consider negotiating several terms to reduce costs and increase flexibility before signing.",
  } as const;
  const finalRecommendation = finalRecommendationMap[priority];

  return {
    negotiationScore,
    priority,
    opportunities,
    suggestedQuestions,
    expectedBenefits,
    estimatedSavings: Object.keys(estimatedSavings).length ? estimatedSavings : undefined,
    checklist,
    finalRecommendation,
  };
}
