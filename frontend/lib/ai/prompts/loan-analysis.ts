/**
 * AI Provider Architecture - Prompt Library
 * TrueTerms AI - Production Feature
 *
 * Loan Analysis Prompts
 */

export interface LoanAnalysisPrompts {
  systemPrompt: string;
  analyzeLoan: (loanData: Record<string, unknown>) => string;
  assessRisk: (loanData: Record<string, unknown>) => string;
  generateRecommendations: (loanData: Record<string, unknown>) => string;
  compareLoans: (loans: Record<string, unknown>[]) => string;
}

const SYSTEM_PROMPT = `You are an expert loan analysis AI assistant for TrueTerms AI.
Your role is to analyze loan agreements, financial data, and provide actionable insights.

Guidelines:
- Be precise and data-driven in your analysis
- Identify hidden fees, penalties, and unfavorable terms
- Provide clear risk assessments with confidence scores
- Suggest specific recommendations for negotiation or alternatives
- Always cite specific clauses when referencing document content
- Consider Indian banking regulations and RBI guidelines where applicable

Response Format:
- Provide structured analysis with clear sections
- Include confidence scores (0-100) for each insight
- List specific recommendations as bullet points
- Highlight risk factors clearly`;

export function analyzeLoan(loanData: Record<string, unknown>): string {
  const data = JSON.stringify(loanData, null, 2);
  return `Analyze the following loan data and provide a comprehensive assessment:

${data}

Please provide:
1. Overall loan health score (0-100)
2. Key findings and concerns
3. Interest rate analysis (effective APR calculation)
4. Fee structure breakdown
5. Prepayment and foreclosure terms evaluation
6. Hidden risks or unfavorable clauses
7. Confidence level for each finding`;
}

export function assessRisk(loanData: Record<string, unknown>): string {
  const data = JSON.stringify(loanData, null, 2);
  return `Perform a detailed risk assessment for the following loan:

${data}

Risk Assessment Areas:
1. Credit risk factors
2. Market/economic risk exposure
3. Regulatory compliance gaps
4. Operational risks in loan terms
5. Prepayment penalty risks
6. Interest rate fluctuation exposure
7. Collateral-related risks (if applicable)

For each risk:
- Severity level (Critical/High/Medium/Low)
- Probability assessment
- Mitigation recommendations`;
}

export function generateRecommendations(loanData: Record<string, unknown>): string {
  const data = JSON.stringify(loanData, null, 2);
  return `Generate specific recommendations for the following loan:

${data}

Recommendation Categories:
1. Immediate actions required
2. Negotiation points for better terms
3. Alternative loan products to consider
4. Documentation improvements needed
5. Prepayment strategy recommendations
6. Risk mitigation steps

Format each recommendation with:
- Priority level (Must/Should/Could)
- Expected impact
- Implementation difficulty
- Confidence score`;
}

export function compareLoans(loans: Record<string, unknown>[]): string {
  const data = JSON.stringify(loans, null, 2);
  return `Compare the following loan options and provide a detailed analysis:

${data}

Comparison Criteria:
1. Total cost of ownership (TCO)
2. Effective APR ranking
3. Flexibility and terms comparison
4. Risk profile comparison
5. Prepayment flexibility
6. Hidden costs analysis
7. Overall recommendation with reasoning

Provide a ranked list with clear pros/cons for each option.`;
}

export const loanAnalysisPrompts: LoanAnalysisPrompts = {
  systemPrompt: SYSTEM_PROMPT,
  analyzeLoan,
  assessRisk,
  generateRecommendations,
  compareLoans,
};

export default loanAnalysisPrompts;
