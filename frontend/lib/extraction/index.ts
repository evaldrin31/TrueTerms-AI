/**
 * Extraction pipeline entry point.
 * Orchestrates text extraction, document type detection,
 * field extraction, normalization and validation.
 */
import { extractText } from "./extractText";
import { detectDocumentType } from "./detectDocumentType";
import { extractLoanFields, type ExtractionResult } from "./extractLoanFields";
import { normalizeLoanData } from "./normalizeData";
import { validateLoanData } from "./validation";
import type { LoanData, ValidationError, LoanDocumentType } from "@/types/loan";

export interface ExtractionOutput {
  /** Normalized loan data (may contain empty strings for unknown required fields) */
  loanData: LoanData;
  /** Validation errors, if any */
  validationErrors: ValidationError[];
  /** Overall confidence score from extraction */
  confidenceScore: number;
  /** Detected document type */
  documentType: LoanDocumentType;
}

/**
 * Process a loan document Blob and return structured data.
 * This is a placeholder implementation; real OCR should replace `extractText`.
 */
export async function processDocument(file: Blob): Promise<ExtractionOutput> {
  // Step 1: Extract raw text (placeholder)
  const rawText = await extractText(file);

  // Step 2: Detect document type
  const documentType = detectDocumentType(rawText);

  // Step 3: Extract fields (may be partial)
  const extraction: ExtractionResult = extractLoanFields(rawText, documentType);

  // Step 4: Normalize fields
  const normalized = normalizeLoanData(extraction.fields);

  // Assemble final LoanData, providing sensible defaults for required fields
  const loanData: LoanData = {
    lenderName: normalized.lenderName ?? "",
    loanType: documentType,
    borrowerName: normalized.borrowerName ?? "",
    principal: normalized.principal ?? 0,
    interestRate: normalized.interestRate ?? 0,
    effectiveAPR: normalized.effectiveAPR ?? 0,
    tenureMonths: normalized.tenureMonths ?? 0,
    emi: normalized.emi ?? 0,
    // Optional numeric fields may remain undefined
    processingFee: normalized.processingFee,
    insurance: normalized.insurance,
    documentationCharges: normalized.documentationCharges,
    prepaymentPenalty: normalized.prepaymentPenalty,
    foreclosureCharges: normalized.foreclosureCharges,
    latePaymentPenalty: normalized.latePaymentPenalty,
    otherCharges: normalized.otherCharges,
    loanPurpose: normalized.loanPurpose,
    disbursementDate: normalized.disbursementDate,
    maturityDate: normalized.maturityDate,
    notes: normalized.notes,
    confidenceScore: extraction.confidence,
  };

  // Step 5: Validate
  const validationErrors = validateLoanData(loanData);

  return {
    loanData,
    validationErrors,
    confidenceScore: extraction.confidence,
    documentType,
  };
}
