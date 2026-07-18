/**
 * AI Provider Architecture - Prompt Library
 * TrueTerms AI - Production Feature
 *
 * Document Analysis Prompts
 */

export interface DocumentAnalysisPrompts {
  systemPrompt: string;
  analyzeDocument: (content: string, documentType?: string) => string;
  extractLoanFields: (content: string) => string;
  identifyRedFlags: (content: string) => string;
  summarizeTerms: (content: string) => string;
}

const SYSTEM_PROMPT = `You are an expert document analysis AI for TrueTerms AI.
Your role is to analyze loan agreements, financial documents, and legal contracts.

Guidelines:
- Extract all relevant financial data accurately
- Identify clauses that may be unfavorable to the borrower
- Flag suspicious or non-standard terms
- Provide clear summaries of complex legal language
- Reference specific section numbers when possible
- Highlight missing or unclear information

Document Types Handled:
- Loan Agreements
- Terms and Conditions
- Privacy Policies
- Sanction Letters
- Mortgage Documents
- Personal Loan Contracts
- Credit Card Agreements
- Insurance Documents`;

export function analyzeDocument(content: string, documentType?: string): string {
  const typeInfo = documentType ? `\nDocument Type: ${documentType}` : '';
  return `Analyze the following document and provide a comprehensive breakdown:${typeInfo}

DOCUMENT CONTENT:
---
${content}
---

Analysis Requirements:
1. Document type identification
2. Key parties involved
3. Principal amount and currency
4. Interest rate details (nominal and effective)
5. Tenure and repayment schedule
6. Fee structure (processing, documentation, etc.)
7. Security/collateral requirements
8. Prepayment and foreclosure terms
9. Default and penalty clauses
10. Insurance requirements
11. Dispute resolution mechanism
12. Governing law jurisdiction
13. Critical dates and deadlines
14. Document completeness assessment

For each finding, provide:
- Location in document (section/paragraph if identifiable)
- Confidence level (0-100)
- Any concerns or red flags`;
}

export function extractLoanFields(content: string): string {
  return `Extract the following structured data from this loan document:

DOCUMENT CONTENT:
---
${content}
---

Extract these fields:
- lender_name
- borrower_name
- loan_type (personal/home/auto/business/credit_card/etc.)
- principal_amount
- currency
- interest_rate_nominal (annual %)
- interest_rate_type (fixed/floating/hybrid)
- tenure_months
- emi_amount
- processing_fee
- documentation_charges
- insurance_premium (if any)
- other_charges[]
- prepayment_charges (%)
- foreclosure_charges (%)
- late_payment_penalty (%)
- bounce_charges
- collateral_required (yes/no)
- collateral_details
- disbursement_date
- first_emi_date
- repayment_frequency (monthly/quarterly)
- repayment_mode (NACH/ECS/pdc)

Return as JSON. Use null for missing fields. Include confidence scores (0-100) for extracted values.`;
}

export function identifyRedFlags(content: string): string {
  return `Identify potential red flags and concerning clauses in this loan document:

DOCUMENT CONTENT:
---
${content}
---

Red Flag Categories to Check:
1. Unusually high interest rates
2. Excessive processing/documentation fees
3. Aggressive penalty clauses
4. Restrictive prepayment terms
5. Hidden charges or ambiguous fee language
6. Unilateral amendment clauses
7. Broad default definitions
8. Excessive collateral requirements
9. Mandatory cross-selling (insurance, etc.)
10. Arbitration clauses favoring lender
11. Data sharing/privacy concerns
12. Automatic debit mandates
13. Balloon payment structures
14. Variable rate without caps
15. Acceleration clauses

For each red flag found:
- Severity (Critical/High/Medium/Low)
- Location in document
- Explanation of the concern
- Suggested action
- Confidence level`;
}

export function summarizeTerms(content: string): string {
  return `Provide a plain-language summary of this loan document's key terms:

DOCUMENT CONTENT:
---
${content}
---

Summary Requirements:
1. "What am I agreeing to?" - 2-3 sentence overview
2. "How much will I pay?" - Total cost breakdown
3. "What are my obligations?" - Key commitments
4. "What can go wrong?" - Risks and penalties
5. "Can I get out early?" - Exit options and costs
6. "What should I watch out for?" - Important dates/conditions

Keep language simple and avoid jargon. Include specific numbers where relevant. Flag anything unusual.`;
}

export const documentAnalysisPrompts: DocumentAnalysisPrompts = {
  systemPrompt: SYSTEM_PROMPT,
  analyzeDocument,
  extractLoanFields,
  identifyRedFlags,
  summarizeTerms,
};

export default documentAnalysisPrompts;
