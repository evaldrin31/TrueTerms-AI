/**
 * Generates static plain‑language definitions for key financial terminology.
 * This does not depend on input data – the definitions are required by the spec.
 */
export function generatePlainLanguageExplanation(): string {
  return `
    **APR** – Annual Percentage Rate, the total cost of borrowing expressed as an annual percentage.
    **Foreclosure** – The process where the lender takes possession of the collateral if the borrower defaults.
    **Prepayment** – Paying off the loan before the scheduled term; may incur a penalty.
    **Processing Fee** – Administrative charge collected by the lender for handling the loan application.
    **Floating Interest** – Interest rate that can change over time, usually linked to a benchmark.
    **Fixed Interest** – Interest rate that remains constant for the entire loan term.
    **Late Payment Charges** – Fees applied when an EMI payment is missed or delayed.
  `.trim();
}

/**
 * Generates placeholder confidence levels for each extracted field.
 * In a real implementation these would be derived from OCR confidence scores.
 */
export function generateConfidenceNotes(): Record<string, "High" | "Medium" | "Low"> {
  // Provide a static map covering the main fields.
  return {
    principal: "High",
    interestRate: "High",
    effectiveAPR: "Medium",
    tenureMonths: "High",
    processingFee: "Medium",
    insurance: "Medium",
    documentationCharges: "Low",
    prepaymentPenalty: "Low",
    foreclosureCharges: "Low",
    latePaymentPenalty: "Low",
    otherCharges: "Low",
  };
}
