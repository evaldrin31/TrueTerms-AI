/**
 * Calculate the Equated Monthly Installment (EMI) for a loan.
 *
 * Formula:
 *   EMI = P * r * (1 + r)^n / ((1 + r)^n - 1)
 *   where P = principal, r = monthly interest rate, n = tenure in months.
 *   If the interest rate is 0, EMI = P / n.
 *
 * @param data LoanData containing principal, interestRate (% per annum) and tenureMonths.
 * @returns EMI amount rounded to two decimal places.
 */
import type { LoanData } from "@/types/loan";

export function calculateEMI(data: LoanData): number {
  const principal = data.principal;
  const annualRate = data.interestRate ?? 0;
  const months = data.tenureMonths;

  if (!principal || months <= 0) return 0;

  const monthlyRate = annualRate / (12 * 100);
  if (monthlyRate === 0) {
    return Number((principal / months).toFixed(2));
  }

  const factor = Math.pow(1 + monthlyRate, months);
  const emi = (principal * monthlyRate * factor) / (factor - 1);
  return Number(emi.toFixed(2));
}
