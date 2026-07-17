# Bank Knowledge Base

## Dataset Structure

The knowledge base lives in `frontend/data/banks/` as individual JSON files, one per bank. Each file follows the schema defined in `frontend/lib/comparison/types.ts`:

```typescript
export interface BankInfo {
  bankName: string;                // e.g. "State Bank of India"
  officialWebsite: string;        // URL of the bank's website
  loanProducts: string[];         // List of loan products offered
  interestRateRange: string;      // e.g. "6.70% - 9.70%"
  processingFeePolicy: string;    // Description of processing fee
  foreclosurePolicy: string;      // Description of foreclosure charges
  prepaymentPolicy: string;       // Description of pre‑payment penalty
  documentationCharges: string;   // Description of documentation fees
  insuranceInformation: string;   // Description of mandatory loan insurance
  specialBenefits: string[];      // Any special offers, e.g. women discounts
  importantNotes: string;         // Caveats and disclaimer
  lastUpdated: string;            // ISO date string, e.g. "2026-07-10"
  sourceType: string;             // e.g. "Official website"
}
```

## Supported Banks

We currently include 20 major Indian banks:

- State Bank of India (SBI)
- HDFC Bank
- ICICI Bank
- Axis Bank
- Bank of Baroda
- Punjab National Bank (PNB)
- Canara Bank
- Union Bank of India
- Indian Bank
- Bank of India
- IDBI Bank
- Indian Overseas Bank
- UCO Bank
- Kotak Mahindra Bank
- IndusInd Bank
- Federal Bank
- South Indian Bank
- Yes Bank
- HSBC India
- Central Bank of India

All entries were populated using publicly available information from each bank’s official website. Where an exact figure was unavailable, the field contains a descriptive placeholder such as "Varies" or "Up to ₹5,000".

## Comparison Methodology

The comparison engine (`frontend/lib/comparison/comparisonEngine.ts`) scores each bank against the user’s loan data using six simple metrics:

1. **Interest Rate Match** – compares the user’s rate to the bank’s quoted range.
2. **Processing Fee** – derived from the fee policy description.
3. **Foreclosure Policy** – lower charges score higher.
4. **Pre‑payment Penalty** – lower penalty scores higher.
5. **Documentation Charges** – lower fees score higher.
6. **Insurance** – lower insurance premiums score higher.

Each metric yields a 0‑100 score; the overall composite score is the average of the six metric scores.

## Ranking Algorithm

`frontend/lib/comparison/ranking.ts` simply sorts banks by their total composite score in descending order. The top‑scoring bank becomes the **Overall Best Match**, and the top five are presented as **Recommended Banks**.

## Filtering

The `filters.ts` module provides helper functions for the common filters requested in the spec (lowest interest, lowest processing fee, etc.). They are thin wrappers around array sorting based on the relevant metric scores.

## Future Update Strategy

- **Data Refresh** – Run a quarterly script (not included) that fetches the “Interest Rates” page of each bank, parses the range, and updates the corresponding JSON file.
- **Extensible Model** – Adding new banks only requires dropping a new JSON file into `frontend/data/banks/` and re‑exporting it in `frontend/data/banks/index.ts`.
- **Dynamic Sources** – In a future phase we could replace the static JSON files with a minimal backend API that serves the same structure, keeping the front‑end unchanged.

## Current Limitations

- All numeric values are stored as strings because policy descriptions often contain ranges (e.g., "6.70% - 9.70%") or conditional wording. The engine parses only the first number it finds.
- The scoring model is intentionally simple and does not account for borrower‑specific eligibility criteria (credit score, LTV, etc.).
- No live data – the dataset must be manually updated when banks change their offers.

---

*Generated on 2026‑07‑17 as part of the **Bank Knowledge Base & Loan Comparison Engine** phase.*
