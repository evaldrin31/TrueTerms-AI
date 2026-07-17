# Decisions

## Session: Processing Experience Implementation

### Date: 2026-07-17

## Architecture Decisions

### 1. Configuration-Driven Processing Steps
**Decision:** Define processing steps in a separate configuration file (`data/processingSteps.ts`) rather than hardcoding in the page.

**Rationale:**
- Steps can be modified without changing component code
- Reusable configuration for different document types
- Better maintainability
- Clear separation of data and presentation
- TypeScript ensures type safety

**Implementation:**
- 9 steps defined with id, title, description, icon, estimatedDuration
- Interface definitions for type safety
- Helper function to get initial state
- Total duration calculation

### 2. Reusable Processing Components
**Decision:** Create 5 reusable components in `app/processing/components/`

**Rationale:**
- Each component has single responsibility
- Can be reused in other parts of the application
- Easier to test and maintain
- Consistent with existing component architecture

**Components:**
1. **ProcessingHeader** - Title, file info, estimated time
2. **ProgressBar** - Animated progress with percentage
3. **ProcessingStep** - Individual step with status
4. **ProgressTimeline** - Vertical list of steps
5. **CompletionCard** - Success state with redirect

### 3. State Management Pattern
**Decision:** Use useState with a steps array containing status for each step.

**Rationale:**
- Simple and predictable state updates
- Easy to calculate progress from state
- Supports going back/forward if needed
- Clear data flow

**State Structure:**
```typescript
interface ProcessingStep {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  estimatedDuration: number;
  status: "pending" | "current" | "completed";
}
```

### 4. Progress Calculation Strategy
**Decision:** Calculate progress based on completed steps + partial credit for current step.

**Rationale:**
- Gives users sense of continuous progress
- More accurate than step-based-only progress
- Smooth animation between updates
- Formula: ((completed + 0.5) / total) * 100

### 5. Step Progression Timing
**Decision:** Use estimatedDuration from configuration for each step's timing.

**Rationale:**
- Different steps can have different durations
- Realistic simulation (2-2.5 seconds per step)
- Total ~17.5 seconds feels substantial but not too long
- Can be adjusted in configuration without code changes

### 6. Bank Knowledge Base & Comparison Engine
**Decision:** Create a static knowledge base of Indian banks and a comparison engine.
**Rationale:**
- Enables users to benchmark their loan against real market offers.
- Data-driven and easily maintainable.
- Reuses existing finance engine calculations.
- Pure client‑side, no backend required.

## Design Decisions

### 1. Vertical Timeline Layout
**Decision:** Display processing steps in a vertical timeline with connecting lines.

**Rationale:**
- Clear visual progression
- Shows all steps at once
- Professional banking aesthetic
- Easy to scan

**Features:**
- Connector lines between steps
- Status-based styling (pending, current, completed)
- Icons for each step
- Smooth transitions

### 2. Progress Bar with Gradient
**Decision:** Use gradient from primary to accent color in progress bar.

**Rationale:**
- Visual interest without being flashy
- Consistent with design system colors
- Indicates progress direction
- Premium feel

### 3. Animated Status Icons
**Decision:** Show different icons based on step status:
- Pending: Empty circle
- Current: Animated spinner
- Completed: Checkmark

**Rationale:**
- Clear visual status indication
- Spinner shows activity
- Checkmark shows completion
- Accessible (not color-only)

### 4. Estimated Time Display
**Decision:** Show estimated time remaining in header.

**Rationale:**
- Manages user expectations
- Updates in real-time
- Shows remaining steps
- Professional touch

### 5. Security Notice Card
**Decision:** Include security notice at bottom of processing page.

**Rationale:**
- Reinforces trust
- Explains processing is local
- Sets expectation not to close window
- Premium banking practice

## Technical Decisions

### 1. useMemo for Derived Values
**Decision:** Use useMemo for progress and estimatedTime calculations.

**Rationale:**
- Prevents unnecessary recalculations
- Performance optimization
- Dependencies clearly defined
- Maintains referential equality

### 2. useCallback for Process Function
**Decision:** Wrap processNextStep in useCallback.

**Rationale:**
- Prevents function recreation
- Stable reference for useEffect
- Proper dependency array

### 3. Auto-Redirect Pattern
**Decision:** Auto-redirect to dashboard after 5 seconds with countdown.

**Rationale:**
- Natural flow progression
- User can cancel by clicking button
- Countdown gives time to read completion message
- Improves UX

### 4. Error State Handling
**Decision:** Include error state even though simulation rarely fails.

**Rationale:**
- Complete UX coverage
- Shows professional handling
- Retry functionality
- Back navigation option

