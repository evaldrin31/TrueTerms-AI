/**
 * Calculate the Effective Annual Percentage Rate (APR) for a loan.
 *
 * APR accounts for the nominal interest rate plus mandatory fees such as
 * processing fees, insurance, documentation charges, and other disclosed fees.
 *
 * Simplified formula used here (deterministic, documented assumptions):
 *   APR = nominalInterestRate + (totalAdditionalFees / principal) * (144 / tenureMonths)
 *   where:
 *     - totalAdditionalFees = sum of processingFee, insurance, documentationCharges, otherCharges
 *     - 144 = 12 (months per year) * 12 (to convert years to months) – this factor
 *       normalises the fee impact over a yearly basis.
 *
 * Assumptions:
 *   • All fees are one‑time, paid upfront.
 *   • Fees are expressed in the same currency as the principal.
 *   • Tenure is provided in months.
 *   • If any required value is missing or zero, the function returns the nominal rate.
 */
import type { LoanData } from "@/types/loan";

export function calculateAPR(data: LoanData): number {
  const principal = data.principal;
  const nominalRate = data.interestRate ?? 0;
  const tenureMonths = data.tenureMonths;

  if (!principal || principal <= 0 || !tenureMonths || tenureMonths <= 0) {
    return nominalRate;
  }

  // Sum of mandatory one‑time fees that affect APR
  const totalFees =
    (data.processingFee ?? 0) +
    (data.insurance ?? 0) +
    (data.documentationCharges ?? 0) +
    (data.otherCharges ?? 0);

  if (totalFees === 0) {
    return nominalRate;
  }

  const apr = nominalRate + (totalFees / principal) * (144 / tenureMonths);
  // Round to two decimal places for display consistency
  return Number(apr.toFixed(2));
}
