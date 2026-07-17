# TrueTerms AI - UI Guidelines

**Version:** v0.5.0  
**Last Updated:** 2026-07-17  
**Purpose:** Design system reference for dashboard and future components

---

## Table of Contents

1. [Typography Hierarchy](#typography-hierarchy)
2. [Spacing System](#spacing-system)
3. [Card Design Rules](#card-design-rules)
4. [Shadow Rules](#shadow-rules)
5. [Border Radius](#border-radius)
6. [Color Usage](#color-usage)
7. [Component Naming Conventions](#component-naming-conventions)

---

## Typography Hierarchy

### Font Family
- **Primary:** Inter (variable font)
- **Fallback:** system-ui, sans-serif

### Heading Styles

| Level | Size | Weight | Line Height | Letter Spacing | Usage |
|-------|------|--------|-------------|----------------|-------|
| H1 | 24px (1.5rem) | 600 (semibold) | 1.2 | -0.025em | Page titles, Dashboard headers |
| H2 | 20px (1.25rem) | 600 (semibold) | 1.25 | -0.025em | Section titles, Card titles |
| H3 | 18px (1.125rem) | 500 (medium) | 1.3 | -0.025em | Subsection titles |
n| H4 | 16px (1rem) | 500 (medium) | 1.4 | normal | Card subtitles, labels |

### Body Text Styles

| Style | Size | Weight | Line Height | Usage |
|-------|------|--------|-------------|-------|
| Body Large | 16px | 400 | 1.6 | Featured content, summaries |
| Body | 14px | 400 | 1.5 | Standard content, descriptions |
| Body Small | 13px | 400 | 1.5 | Secondary information |
| Caption | 12px | 400 | 1.4 | Labels, metadata, footnotes |

### Utility Text Styles

| Style | Size | Weight | Usage |
|-------|------|--------|-------|
| Score Large | 48px | 700 | Health scores, large numbers |
| Score Medium | 24px | 600 | Secondary metrics |
| Stat | 18px | 600 | Statistics, key figures |
| Badge | 12px | 500 | Status badges, tags |
| Button | 14px | 500 | Button text |

---

## Spacing System

### Base Unit: 4px

All spacing should be multiples of 4px for consistency.

### Spacing Scale

| Token | Value | Usage |
|-------|-------|-------|
| space-1 | 4px | Tight spacing, icon gaps |
| space-2 | 8px | Inline spacing, small gaps |
| space-3 | 12px | Component internal spacing |
| space-4 | 16px | Default padding, card spacing |
| space-5 | 20px | Medium spacing |
| space-6 | 24px | Large gaps, section spacing |
| space-8 | 32px | Section padding, major gaps |
| space-10 | 40px | Large section spacing |
| space-12 | 48px | Page-level spacing |

### Component Spacing

#### Card Spacing
- **Padding (horizontal):** 24px (space-6)
- **Padding (vertical):** 16px top, 24px bottom
- **Header bottom margin:** 16px
- **Content gaps:** 12-16px

#### Section Spacing
- **Section padding:** py-12 (48px) on desktop, py-8 (32px) on mobile
- **Between sections:** 32-48px
- **Within sections:** 16-24px

#### Layout Spacing
- **Container max-width:** 1280px (max-w-7xl)
- **Container padding:** px-4 (16px) mobile, px-6 (24px) tablet, px-8 (32px) desktop
- **Grid gaps:** 16px (gap-4) default, 24px (gap-6) for major layouts

---

## Card Design Rules

### Card Structure

All cards should follow this structure:

```
<Card>
  <CardHeader> (optional)
    <CardTitle>
    <CardDescription> (optional)
  </CardHeader>
  <CardContent>
    <!-- Main content -->
  </CardContent>
  <CardFooter> (optional)
    <!-- Actions -->
  </CardFooter>
</Card>
```

### Card Variants

| Variant | Background | Border | Shadow | Usage |
|---------|-----------|--------|--------|-------|
| default | White | None | shadow-md | Standard cards |
| outlined | White | 1px border | None | Subtle cards, secondary info |
| elevated | White | None | shadow-lg | Featured cards, emphasis |

### Card Header Rules

1. **Always use an icon** with the title (from Lucide icons)
2. **Icon style:** 20px (h-5 w-5), accent color (text-accent)
3. **Title alignment:** Left-aligned, flex items-center gap-2 with icon
4. **Border:** 1px bottom border (border-border) if content follows

### Card Content Rules

1. **Padding:** px-6 py-4 (24px horizontal, 16px vertical)
2. **Spacing between elements:** space-y-4 (16px)
3. **Text contrast:** Use text-text-secondary for body, text-text-primary for emphasis
4. **Dividers:** Use border-t border-border for content separation

### Card Patterns

#### Metric Cards
- Left-aligned icon + label
- Large value below
- Optional trend indicator

#### List Cards
- Consistent row height (min 48px)
- Hover state for interactive rows
- Subtle separators (border-b border-border-subtle)

#### Info Cards
- Light background (bg-border-subtle)
- Rounded corners (rounded-lg)
- Compact padding (p-3 or p-4)

---

## Shadow Rules

### Shadow Scale

| Token | Value | Usage |
|-------|-------|-------|
| shadow-sm | 0 1px 2px 0 rgb(0 0 0 / 0.05) | Subtle elevation, inputs |
| shadow-md | 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1) | Cards, dropdowns |
| shadow-lg | 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1) | Elevated cards, modals |
| shadow-xl | 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1) | Overlays, dialogs |

### Shadow Usage Guidelines

1. **No stacking shadows** - Use consistent elevation
2. **No colored shadows** - Keep shadows neutral (black with opacity)
3. **No blur radius > 25px** - Keep shadows crisp and professional
4. **Hover states** - Subtle shadow increase on hover (shadow-md → shadow-lg)

---

## Border Radius

### Radius Scale

| Token | Value | Usage |
|-------|-------|-------|
| rounded-sm | 2px | Small elements, tags |
| rounded | 4px | Inputs, small buttons |
| rounded-md | 6px | Buttons, badges |
| rounded-lg | 8px | Cards, containers |
| rounded-xl | 12px | Large cards, modals |
| rounded-full | 9999px | Pills, avatars |

### Border Radius Guidelines

1. **Cards:** rounded-lg (8px) - consistent across all card types
2. **Buttons:** rounded-md (6px) - standard buttons
3. **Pills/Badges:** rounded-full - for status indicators
4. **Inputs:** rounded-md (6px) - match button radius

---

## Color Usage

### Primary Palette

| Color | Hex | CSS Variable | Usage |
|-------|-----|--------------|-------|
| Deep Navy | #1e3a5f | --primary | Headers, primary buttons, key elements |
| Navy Hover | #152941 | --primary-hover | Hover states |
| Navy Active | #0f1d2e | --primary-active | Active/pressed states |

### Accent Palette

| Color | Hex | CSS Variable | Usage |
|-------|-----|--------------|-------|
| Muted Gold | #c9a962 | --accent | Icons, highlights, badges |
| Gold Hover | #b8984f | --accent-hover | Hover states |

### Background Palette

| Color | Hex | CSS Variable | Usage |
|-------|-----|--------------|-------|
| Very Light Gray | #f8f9fa | --background | Page background |
| White | #ffffff | --card | Card backgrounds |
| Light Gray | #f0f1f2 | --border-subtle | Subtle backgrounds |

### Text Palette

| Color | Hex | CSS Variable | Usage |
|-------|-----|--------------|-------|
| Primary Text | #1a2332 | --text-primary | Headings, important text |
| Secondary Text | #4b5563 | --text-secondary | Body text, descriptions |
| Tertiary Text | #6b7280 | --text-tertiary | Labels, metadata |
| Muted Text | #9ca3af | --text-muted | Placeholders, hints |

### Status Palette

| Color | Hex | CSS Variable | Usage |
|-------|-----|--------------|-------|
| Green | #10b981 | --status-green | Success, positive, proceed |
| Amber | #f59e0b | --status-amber | Warning, caution, negotiate |
| Red | #ef4444 | --status-red | Error, danger, avoid |

### Color Usage Rules

1. **Primary actions:** Use --primary (Deep Navy)
2. **Accents/Highlights:** Use --accent (Muted Gold) sparingly
3. **Status indicators:** Use status colors (Green, Amber, Red)
4. **Backgrounds:** Use --background and --card
5. **Text hierarchy:** Primary → Secondary → Tertiary → Muted
6. **No gradients:** Avoid gradient backgrounds (design system constraint)
7. **Opacity for emphasis:** Use opacity modifiers (e.g., bg-primary/10)

---

## Component Naming Conventions

### File Naming

- **kebab-case** for all files
- Examples: `dashboard-header.tsx`, `loan-health-card.tsx`

### Component Naming

- **PascalCase** for component names
- Match file name (kebab → Pascal)
- Examples: `DashboardHeader`, `LoanHealthCard`

### Props Interface Naming

- **PascalCase** with `Props` suffix
- Match component name
- Examples: `DashboardHeaderProps`, `LoanHealthCardProps`

### Directory Structure

```
app/dashboard/
├── page.tsx                    # Page component
├── components/
│   ├── index.ts               # Component exports
│   ├── dashboard-header.tsx   # Header component
│   ├── loan-health-card.tsx   # Health score card
│   └── ...
```

### Export Pattern

```typescript
// Named export (preferred)
export function DashboardHeader(props: DashboardHeaderProps) {
  return (...)
}

// Index barrel export
export { DashboardHeader } from "./dashboard-header";
```

### Import Order

1. React imports
2. Next.js imports
3. Third-party imports (lucide-react, etc.)
4. Component imports
5. Utility imports
6. Types/constants

Example:
```typescript
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/app/components/container";
import { Button } from "@/app/components/button";
import { cn } from "@/lib/utils";
import { formatCurrency } from "@/data/mockDashboard";
```

---

## Responsive Breakpoints

| Breakpoint | Min Width | Tailwind Prefix | Usage |
|------------|-----------|-----------------|-------|
| Mobile | 0px | (default) | Base styles |
| Tablet | 640px | sm: | Minor adjustments |
| Laptop | 1024px | lg: | Multi-column layouts |
| Desktop | 1280px | xl: | Large screens |

### Responsive Patterns

1. **Mobile-first:** Default styles for mobile, override with breakpoints
2. **Grid layouts:** Single column mobile, multi-column on lg+
3. **Spacing:** Reduce on mobile, increase on desktop
4. **Typography:** Maintain scale, no major changes needed

---

## Accessibility Guidelines

### Semantic HTML

- Use `<header>`, `<main>`, `<section>`, `<nav>` appropriately
- Use `<article>` for self-contained content
- Use `<aside>` for tangential content

### ARIA Labels

- Add `aria-label` to icon-only buttons
- Add `aria-label` to navigation
- Use `aria-current="page"` for active navigation
- Use `aria-live="polite"` for dynamic content updates

### Keyboard Navigation

- All interactive elements must be keyboard accessible
- Visible focus indicators (focus-visible:ring-2)
- Logical tab order
- Escape key for closing modals/dropdowns

### Screen Reader Support

- Descriptive alt text for images
- Hidden decorative elements (aria-hidden="true")
- Status announcements for loading states

---

## Animation Guidelines

### Transition Standards

| Property | Duration | Timing Function | Usage |
|----------|----------|-----------------|-------|
| color | 150ms | ease-in-out | Color changes |
| background-color | 150ms | ease-in-out | BG color changes |
| transform | 200ms | ease-out | Scale, translate |
| opacity | 200ms | ease-in-out | Fade effects |
| width/height | 300ms | ease-out | Progress bars |

### Animation Rules

1. **Keep it subtle** - Banking aesthetic requires professionalism
2. **No flashy effects** - Avoid bounces, elastic, or playful animations
3. **Performance** - Use transform/opacity only for animations
4. **Respect prefers-reduced-motion** - Not implemented yet but keep in mind

---

*End of UI Guidelines*
