# Personalized Financial Analysis

## Architecture

- **Pure Functions:** All analysis modules under `frontend/lib/analysis` are pure functions with no side‑effects.
- **Single Responsibility:** Each module (affordability, cashflow, risk forecast, future savings, action plan, financial profile) handles a distinct piece of the analysis.
- **Provider‑Agnostic:** The engine consumes existing `LoanData`, `FinanceReport`, `AIInsights`, `NegotiationResult`, and `BankComparisonResult` objects without duplicating calculations.
- **Composable:** `runAnalysisEngine` orchestrates these modules and returns a comprehensive `PersonalizedFinancialAnalysis` object.

## Data Flow

1. **Mock Data** (`data/mockDashboard.ts`) → `loanDataFromMock` → `LoanData`.
2. **Finance Engine** (`lib/finance/index.ts`) processes `LoanData` → `FinanceReport`.
3. **Negotiation Engine** (`lib/negotiation`) → `NegotiationResult`.
4. **Bank Comparison** (`lib/comparison`) → `BankComparisonResult`.
5. **AI Insights** (`lib/ai/provider`) → `AIInsights`.
6. **Analysis Engine** (`lib/analysis/analysisEngine.ts`) consumes all above and produces `PersonalizedFinancialAnalysis`.
7. **Dashboard UI** displays results via new components:
   - `FinancialHealthGauge`
   - `FutureSavingsCard`
   - `ActionPlanCard`
   - `FinancialAnalysisCard`

## Analysis Logic

- **Financial Profile Classification** (`financialProfile.ts`) maps the loan health score to a high‑level profile (Excellent, Healthy, Moderate, Needs Improvement, High Risk).
- **Affordability** (`affordability.ts`) classifies loan burden based on EMI relative to loan principal.
- **Cashflow Impact** (`cashflow.ts`) calculates monthly cash‑outflow, first‑month interest, and principal portions.
- **Risk Forecast** (`riskForecast.ts`) provides a textual risk outlook based on the health grade.
- **Future Savings** (`futureSavings.ts`) estimates potential savings from lower APR, negotiation, early repayment, reduced processing fees, and better bank selection using heuristic percentages.
- **Action Plan** (`actionPlan.ts`) aggregates negotiation suggestions, AI‑generated questions, and bank‑comparison recommendations into a prioritized list.
- **Analysis Engine** (`analysisEngine.ts`) ties everything together, computing scores, classifications, savings, and assembling a human‑readable short summary and detailed explanation.

## Scoring Model

The engine reuses the existing **Loan Health Score** model defined in `docs/SCORING_MODEL.md`. The score and grade are the basis for:
- Financial profile classification.
- Risk forecast text.
- Part of the short summary.

## Future Improvements

- Replace heuristic calculations in `futureSavings.ts` with data‑driven models once real back‑end data is available.
- Incorporate user‑specific preferences (e.g., risk tolerance) into affordability and action plan decisions.
- Add unit tests for each analysis module.
- Enable configurable thresholds for affordability/risk categories.
- Internationalization of explanations and summaries.

## Known Limitations

- Savings estimates are heuristic and may not reflect actual renegotiation outcomes.
- Affordability classification uses a simple EMI‑to‑principal ratio; real affordability would consider income and other liabilities.
- Risk forecast text is limited to four grades.
- The engine currently operates on mock data; real data integration will be required in later phases.
