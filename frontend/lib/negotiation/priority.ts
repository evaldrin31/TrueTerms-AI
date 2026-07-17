// src/lib/negotiation/priority.ts

import type { NegotiationOpportunity } from "./types";

/**
 * Calculate a negotiation score based on the severity of identified opportunities.
 * Starts from 100 and deducts points:
 *   - high severity: -20 each
 *   - medium severity: -10 each
 *   - low severity: -5 each
 * Score is clamped between 0 and 100.
 */
export function calculateNegotiationScore(opportunities: NegotiationOpportunity[]): number {
  let score = 100;
  for (const opp of opportunities) {
    switch (opp.severity) {
      case "high":
        score -= 20;
        break;
      case "medium":
        score -= 10;
        break;
      case "low":
        score -= 5;
        break;
    }
  }
  if (score < 0) score = 0;
  if (score > 100) score = 100;
  return score;
}

/**
 * Derive a priority level from the negotiation score.
 *   - Score >= 80 => Low priority (terms look good)
 *   - Score >= 50 && < 80 => Medium priority
 *   - Score < 50 => High priority (strong need to negotiate)
 */
export function getPriority(score: number): "Low" | "Medium" | "High" {
  if (score >= 80) return "Low";
  if (score >= 50) return "Medium";
  return "High";
}
