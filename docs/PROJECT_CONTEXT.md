# TrueTerms AI - Project Context

## Project Overview
**TrueTerms AI** is an AI-Powered Loan Decision Intelligence Platform that helps users understand loan agreements before signing.

**Tagline:** "Know the True Cost Before You Sign."

**Current Version:** v0.5.0

## Design Philosophy
- Premium banking-style aesthetic
- Clean, professional, trustworthy
- Inspired by: Razorpay Dashboard, CRED, HDFC Digital Banking, Zerodha
- Avoid: Neon colors, heavy gradients, glassmorphism, AI-style glowing effects, futuristic designs

## Tech Stack
- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- React 19
- Lucide Icons

## Design System
### Colors
- Primary: Deep Navy (`#1e3a5f`)
- Background: Very Light Gray (`#f8f9fa`)
- Cards: White
- Accent: Muted Gold (`#c9a962`)
- Status: Green (`#10b981`), Amber (`#f59e0b`), Red (`#ef4444`)

### Typography
- Font: Inter
- Clear hierarchy, professional banking feel

## Current Status
- **Landing Page**: ✅ COMPLETE
- **Upload Page**: ✅ COMPLETE
- **Processing Page**: ✅ COMPLETE
- **Dashboard**: ✅ COMPLETE
- Backend: Not started
- OCR: Not started

## Components Available
- Button (5 variants: primary, secondary, ghost, accent, danger)
- Card (3 variants: default, outlined, elevated)
- Container, Section, PageHeader

## Dashboard Components (NEW)
All in `app/dashboard/components/`:
- DashboardHeader - Document info, breadcrumb, action buttons
- LoanHealthCard - Circular score with animated ring
- RecommendationCard - Recommendation with badge
- ExecutiveSummaryCard - Plain language summary
- LoanOverviewCard - Key metrics grid
- TrueCostCard - Visual cost breakdown
- HiddenChargesCard - Identified charges with severity
- RiskAnalysisCard - Risks grouped by category
- InsightsSidebar - Quick facts and observations
- PlaceholderCard - Future feature placeholders

## Pages
### Landing Page (`/`) - Complete
Sections:
1. Header with navigation, accessibility controls, language selector
2. Hero with dashboard illustration
3. Trust section (3 cards)
4. How It Works (4 steps)
5. Features Preview (5 feature cards)
6. Footer

### Upload Page (`/upload`) - Complete
Features:
1. Upload area with 7 states (idle, dragging, selected, error, uploading, processing, success)
2. Drag & drop with file validation (PDF only, max 20MB)
3. Progress indicator during upload
4. Processing state with animation
5. Security panel with trust indicators
6. Recent analyses section (static placeholders)
7. Demo document feature
8. Breadcrumb navigation
9. Accepted document types display

### Processing Page (`/processing`) - Complete
Features:
1. Configuration-driven architecture (`data/processingSteps.ts`)
2. 9 processing steps with dynamic rendering
3. Progress bar with gradient animation
4. Progress timeline with step indicators
5. Real-time progress percentage
6. Estimated time remaining display
7. Current step status updates
8. Completion card with success message
9. Auto-redirect to `/dashboard` after 5 seconds
10. Error state with retry option
11. Security notice card
12. Breadcrumb navigation (Home > Upload > Processing)

### Dashboard Page (`/dashboard`) - Complete (NEW)
Features:
1. Mock data configuration (`data/mockDashboard.ts`)
2. 10 reusable dashboard components
3. Loan Health Score (82/100) with circular indicator
4. Recommendation card (Negotiate First)
5. Executive Summary (6 paragraphs)
6. Loan Overview (amount, rate, EMI, tenure, fees)
7. True Cost Calculator (visual breakdown)
8. Hidden Charges (5 charges with severity)
9. Risk Analysis (6 risks by category)
10. Insights Sidebar (quick facts, observations)
11. Placeholder cards for future features
12. Breadcrumb navigation (Home > Upload > Processing > Dashboard)
13. Action buttons (Download, Share, New Analysis)

