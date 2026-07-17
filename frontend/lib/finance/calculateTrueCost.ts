/**
 * Calculate the true total cost of a loan.
 *
 * Returns a breakdown object containing:
 *  - principal: original loan amount
 *  - interest: total interest paid over the tenure (computed from EMI)
 *  - fees: sum of processing fee, documentation charges, and other charges
 *  - insurance: insurance premium
 *  - totalRepayment: sum of all above components
 */
import type { LoanData } from "@/types/loan";

export interface TrueCostBreakdown {
  principal: number;
  interest: number;
  fees: number;
  insurance: number;
  totalRepayment: number;
}

export function calculateTrueCost(data: LoanData): TrueCostBreakdown {
  const principal = data.principal;
  const emi = data.emi ?? 0;
  const months = data.tenureMonths ?? 0;

  // Total repayment based on EMI schedule (principal + interest)
  const totalRepaymentFromEmi = emi * months;
  const interest = totalRepaymentFromEmi - principal;

  // Aggregate one‑time fees (excluding insurance which is separate)
  const fees =
    (data.processingFee ?? 0) +
    (data.documentationCharges ?? 0) +
    (data.otherCharges ?? 0);

  const insurance = data.insurance ?? 0;

  const totalRepayment = principal + interest + fees + insurance;

  return {
    principal,
    interest: Number(interest.toFixed(2)),
    fees: Number(fees.toFixed(2)),
    insurance: Number(insurance.toFixed(2)),
    totalRepayment: Number(totalRepayment.toFixed(2)),
  };
}
