// Report generation data types

import type { LoanData } from "@/types/loan";
import type { FinanceReport } from "@/types/finance";
import type { AIInsights } from "@/lib/ai/types";
import type { NegotiationResult } from "@/lib/negotiation";
import type { BankComparisonResult } from "@/lib/comparison/types";
import type { PersonalizedFinancialAnalysis } from "@/lib/analysis/types";

/**
 * Consolidated data needed for PDF report generation.
 */
export interface ReportData {
  /** Core loan data */
  loanData: LoanData;
  /** Output from the finance engine */
  financeReport: FinanceReport;
  /** AI‑generated insights */
  aiInsights: AIInsights;
  /** Negotiation suggestions */
  negotiationResult: NegotiationResult;
  /** Bank comparison evaluation */
  bankComparisonResult: BankComparisonResult;
  /** Full personalized financial analysis */
  personalizedAnalysis: PersonalizedFinancialAnalysis;
}
