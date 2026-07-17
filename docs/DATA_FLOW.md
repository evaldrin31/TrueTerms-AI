# Data Flow Overview

## High‑level Flow
1. **Upload Page (`/upload`)** – User selects a PDF (mocked). The file is validated locally and stored in memory.
2. **Processing Page (`/processing`)** – The UI drives a configuration‑driven pipeline defined in `data/processingSteps.ts`. Each step updates UI state and simulates work using `setTimeout`.
3. **Finance Engine** – After the simulated processing step finishes, the finance engine (`frontend/lib/finance/index.ts`) is invoked:
   - `calculateEMI` → computes monthly installment.
   - `calculateAPR` → derives effective APR.
   - `calculateTrueCost` → aggregates principal, interest, fees, and insurance.
   - `calculateLoanHealthScore` → scores the loan (see **SCORING_MODEL.md**).
   - `assessRisks` → builds a risk list.
   - `generateRecommendation` → chooses a recommendation based on health score and risks.
4. **Dashboard Page (`/dashboard`)** – Consumes the result of the finance engine. In the current UI the data comes from the static mock file `data/mockDashboard.ts`. The dashboard components display:
   - Loan health score
   - Recommendation
   - Executive summary
   - Detailed loan overview, true‑cost breakdown, hidden charges, risk analysis and insights.

## Component Interaction Diagram (textual)
```
Upload (client) → validation → mock file → setProcessing(true)
   |
   v
Processing (client) → reads `data/processingSteps.ts`
   |  (each step) -> UI update (ProgressBar, Timeline)
   v
Finance Engine (frontend/lib/finance/*) ← receives LoanData (mock or real)
   |   ├─ calculateEMI
   |   ├─ calculateAPR
   |   ├─ calculateTrueCost
   |   ├─ calculateLoanHealthScore
   |   ├─ assessRisks
   |   └─ generateRecommendation
   v
Dashboard (client) ← imports `data/mockDashboard.ts`
```

## Data Sources
- **User PDF** – Not persisted; only used for UI state.
- **Processing configuration** – `frontend/data/processingSteps.ts` defines nine steps with icons and estimated durations.
- **Mock loan data** – `frontend/data/mockDashboard.ts` provides a complete `DashboardData` object used by the dashboard components.
- **Finance Engine** – Pure TypeScript functions, no external services.

## Future Real‑Data Path
When OCR + AI extraction is implemented the flow will change to:
```
Upload → serverless OCR endpoint → extracted text → AI analysis → Finance Engine (real data) → Dashboard
```