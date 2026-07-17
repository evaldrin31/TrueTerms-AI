# Scoring Model Overview

## Purpose
The **Scoring Model** defines how the **Loan Health Score** is calculated. It is a deterministic, rule‑based algorithm that evaluates a loan agreement using key financial and contractual factors. The result is a numeric score (0‑100) and an associated grade that informs the recommendation engine.

## Input Data (`LoanData`)
The algorithm expects a `LoanData` object (see `frontend/types/loan.ts`) with the following relevant fields:
- `principal` – Loan amount (INR)
- `interestRate` – Annual nominal interest rate (percentage)
- `effectiveAPR` – Effective Annual Percentage Rate (percentage)
- `tenureMonths` – Loan tenure in months
- Optional fees (may be `undefined`):
  - `processingFee`
  - `insurance`
  - `documentationCharges`
  - `prepaymentPenalty`
  - `foreclosureCharges`
  - `latePaymentPenalty`
  - `otherCharges`

## Scoring Procedure (`frontend/lib/finance/loanHealthScore.ts`)
The score starts at **100** and deductions are applied in sequence. All deductions are additive and the final value is clamped to the range **0‑100**.

### 1. Interest Rate Deduction
| Rate (%) | Deduction | Reason |
|----------|-----------|--------|
| ≤ 5      | 0         | Excellent rate |
| ≤ 7      | -5        | Moderate rate |
| ≤ 9      | -10       | High rate |
| > 9      | -20       | Very high rate |\n
### 2. APR Gap Deduction
`aprGap = effectiveAPR - interestRate`
| APR Gap | Deduction | Reason |
|---------|-----------|--------|
| > 5%    | -20       | Significant APR discrepancy |
| > 2%    | -10       | Moderate APR discrepancy |
| > 0%    | -5        | Slight APR discrepancy |
| ≤ 0%    | 0         | No gap |

### 3. Hidden Charges Deduction
All fees are summed and expressed as a percentage of the principal:
`hiddenPct = (totalHidden / principal) * 100`
| Hidden % of Principal | Deduction | Reason |
|----------------------|-----------|--------|
| > 5 %                | -15       | Substantial hidden costs |
| > 2 %                | -10       | Moderate hidden costs |
| > 0 %                | -5        | Some hidden costs |
| 0 %                  | 0         | No hidden fees |

### 4. Penalty Clauses Deduction
| Clause | Condition | Deduction |
|--------|-----------|-----------|
| Pre‑payment penalty | `prepaymentPenalty` > 0 | -5 |
| Foreclosure penalty | `foreclosureCharges` > 0 | -5 |

### 5. Documentation Transparency
If `documentationCharges` is missing or zero, the score is reduced:
- Deduction: **-3** (lack of clear documentation fees)

### 6. Tenure Flexibility
Loans with a tenure longer than **20 years (240 months)** are penalised:
- Deduction: **-5** (reduced flexibility)

### 7. Score Bounds
After all deductions:
```typescript
if (score < 0) score = 0;
if (score > 100) score = 100;
```

## Grade Mapping
The final numeric score maps to a qualitative grade:
- **≥ 90** → *Excellent*
- **≥ 75** → *Good*
- **≥ 60** → *Moderate*
- **< 60** → *Poor*

## Example
For the mock loan data (`data/mockDashboard.ts`):
- Principal: 5 000 000 ₹
- Interest Rate: 8.5 %
- Effective APR: 8.72 %
- Hidden fees ≈ 1.5 % of principal
- Penalties present (pre‑payment & foreclosure)
- Tenure: 240 months
The algorithm yields a **Loan Health Score of 82** (grade *Good*) with reasons explaining each deduction.

## Maintenance
- The logic lives in `frontend/lib/finance/loanHealthScore.ts`. Any change to the scoring factors should be reflected here and documented in this file.
- The scoring model is deterministic and does not depend on external services, making it safe for offline UI‑only operation.
