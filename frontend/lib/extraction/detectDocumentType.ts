/**
 * Detects the loan document type based on extracted text.
 * Currently uses simple regex heuristics and returns a {@link LoanDocumentType}.
 */
import { LoanDocumentType } from "@/types/loan";

export function detectDocumentType(text: string): LoanDocumentType {
  const lowered = text.toLowerCase();
  if (/home loan/.test(lowered)) return "home";
  if (/personal loan/.test(lowered)) return "personal";
  if (/vehicle loan/.test(lowered) || /auto loan/.test(lowered)) return "vehicle";
  if (/education loan/.test(lowered)) return "education";
  if (/business loan/.test(lowered)) return "business";
  if (/credit card/.test(lowered) || /credit‑card/.test(lowered)) return "credit-card";
  return "unknown";
}