## File Structure
```
frontend/
├── app/
│   ├── components/
│   ├── dashboard/
│   │   ├── page.tsx
│   │   └── components/
│   │       ├── index.ts
│   │       ├── dashboard-header.tsx
│   │       ├── loan-health-card.tsx
│   │       ├── recommendation-card.tsx
│   │       ├── executive-summary-card.tsx
│   │       ├── loan-overview-card.tsx
│   │       ├── true-cost-card.tsx
│   │       ├── hidden-charges-card.tsx
│   │       ├── risk-analysis-card.tsx
│   │       ├── insights-sidebar.tsx
│   │       └── placeholder-card.tsx
│   ├── processing/
│   │   ├── page.tsx
│   │   └── components/
│   │       ├── processing-header.tsx
│   │       ├── progress-bar.tsx
│   │       ├── processing-step.tsx
│   │       ├── progress-timeline.tsx
│   │       └── completion-card.tsx
│   ├── sections/
│   ├── upload/
│   └── page.tsx
├── data/
│   ├── processingSteps.ts
│   └── mockDashboard.ts
├── docs/
│   ├── UI_GUIDELINES.md
│   └── ...
└── ...
```

## Processing Steps Configuration
Located in `data/processingSteps.ts`:
1. Reading document
2. Detecting loan type
3. Extracting financial information
4. Identifying hidden charges
5. Calculating Effective APR
6. Computing Loan Health Score
7. Generating Risk Analysis
8. Preparing Recommendation
9. Finalizing Report

Each step includes: id, title, description, icon, estimatedDuration (ms)

## Dashboard Data Configuration
Located in `data/mockDashboard.ts`:
- Loan Health Score (0-100)
- Recommendation (proceed/negotiate/avoid)
- Executive Summary (6 paragraphs)
- Loan Overview (amount, rate, APR, EMI, tenure, fees)
- True Cost Breakdown (principal, interest, fees, insurance)
- Hidden Charges (name, amount, severity)
- Risk Analysis (category, title, severity)
- Quick Facts, Key Observations, Confidence Score

All data is mock for demonstration. Backend integration only requires replacing the data source.

## Development Commands
- `npm run dev` - Start development server
- `npm run build` - Production build
- `npm run lint` - ESLint check

## Accessibility
- Keyboard-friendly navigation
- Proper ARIA labels
- Semantic HTML
- Responsive design (Desktop, Tablet, Mobile)
- WCAG 2.1 AA compliant
- ARIA live regions for dynamic content
- ARIA progressbar for progress indicators

## Notes
- All sections use reusable UI components
- Landing page, Upload page, Processing page, and Dashboard are fully responsive
- No fake statistics or testimonials
- No RBI approvals or bank mentions
- No functional backend yet (UI only)
- Upload and Processing are simulated with setTimeout
- Dashboard uses mock data (no real backend)
- Configuration-driven architecture for processing steps
- Comprehensive UI Guidelines documented

## Component Architecture
### Reusable Components
All dashboard components in `app/dashboard/components/`:
- DashboardHeader - Document info, breadcrumb, actions
- LoanHealthCard - Circular score with animation
- RecommendationCard - Badge with explanation
- ExecutiveSummaryCard - Multi-paragraph summary
- LoanOverviewCard - Key metrics grid
- TrueCostCard - Visual breakdown
- HiddenChargesCard - Charges with severity
- RiskAnalysisCard - Grouped risks
- InsightsSidebar - Facts and observations
- PlaceholderCard - Future features

### Design Patterns
- Configuration-driven (not hardcoded)
- Composition over inheritance
- Props-based customization
- Consistent with existing design system

## UI Guidelines
New documentation: `docs/UI_GUIDELINES.md`

Contains:
- Typography hierarchy
- Spacing system
- Card design rules
- Shadow rules
- Border radius
- Color usage
- Component naming
- Responsive breakpoints
- Accessibility guidelines
- Animation standards
