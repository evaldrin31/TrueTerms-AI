import type { NegotiationOpportunity } from "./types";

/**
 * Generate a negotiation checklist based on identified opportunities.
 * The checklist contains actionable items to guide the user.
 */
export function generateChecklist(opportunities: NegotiationOpportunity[]): string[] {
  const baseChecklist = [
    "Compare with another bank.",
    "Request APR breakdown.",
    "Ask for fee waiver.",
    "Confirm hidden charges.",
    "Request written confirmation.",
  ];

  // Add extra items for specific opportunities if desired (optional)
  const dynamicItems: string[] = [];
  opportunities.forEach((opp) => {
    if (opp.id === "processingFee") {
      dynamicItems.push("Negotiate processing fee reduction.");
    }
    if (opp.id === "insurance") {
      dynamicItems.push("Inquire about optional insurance.");
    }
    if (opp.id === "highAPR") {
      dynamicItems.push("Seek lower APR.");
    }
    if (opp.id === "foreclosureCharges") {
      dynamicItems.push("Ask to waive foreclosure charges.");
    }
    if (opp.id === "prepaymentPenalty") {
      dynamicItems.push("Request pre‑payment penalty waiver.");
    }
  });

  return [...baseChecklist, ...dynamicItems];
}
