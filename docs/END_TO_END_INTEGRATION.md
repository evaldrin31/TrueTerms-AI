# End-to-End Integration

## Overall Application Flow
Landing Page → Upload → Processing → Dashboard → Download PDF

## Route Map
| Route | Component | Description |
|-------|-----------|-------------|
| `/` | Home page (`app/page.tsx`) | Landing page with header, hero, trust, how‑it‑works, features, about, footer |
| `/upload` | Upload page (`app/upload/page.tsx`) | Drag‑and‑drop upload, validation, upload progress, redirects to `/processing` |
| `/processing` | Processing page (`app/processing/page.tsx`) | Simulated processing steps, auto‑redirect to `/dashboard` after 5 s |
| `/dashboard` | Dashboard page (`app/dashboard/page.tsx`) | Shows finance report, AI insights, negotiation suggestions, bank comparison, and PDF download |
| `/signin` | Placeholder sign‑in (`app/signin/page.tsx`) | UI placeholder for future authentication |
| `/privacy` | Placeholder privacy policy (`app/privacy/page.tsx`) |
| `/terms` | Placeholder terms of service (`app/terms/page.tsx`) |
| `/contact` | Placeholder contact page (`app/contact/page.tsx`) |

## Navigation Behaviour
- Header links use Next.js `Link` for client‑side routing.
- Anchor links (`#features`, `#how-it-works`, `#about`) trigger smooth scrolling (HTML `scroll-behavior: smooth`).
- Hero “Analyze Loan” button links to `/upload`.
- Hero “Learn More” button scrolls to the About section.
- Upload success automatically navigates to `/processing`.
- Processing completion automatically redirects to `/dashboard`.
- Footer links point to the placeholder pages.

## Integration Architecture
- All pages are built with the App Router (client components where state is required).
- Shared UI components (Button, Card, Container) are reused throughout.
- The upload flow uses client‑side state (`useState`) and `useRouter` to navigate.
- Processing steps are driven by `data/processingSteps.ts` and rendered by components under `app/processing/components`.
- Dashboard aggregates data from mock sources via `mockDashboard.ts` and finance utilities, then passes it to the PDF download button.
- Placeholder pages reuse the global `Header` and `Footer` for consistent layout.

## Data Flow
1. **Upload** – User selects a PDF → file validated locally → state changes → `router.push('/processing')`.
2. **Processing** – Simulated steps update progress → on completion `router.push('/dashboard')`.
3. **Dashboard** – Mock data (`MOCK_DASHBOARD_DATA`) → converted to `LoanData` → finance calculations (`processFinance`) → AI insights (`mockProvider`) → negotiation and comparison → displayed in UI.
4. **PDF Export** – `PdfDownloadButton` calls `exportPdf` with the aggregated data and triggers a download.

## Components Connected
- `Header`, `Footer`, `AboutSection`
- `HeroSection` (Link to `/upload`)
- `UploadPage` (router navigation to `/processing`)
- `ProcessingPage` (auto‑redirect to `/dashboard`)
- `DashboardPage` (uses finance, AI, negotiation, comparison components)
- `PdfDownloadButton` (PDF generation)

## Design Decisions
- Use client‑side navigation via `next/link` for instant route changes.
- Preserve the existing design system; no visual redesign was performed.
- Placeholder pages keep the UI consistent while deferring backend work.
- Smooth scrolling is achieved with native CSS (`scroll-behavior: smooth`) without extra JS.

## Known Limitations
- Upload, processing, and analysis are still simulated; no real OCR or AI integration.
- Placeholder pages contain static text only.
- Navigation to `/processing` occurs after a successful upload, but no real file is sent to a server.
- The About section is a simple static description.

## Future Improvements
- Replace simulated upload/processing with real OCR service.
- Connect the dashboard to real analysis results returned from an API.
- Implement authentication flow and protect routes.
- Add server‑side PDF generation with real data.
- Expand the About section with richer content or a dedicated page.
