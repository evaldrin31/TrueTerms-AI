/**
 * Validation utilities for {@link LoanData}.
 * Provides simple rule checks returning an array of ValidationError.
 */
import type { LoanData } from "@/types/loan";
import type { ValidationError } from "@/types/loan";

/** Validate required fields and basic ranges */
export function validateLoanData(data: LoanData): ValidationError[] {
  const errors: ValidationError[] = [];

  // Required string fields
  if (!data.lenderName) {
    errors.push({ field: "lenderName", message: "Lender name is required" });
  }
  if (!data.loanType || data.loanType === "unknown") {
    errors.push({ field: "loanType", message: "Loan type could not be detected" });
  }
  if (!data.borrowerName) {
    errors.push({ field: "borrowerName", message: "Borrower name is required" });
  }

  // Numerical ranges
  if (data.principal !== undefined && (data.principal <= 0 || isNaN(data.principal))) {
    errors.push({ field: "principal", message: "Principal must be a positive number" });
  }
  if (data.interestRate !== undefined && (data.interestRate < 0 || data.interestRate > 100)) {
    errors.push({ field: "interestRate", message: "Interest rate must be between 0 and 100%" });
  }
  if (data.effectiveAPR !== undefined && (data.effectiveAPR < 0 || data.effectiveAPR > 100)) {
    errors.push({ field: "effectiveAPR", message: "APR must be between 0 and 100%" });
  }
  if (data.tenureMonths !== undefined && (data.tenureMonths <= 0 || data.tenureMonths > 600)) {
    errors.push({ field: "tenureMonths", message: "Tenure must be a positive number of months" });
  }

  // Date consistency (if both provided, disbursement before maturity)
  if (data.disbursementDate && data.maturityDate) {
    const d1 = Date.parse(data.disbursementDate);
    const d2 = Date.parse(data.maturityDate);
    if (!isNaN(d1) && !isNaN(d2) && d1 >= d2) {
      errors.push({
        field: "maturityDate",
        message: "Maturity date must be after disbursement date",
      });
    }
  }

  // Confidence score bounds
  if (data.confidenceScore < 0 || data.confidenceScore > 100) {
    errors.push({ field: "confidenceScore", message: "Confidence score must be 0‑100" });
  }

  return errors;
}
