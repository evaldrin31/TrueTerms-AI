/**
 * Types for the Bank Knowledge Base and Loan Comparison Engine.
 */

export interface BankInfo {
  /** Name of the bank */
  bankName: string;
  /** Official website URL */
  officialWebsite: string;
  /** Loan products offered */
  loanProducts: string[];
  /** Interest rate range as a string, e.g. "6.70% - 9.70%" */
  interestRateRange: string;
  /** Processing fee policy description */
  processingFeePolicy: string;
  /** Foreclosure policy description */
  foreclosurePolicy: string;
  /** Pre‑payment policy description */
  prepaymentPolicy: string;
  /** Documentation charges description */
  documentationCharges: string;
  /** Insurance information description */
  insuranceInformation: string;
  /** Special benefits offered by the bank */
  specialBenefits: string[];
  /** Important notes */
  importantNotes: string;
  /** Date of last update (ISO string) */
  lastUpdated: string;
  /** Source type (e.g., "Official website") */
  sourceType: string;
}

/** Result of evaluating a single bank against a user's loan */
export interface BankComparisonResult {
  /** Bank information */
  bank: BankInfo;
  /** Score for interest rate match (higher is better) */
  interestScore: number;
  /** Score for processing fee match */
  processingFeeScore: number;
  /** Score for foreclosure policy match */
  foreclosureScore: number;
  /** Score for pre‑payment policy match */
  prepaymentScore: number;
  /** Score for documentation charges match */
  documentationScore: number;
  /** Score for insurance information match */
  insuranceScore: number;
  /** Total composite score (0–100) */
  totalScore: number;
  /** Strengths of this bank for the given loan */
  strengths: string[];
  /** Weaknesses of this bank for the given loan */
  weaknesses: string[];
  /** Estimated monetary savings compared to the user's current loan (optional) */
  estimatedSavings?: number;
}

/** Overall comparison output */
export interface ComparisonOutput {
  /** Overall best match */
  overallBestMatch: BankComparisonResult;
  /** Top 5 recommended banks */
  top5: BankComparisonResult[];
  /** Full ranked list (comparison table) */
  rankedList: BankComparisonResult[];
}

/** Supported filter types */
export type FilterType =
  | "lowestInterest"
  | "lowestApr"
  | "lowestProcessingFee"
  | "lowestEmi"
  | "highestLoanHealth"
  | "bestOverall";

/** Filtering function signature */
export type FilterFunction = (list: BankComparisonResult[]) => BankComparisonResult[];
