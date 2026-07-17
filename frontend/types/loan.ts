export type LoanDocumentType =
  | "home"
  | "personal"
  | "vehicle"
  | "education"
  | "business"
  | "credit-card"
  | "unknown";

/**
 * Structured representation of a loan's key terms.
 * All numeric values are in their normalized form (e.g., amounts as numbers in INR,
 * percentages as numbers 0‑100, months as integer).
 */
export interface LoanData {
  /** Name of the lending institution */
  lenderName: string;
  /** Type of loan (home, personal, etc.) */
  loanType: LoanDocumentType;
  /** Borrower's full name */
  borrowerName: string;
  /** Principal amount in INR */
  principal: number;
  /** Annual interest rate as percentage (e.g., 8.5) */
  interestRate: number;
  /** Effective APR as percentage */
  effectiveAPR: number;
  /** Tenure in months */
  tenureMonths: number;
  /** Equated Monthly Installment amount in INR */
  emi: number;
  /** Processing fee amount in INR */
  processingFee?: number;
  /** Insurance amount in INR */
  insurance?: number;
  /** Documentation charges in INR */
  documentationCharges?: number;
  /** Pre‑payment penalty amount in INR */
  prepaymentPenalty?: number;
  /** Foreclosure charges in INR */
  foreclosureCharges?: number;
  /** Late‑payment penalty in INR */
  latePaymentPenalty?: number;
  /** Any other charges not covered above */
  otherCharges?: number;
  /** Purpose of the loan (e.g., "purchase home") */
  loanPurpose?: string;
  /** Date when funds are disbursed (ISO string) */
  disbursementDate?: string;
  /** Date when loan matures (ISO string) */
  maturityDate?: string;
  /** Additional free‑form notes */
  notes?: string;
  /** Overall confidence of extraction (0‑100) */
  confidenceScore: number;
}

/** Validation error for a specific field */
export interface ValidationError {
  /** Field name that failed validation */
  field: keyof LoanData;
  /** Human‑readable message */
  message: string;
}
