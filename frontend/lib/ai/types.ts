/**
 * Types for the AI Intelligence Layer.
 * This layer interprets finance engine outputs and produces human‑readable insights.
 */

import type { LoanData } from "@/types/loan";
import type { FinanceReport } from "@/types/finance";

/**
 * Optional important clause extracted from the loan agreement.
 * Used to provide extra context for the AI insights.
 */
export interface ImportantClause {
  /** Short title of the clause */
  title: string;
  /** Human readable description */
  description: string;
  /** Severity of the clause – influences the insight level */
  severity: "high" | "medium" | "low";
}

/** Input required by the AI provider. */
export interface AIInput {
  /** Raw loan data – source of truth for financial terms */
  loanData: LoanData;
  /** Result of the finance engine calculations */
  financeReport: FinanceReport;
  /** Optional list of clauses that the engine highlights */
  importantClauses?: ImportantClause[];
}

/** Confidence level for extracted fields. */
export type ConfidenceLevel = "High" | "Medium" | "Low";

/** Structured insights returned by the AI layer. */
export interface AIInsights {
  /** High‑level executive summary – max 150 words */
  executiveSummary: string;
  /** Positive aspects of the loan – 3‑5 bullet points */
  positiveHighlights: string[];
  /** Potential concerns – 3‑5 bullet points */
  thingsToWatch: string[];
  /** Explanation of every hidden charge detected */
  hiddenCharges: string[];
  /** Plain‑language definitions for key financial terms */
  plainLanguageExplanation: string;
  /** Dynamically generated questions to ask the bank */
  suggestedQuestions: string[];
  /** Confidence notes for each extracted field */
  confidenceNotes: Record<string, ConfidenceLevel>;
}
