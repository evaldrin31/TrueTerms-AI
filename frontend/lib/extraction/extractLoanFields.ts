/**
 * Extracts loan fields from raw text.
 * Uses placeholder regex patterns to capture common loan terms.
 * Returns a partial LoanData object and a raw confidence score (0‑100).
 */
import { LoanDocumentType } from "@/types/loan";
import type { LoanData } from "@/types/loan";

export interface ExtractionResult {
  /** Extracted fields (may be partial) */
  fields: Partial<LoanData>;
  /** Confidence based on how many fields were matched (0‑100) */
  confidence: number;
  /** Detected document type */
  documentType: LoanDocumentType;
}

export function extractLoanFields(text: string, documentType: LoanDocumentType): ExtractionResult {
  const lowered = text.toLowerCase();
  const fields: Partial<LoanData> = {};
  let matches = 0;
  const total = 12; // number of fields we attempt to capture

  // Helper to extract first numeric group and return as string
  const capture = (regex: RegExp): string | undefined => {
    const m = regex.exec(lowered);
    return m ? m[1] : undefined;
  };

  // Principal – look for patterns like "loan amount: 50,00,000" or "principal ₹5,00,000"
  const principalStr = capture(/(?:loan amount|principal)[:\s]*₹?\s*([\d,]+(?:\.\d+)?)/i);
  if (principalStr) {
    fields.principal = Number(principalStr.replace(/,/g, ""));
    matches++;
  }

  // Interest Rate – e.g., "interest rate 8.5%"
  const interestStr = capture(/interest rate[:\s]*([\d.]+)%/i);
  if (interestStr) {
    fields.interestRate = Number(interestStr);
    matches++;
  }

  // Effective APR – e.g., "apr 8.72%"
  const aprStr = capture(/apr[:\s]*([\d.]+)%/i);
  if (aprStr) {
    fields.effectiveAPR = Number(aprStr);
    matches++;
  }

  // Tenure – months or years (convert years to months)
  const tenureMonthsStr = capture(/tenure[:\s]*([\d]+)\s*months?/i);
  const tenureYearsStr = capture(/tenure[:\s]*([\d]+)\s*years?/i);
  if (tenureMonthsStr) {
    fields.tenureMonths = Number(tenureMonthsStr);
    matches++;
  } else if (tenureYearsStr) {
    fields.tenureMonths = Number(tenureYearsStr) * 12;
    matches++;
  }

  // EMI – e.g., "emi ₹43,391"
  const emiStr = capture(/emi[:\s]*₹?\s*([\d,]+(?:\.\d+)?)/i);
  if (emiStr) {
    fields.emi = Number(emiStr.replace(/,/g, ""));
    matches++;
  }

  // Processing Fee
  const processingStr = capture(/processing fee[:\s]*₹?\s*([\d,]+(?:\.\d+)?)/i);
  if (processingStr) {
    fields.processingFee = Number(processingStr.replace(/,/g, ""));
    matches++;
  }

  // Insurance
  const insuranceStr = capture(/insurance[:\s]*₹?\s*([\d,]+(?:\.\d+)?)/i);
  if (insuranceStr) {
    fields.insurance = Number(insuranceStr.replace(/,/g, ""));
    matches++;
  }

  // Documentation Charges
  const docStr = capture(/documentation charge[s]?:[:\s]*₹?\s*([\d,]+(?:\.\d+)?)/i);
  if (docStr) {
    fields.documentationCharges = Number(docStr.replace(/,/g, ""));
    matches++;
  }

  // Prepayment Penalty
  const prepayStr = capture(/prepayment penalty[:\s]*₹?\s*([\d,]+(?:\.\d+)?)/i);
  if (prepayStr) {
    fields.prepaymentPenalty = Number(prepayStr.replace(/,/g, ""));
    matches++;
  }

  // Foreclosure Charges
  const foreclosureStr = capture(/foreclosure charge[s]?:[:\s]*₹?\s*([\d,]+(?:\.\d+)?)/i);
  if (foreclosureStr) {
    fields.foreclosureCharges = Number(foreclosureStr.replace(/,/g, ""));
    matches++;
  }

  // Late Payment Penalty
  const lateStr = capture(/late payment penalty[:\s]*₹?\s*([\d,]+(?:\.\d+)?)/i);
  if (lateStr) {
    fields.latePaymentPenalty = Number(lateStr.replace(/,/g, ""));
    matches++;
  }

  // Other Charges – catch‑all after "other charges" label
  const otherStr = capture(/other charge[s]?:[:\s]*₹?\s*([\d,]+(?:\.\d+)?)/i);
  if (otherStr) {
    fields.otherCharges = Number(otherStr.replace(/,/g, ""));
    matches++;
  }

  const confidence = Math.round((matches / total) * 100);

  return {
    fields,
    confidence,
    documentType,
  };
}
