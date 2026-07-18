/**
 * AI Provider Architecture - Prompt Library
 * TrueTerms AI - Production Feature
 *
 * Recommendations Prompts
 */

export interface RecommendationsPrompts {
  systemPrompt: string;
  recommendLoans: (userProfile: Record<string, unknown>) => string;
  suggestAlternatives: (currentLoan: Record<string, unknown>) => string;
  optimizeTerms: (loanData: Record<string, unknown>, goals: string[]) => string;
  compareProducts: (products: Record<string, unknown>[]) => string;
}

const SYSTEM_PROMPT = `You are a recommendation engine for TrueTerms AI.
Your role is to provide personalized loan and financial product recommendations.

Guidelines:
- Prioritize user's financial well-being over lender profits
- Consider complete financial picture, not just loan terms
- Be transparent about trade-offs and risks
- Provide evidence-based recommendations
- Respect user constraints and preferences
- Consider Indian market context and regulations

Recommendation Criteria:
- Total cost of ownership
- Flexibility and exit options
- Reputation and service quality of lender
- Alignment with user's financial goals
- Risk profile match
- Regulatory compliance and consumer protection`;

export function recommendLoans(userProfile: Record<string, unknown>): string {
  const profile = JSON.stringify(userProfile, null, 2);
  return `Generate personalized loan recommendations based on this user profile:

USER PROFILE:
---
${profile}
---

Recommendations Required:
1. Best overall loan option with reasoning
2. Lowest cost option
3. Most flexible option
4. Safest/lowest risk option
5. Best for user's specific situation

For each recommendation:
- Loan type and ideal lender category
- Expected interest rate range
- Key features that match user's profile
- Potential savings vs. average market rates
- Risk assessment
- Confidence score (0-100)
- Prerequisites for approval

Consider:
- Credit score impact
- Income stability
- Existing debt obligations
- Loan purpose
- Repayment capacity
- Future financial plans`;
}

export function suggestAlternatives(currentLoan: Record<string, unknown>): string {
  const loan = JSON.stringify(currentLoan, null, 2);
  return `Suggest better alternatives to the current loan:

CURRENT LOAN:
---
${loan}
---

Alternative Scenarios:
1. Refinancing options (balance transfer)
2. Prepayment strategy for savings
3. Negotiation points for current lender
4. Alternative products (if different loan type is better)
5. Government schemes eligibility

For each alternative:
- Expected savings amount
- Switch costs (if applicable)
- Eligibility requirements
- Process complexity
- Timeline to benefit
- Risk considerations
- Confidence score

Provide clear "switch if..." guidance.`;
}

export function optimizeTerms(
  loanData: Record<string, unknown>,
  goals: string[]
): string {
  const loan = JSON.stringify(loanData, null, 2);
  const goalsStr = goals.join(', ');
  return `Optimize loan terms based on user goals:

LOAN DATA:
---
${loan}
---

OPTIMIZATION GOALS:
${goalsStr}

Optimization Recommendations:
1. Ideal interest rate target
2. Optimal tenure adjustment
3. Fee negotiation priorities
4. Prepayment term improvements
5. Documentation simplifications
6. Repayment schedule customization

For each recommendation:
- Current vs. optimized value
- Expected impact on goals
- Negotiation approach
- Likelihood of success
- Fallback positions
- Confidence score

Prioritize by:
- Impact on user's primary goal
- Negotiation feasibility
- Speed of implementation`;
}

export function compareProducts(products: Record<string, unknown>[]): string {
  const productsStr = JSON.stringify(products, null, 2);
  return `Compare these financial products and provide ranked recommendations:

PRODUCTS TO COMPARE:
---
${productsStr}
---

Comparison Framework:
1. Total cost analysis (5-year projection)
2. Feature comparison matrix
3. Flexibility assessment
4. Risk evaluation
5. Service quality indicators
6. Exit cost analysis

Rank by:
- Best overall value
- Lowest total cost
- Highest flexibility
- Lowest risk
- Best for first-time users
- Best for experienced borrowers

Include:
- Winner for each category with justification
- Situation-based recommendations ("Choose X if...")
- Deal-breakers for each product
- Confidence scores
- Final recommendation with reasoning`;
}

export const recommendationsPrompts: RecommendationsPrompts = {
  systemPrompt: SYSTEM_PROMPT,
  recommendLoans,
  suggestAlternatives,
  optimizeTerms,
  compareProducts,
};

export default recommendationsPrompts;
