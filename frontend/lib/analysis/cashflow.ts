// Cashflow impact module

import type { LoanData } from "@/types/loan";
import type { FinanceReport } from "@/types/finance";

/**
 * Represents the monthly cashflow impact of a loan.
 */
export interface CashflowImpact {
  /** Monthly EMI amount */
  emi: number;
  /** Approximate interest portion of the first month's payment */
  firstMonthInterest: number;
  /** Approximate principal portion of the first month's payment */
  firstMonthPrincipal: number;
  /** Net cash outflow after accounting for EMI */
  totalMonthlyOutflow: number;
}

/**
 * Compute cashflow impact based on loan data and finance report.
 * Uses the EMI from the FinanceReport and computes the first month interest portion
 * using the loan's annual interest rate. This does not duplicate any calculations
 * from the finance engine beyond using the already‑computed EMI.
 */
export function computeCashflowImpact(
  loanData: LoanData,
  financeReport: FinanceReport
): CashflowImpact {
  const { principal, interestRate } = loanData;
  const emi = financeReport.emi;

  // Convert annual rate to monthly rate (as a decimal)
  const monthlyRate = (interestRate ?? 0) / (12 * 100);
  const firstMonthInterest = Number((principal * monthlyRate).toFixed(2));
  const firstMonthPrincipal = Number((emi - firstMonthInterest).toFixed(2));

  return {
    emi,
    firstMonthInterest,
    firstMonthPrincipal,
    totalMonthlyOutflow: emi,
  };
}
