/**
 * Normalization utilities to convert raw extracted strings into
 * typed, consistent values for {@link LoanData}.
 */
import type { LoanData } from "@/types/loan";

/** Convert a currency string like "₹5,00,000" or "5,00,000" to number */
export function normalizeCurrency(value: string | undefined): number | undefined {
  if (!value) return undefined;
  const cleaned = value.replace(/[₹,\s]/g, "");
  const num = Number(cleaned);
  return isNaN(num) ? undefined : num;
}

/** Convert a percentage string like "8.5%" to number */
export function normalizePercentage(value: string | undefined): number | undefined {
  if (!value) return undefined;
  const cleaned = value.replace(/%/g, "");
  const num = Number(cleaned);
  return isNaN(num) ? undefined : num;
}

/** Convert a date string to ISO (YYYY-MM-DD). Returns undefined if unparsable */
export function normalizeDate(value: string | undefined): string | undefined {
  if (!value) return undefined;
  const timestamp = Date.parse(value);
  if (isNaN(timestamp)) return undefined;
  return new Date(timestamp).toISOString().split("T")[0];
}

/** Apply normalization to a partial LoanData object */
export function normalizeLoanData(partial: Partial<LoanData>): Partial<LoanData> {
  const normalized: Partial<LoanData> = { ...partial };
  // Fields that are currency numbers
  const currencyFields: (keyof LoanData)[] = [
    "principal",
    "emi",
    "processingFee",
    "insurance",
    "documentationCharges",
    "prepaymentPenalty",
    "foreclosureCharges",
    "latePaymentPenalty",
    "otherCharges",
  ];
  for (const field of currencyFields) {
    const val = (partial as Record<keyof LoanData, unknown>)[field];
    if (typeof val === "string") {
      (normalized as Record<keyof LoanData, unknown>)[field] = normalizeCurrency(val);
    }
  }
  // Percentage fields
  const percentFields: (keyof LoanData)[] = ["interestRate", "effectiveAPR"];
  for (const field of percentFields) {
    const val = (partial as Record<keyof LoanData, unknown>)[field];
    if (typeof val === "string") {
      (normalized as Record<keyof LoanData, unknown>)[field] = normalizePercentage(val);
    }
  }
  // Date fields
  const dateFields: (keyof LoanData)[] = ["disbursementDate", "maturityDate"];
  for (const field of dateFields) {
    const val = (partial as Record<keyof LoanData, unknown>)[field];
    if (typeof val === "string") {
      (normalized as Record<keyof LoanData, unknown>)[field] = normalizeDate(val);
    }
  }
  return normalized;
}