### 5. Breadcrumb Navigation
**Decision:** Include breadcrumb: Home > Upload > Processing

**Rationale:**
- Clear navigation hierarchy
- Easy to go back if needed
- Follows accessibility best practices
- Consistent with Upload page

## Accessibility Decisions

### 1. ARIA Progressbar
**Decision:** Use role="progressbar" with aria-valuenow, aria-valuemin, aria-valuemax.

**Rationale:**
- Screen readers announce progress
- Proper semantic meaning
- Dynamic updates supported
- WCAG 2.1 compliant

### 2. ARIA Live Regions
**Decision:** Use aria-live="polite" for current step status.

**Rationale:**
- Screen readers announce step changes
- Non-intrusive (polite mode)
- Updates automatically
- Essential for dynamic content

### 3. Timeline List Semantics
**Decision:** Use role="list" and role="listitem" for steps.

**Rationale:**
- Proper list structure
- Screen reader context
- Count announced
- Semantic HTML

### 4. Button Focus Management
**Decision:** Ensure all buttons are keyboard accessible.

**Rationale:**
- Complete keyboard navigation
- Focus visible indicators
- Tab order logical
- Enter/Space activation

## Animation Decisions

### 1. CSS Transitions Only
**Decision:** Use only CSS transitions, no external animation libraries.

**Rationale:**
- Smaller bundle size
- Consistent with project pattern
- Tailwind transition utilities sufficient
- No unnecessary dependencies

### 2. Subtle Animations
**Decision:** Keep animations subtle and professional.

**Rationale:**
- Banking aesthetic requirement
- Not distracting
- Professional feel
- Smooth but not flashy

**Animations Used:**
- Progress bar width transition (300ms)
- Opacity changes (500ms)
- Spin animation for loader
- Pulse for security indicator

### 3. Transition Durations
**Decision:** Use consistent timing:
- Status changes: 500ms
- Progress bar: 300ms
- Opacity: 500ms

**Rationale:**
- Consistent timing feels polished
- Not too fast (jarring) or slow (laggy)
- Matches banking application feel

## Session: Upload Experience Implementation

### Date: 2026-07-17

## Design Decisions

### 1. Upload State Management
**Decision:** Implement 7 distinct upload states with clear visual differentiation.

**Rationale:**
- Users need clear feedback during multi-step upload process
- Each state (idle, dragging, selected, error, uploading, processing, success) communicates different information
- Color coding: neutral (idle), primary (dragging), green (selected/success), red (error), accent (uploading/processing)
- Border style changes to reinforce state

**States:**
1. **Idle** - Default state, ready for interaction
2. **Dragging** - File is being dragged over the area
3. **Selected** - File validated and selected
4. **Error** - Validation failed (format/size)
5. **Uploading** - File being transferred (with progress bar)
6. **Processing** - Document being analyzed
7. **Success** - Analysis complete

### 2. Client-Side Validation
**Decision:** Validate file type and size on the client before "upload".

**Rationale:**
- Immediate feedback to users
- Reduces unnecessary server requests
- Better UX - no waiting for server to reject
- PDF-only support for consistency
- 20MB limit for performance

**Validation Rules:**
- File type: application/pdf only
- File size: max 20MB
- Error messages displayed inline with retry option

### 3. Mock Upload with Progress
**Decision:** Simulate upload and processing with setTimeout and progress intervals.

**Rationale:**
- No backend dependency (as per requirements)
- Allows full UX testing
- Demonstrates complete user flow
- Progress bar gives users sense of activity

**Simulation Timing:**
- Upload: 2.5 seconds with progress updates every 200ms
- Processing: 2 seconds with pulsing indicator
- Total simulated time: ~4.5 seconds

### 4. Security Panel Design
**Decision:** Create dedicated security/trust panel as a separate card.

**Rationale:**
- Financial applications require trust indicators
- Three key points: Secure Processing, Privacy First, No Permanent Storage
- Each with icon + title + description
- Icons from Lucide: Shield, Eye, Lock
- Premium card styling with subtle borders

### 5. Recent Analyses as Static Placeholders
**Decision:** Display 3 static recent analysis entries with disabled View buttons.

**Rationale:**
- No backend/database (as per requirements)
- Gives users sense of activity/popularity
- Demonstrates expected UI for completed analyses
- View buttons disabled to indicate UI-only state

### 6. Demo Document Feature
**Decision:** Include "Try Demo Document" button that loads a sample file.

**Rationale:**
- Users can experience the flow without uploading personal documents
- No actual backend processing
- Creates a File object programmatically
- Immediately transitions to "selected" state

