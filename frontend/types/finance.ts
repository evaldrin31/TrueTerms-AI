/**
 * Types related to the Finance Engine.
 */


/** Result of loan health score calculation */
export interface LoanHealthScore {
  /** Numeric score 0‑100 */
  score: number;
  /** Grade based on score */
  grade: "Excellent" | "Good" | "Moderate" | "Poor";
  /** Human‑readable reasons for the score */
  reasons: string[];
}

/** Rule‑based recommendation */
export type RecommendationAction = "proceed" | "negotiate" | "avoid";

export interface RecommendationResult {
  /** Recommendation action */
  recommendation: RecommendationAction;
  /** Explanation for the recommendation */
  reason: string;
}

/** Standard finance report produced by the engine */
export interface FinanceReport {
  /** Calculated EMI */
  emi: number;
  /** Effective APR */
  effectiveAPR: number;
  /** True cost breakdown */
  trueCost: {
    principal: number;
    interest: number;
    fees: number;
    insurance: number;
    totalRepayment: number;
  };
  /** Loan health assessment */
  loanHealth: LoanHealthScore;
  /** Recommendation */
  recommendation: RecommendationResult;
  /** Risk assessment */
  riskAssessment: RiskAssessment;
}

/** Risk assessment item */
export interface RiskAssessmentItem {
  category: "financial" | "legal" | "transparency" | "flexibility";
  title: string;
  description: string;
  severity: "high" | "medium" | "low";
}

/** Helper type for risk list */
export type RiskAssessment = RiskAssessmentItem[];
