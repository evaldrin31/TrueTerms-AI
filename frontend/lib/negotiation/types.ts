// Negotiation Engine Types

export interface NegotiationOpportunity {
  /** Unique identifier */
  id: string;
  /** Human readable title, e.g., "High Processing Fee" */
  title: string;
  /** Short description of why this is an opportunity */
  description: string;
  /** Severity influences scoring and priority */
  severity: "high" | "medium" | "low";
}

export interface NegotiationResult {
  /** Overall negotiation score (0–100) */
  negotiationScore: number;
  /** Priority level based on the score */
  priority: "Low" | "Medium" | "High";
  /** Identified opportunities */
  opportunities: NegotiationOpportunity[];
  /** Suggested questions for the borrower to ask the lender */
  suggestedQuestions: string[];
  /** Expected benefits for each opportunity */
  expectedBenefits: string[];
  /** Optional estimated monetary savings for each opportunity (by id) */
  estimatedSavings?: Record<string, number>;
  /** Checklist items to guide the negotiation process */
  checklist: string[];
  /** Final recommendation – free‑text summary */
  finalRecommendation: string;
}