### 7. Two-Column Layout for Upload Page
**Decision:** Use 2/3 width for upload area, 1/3 for sidebar (security + recent).

**Rationale:**
- Upload area is the primary focus
- Sidebar provides context without competing
- Responsive: stacks on mobile
- Maintains visual hierarchy

### 8. Breadcrumb Navigation
**Decision:** Include breadcrumb: Home > Upload

**Rationale:**
- Clear location indicator
- Easy navigation back to home
- Follows accessibility best practices
- Uses Next.js Link component

## Technical Decisions

### 1. "use client" Directive
**Decision:** Upload page is a client component.

**Rationale:**
- Drag and drop requires DOM events
- File state management requires React hooks
- Progress simulation requires useEffect/setTimeout
- Form handling is client-side

### 2. File Input with Ref
**Decision:** Use useRef to access file input for programmatic click.

**Rationale:**
- Custom styled button triggers hidden file input
- Maintains accessibility (native input)
- Allows clearing input value for re-selection

### 3. useCallback for Event Handlers
**Decision:** Wrap drag/drop handlers in useCallback.

**Rationale:**
- Prevents unnecessary re-renders
- Proper dependency tracking
- Performance optimization for frequent events

### 4. Single File Upload
**Decision:** Support only single file upload at a time.

**Rationale:**
- Simpler UX
- Loan agreements are typically individual documents
- Sequential analysis is clearer for users
- Can extend to multiple later if needed

### 5. File Size Formatter
**Decision:** Create utility function to format bytes to human-readable sizes.

**Rationale:**
- Reusable across application
- Handles KB, MB, GB automatically
- Consistent formatting

## Component Decisions

### 1. Reuse Card Component for Upload States
**Decision:** Use Card component as container for upload area.

**Rationale:**
- Consistent with design system
- Proper padding and borders
- Works with CardContent subcomponent

### 2. Custom Upload Area Styling
**Decision:** Style upload area with border-dashed and state-based colors.

**Rationale:**
- Visual cue for drop zone
- State changes provide feedback
- Clean, professional appearance
- Matches banking aesthetic

### 3. Progress Bar Implementation
**Decision:** Custom progress bar with Tailwind classes.

**Rationale:**
- No external progress library needed
- Consistent with design system colors
- Simple div with width percentage
- Smooth transitions

## Accessibility Decisions

### 1. ARIA Labels on Upload Region
**Decision:** Add role="region" and aria-label="File upload area".

**Rationale:**
- Screen reader context
- Clear purpose of the interactive area
- Follows WCAG guidelines

### 2. Keyboard-Accessible Browse Button
**Decision:** Make "Browse Files" button keyboard focusable and trigger file input.

**Rationale:**
- Non-mouse users can access file picker
- Proper focus management
- Enter/Space key activation

### 3. Hidden but Accessible File Input
**Decision:** Hide file input with CSS (not display:none) but keep it in DOM.

**Rationale:**
- Screen readers can access it
- Maintains form semantics
- Can be focused programmatically

### 4. Error Message Association
**Decision:** Display validation errors clearly with alert icon.

**Rationale:**
- Visual and textual feedback
- Clear resolution path (Try Again)
- Accessible error communication

## Responsive Design Decisions

### 1. Mobile-First Upload Area
**Decision:** Upload area is full-width on mobile, 2-column on desktop.

**Rationale:**
- Touch-friendly size on mobile
- Proper spacing for drag and drop
- Sidebar stacks below on mobile
- Breadcrumb remains compact

### 2. Accepted Documents Tags

## Analysis Engine Decisions

### 1. Modular Analysis Engine
**Decision:** Create a dedicated analysis engine (`frontend/lib/analysis`) with pure functions for affordability, cashflow, risk forecast, future savings, and action planning.

**Rationale:**
- Single responsibility per module.
- Reuse existing finance, negotiation, and comparison data.
- Pure functions enable easy testing and future backend integration.

### 2. New UI Components
**Decision:** Add FinancialHealthGauge, FutureSavingsCard, ActionPlanCard, and FinancialAnalysisCard components.

**Rationale:**
- Consistent with existing component architecture.
- Provide clear, actionable insights to users.
- Keep dashboard layout unchanged while enriching information.

### 3. Integration Strategy
**Decision:** Compute `analysisResult` on the server side of the dashboard page and pass data to new components.

**Rationale:**
- Leverage existing data flow without backend calls.
- Maintain performance (computation is lightweight).
- Future‑proof for real data when OCR/AI are added.

**Decision:** Display document types as wrap-able tag pills.

**Rationale:**
- Fits various screen sizes
- 6 document types need flexible layout
- Icons + text for quick recognition
- Compact on mobile, spread on desktop
