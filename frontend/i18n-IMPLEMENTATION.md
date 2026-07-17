# TrueTerms AI - Internationalization (i18n) Implementation

## Overview

This document describes the production-grade internationalization system implemented for TrueTerms AI, supporting 22 Indian languages.

## Supported Languages

| Code | Language | Native Name | Script | RTL |
|------|----------|-------------|--------|-----|
| en | English | English | Latin | No |
| hi | Hindi | हिन्दी | Devanagari | No |
| ta | Tamil | தமிழ் | Tamil | No |
| te | Telugu | తెలుగు | Telugu | No |
| ml | Malayalam | മലയാളം | Malayalam | No |
| kn | Kannada | ಕನ್ನಡ | Kannada | No |
| mr | Marathi | मराठी | Devanagari | No |
| gu | Gujarati | ગુજરાતી | Gujarati | No |
| bn | Bengali | বাংলা | Bengali | No |
| pa | Punjabi | ਪੰਜਾਬੀ | Gurmukhi | No |
| or | Odia | ଓଡ଼ିଆ | Odia | No |
| as | Assamese | অসমীয়া | Bengali | No |
| ur | Urdu | اردو | Arabic | Yes |
| sa | Sanskrit | संस्कृत | Devanagari | No |
| kok | Konkani | कोंकणी | Devanagari | No |
| mni | Manipuri | মৈতৈলোন | Bengali | No |
| brx | Bodo | बड़ो | Devanagari | No |
| sat | Santali | ᱥᱟᱱᱛᱟᱲᱤ | Ol Chiki | No |
| doi | Dogri | डोगरी | Devanagari | No |
| ks | Kashmiri | کٲشُر | Arabic | Yes |
| mai | Maithili | मैथिली | Devanagari | No |
| ne | Nepali | नेपाली | Devanagari | No |

## Architecture

### File Structure

```
frontend/
├── messages/                    # Translation files
│   ├── en.json                 # English (complete)
│   ├── hi.json                 # Hindi (placeholder)
│   ├── ta.json                 # Tamil (placeholder)
│   ├── te.json                 # Telugu (placeholder)
│   ├── ml.json                 # Malayalam (placeholder)
│   ├── kn.json                 # Kannada (placeholder)
│   ├── mr.json                 # Marathi (placeholder)
│   ├── gu.json                 # Gujarati (placeholder)
│   ├── bn.json                 # Bengali (placeholder)
│   ├── pa.json                 # Punjabi (placeholder)
│   ├── or.json                 # Odia (placeholder)
│   ├── as.json                 # Assamese (placeholder)
│   ├── ur.json                 # Urdu (placeholder)
│   ├── sa.json                 # Sanskrit (placeholder)
│   ├── kok.json                # Konkani (placeholder)
│   ├── mni.json                # Manipuri (placeholder)
│   ├── brx.json                # Bodo (placeholder)
│   ├── sat.json                # Santali (placeholder)
│   ├── doi.json                # Dogri (placeholder)
│   ├── ks.json                 # Kashmiri (placeholder)
│   ├── mai.json                # Maithili (placeholder)
│   └── ne.json                 # Nepali (placeholder)
├── lib/
│   └── i18n/
│       └── index.tsx           # i18n provider and hooks
└── app/
    └── components/
        └── language-selector.tsx # Language selector component
```

### Key Components

#### 1. I18n Provider (`lib/i18n/index.tsx`)

The main i18n provider that:
- Manages locale state with localStorage persistence
- Detects browser language on first visit
- Supports RTL languages (Urdu, Kashmiri)
- Provides translation functions with parameter interpolation
- Supports pluralization
- Provides formatting utilities (currency, numbers, dates, relative time)

#### 2. Language Selector (`app/components/language-selector.tsx`)

Three variants available:
- `minimal` - Compact globe icon with dropdown
- `dropdown` - Full dropdown with current language display
- `default` - Inline language buttons with "more" dropdown

Features:
- Displays native language names
- Shows current selection with checkmark
- Keyboard accessible (Escape to close)
- Click-outside to close
- Persists selection to localStorage

#### 3. Translation Files (`messages/*.json`)

Organized by namespace:
- `metadata` - Page metadata
- `brand` - Brand name and logo
- `navigation` - Nav links and labels
- `language` - Language names
- `auth` - Authentication strings
- `hero` - Homepage hero section
- `features` - Features section
- `howItWorks` - How it works section
- `trust` - Trust section
- `about` - About section
- `upload` - Upload page
- `processing` - Processing page
- `dashboard` - Dashboard and all cards
- `footer` - Footer content
- `accessibility` - ARIA labels
- `common` - Common buttons and actions
- `currency` - Currency formatting
- `time` - Time-related strings
- `validation` - Form validation messages
- `errors` - Error messages

## Usage

### Basic Translation

```tsx
import { useTranslation } from "@/lib/i18n";

function MyComponent() {
  const { t } = useTranslation();
  
  return <h1>{t("hero.title")}</h1>;
}
```

### Translation with Parameters

```tsx
const { t } = useTranslation();

// In translation file: "Welcome, {name}!"
<p>{t("welcome.message", { name: "John" })}</p>

// Output: Welcome, John!
```

### Pluralization

```tsx
const { tn } = useTranslation();

// In translation file: "{count} file | {count} files"
<p>{tn("files.count", fileCount)}</p>
```

### Formatting

```tsx
const { formatCurrency, formatNumber, formatDate, formatRelativeTime } = useTranslation();

<p>{formatCurrency(1500000)}</p>    // ₹ 15,00,000
<p>{formatNumber(100000)}</p>       // 1,00,000
<p>{formatDate(new Date())}</p>      // 17-07-2026
<p>{formatRelativeTime(date)}</p>    // 2 hours ago
```

### Locale Information

```tsx
const { locale, isRTL, localeMetadata } = useTranslation();

// locale: "hi"
// isRTL: false
// localeMetadata: { code: "hi", name: "Hindi", nativeName: "हिन्दी", rtl: false }
```

### Language Selector

```tsx
import { LanguageSelector } from "@/app/components/language-selector";

// Minimal variant (globe icon only)
<LanguageSelector variant="minimal" />

// Dropdown variant (shows current language)
<LanguageSelector variant="dropdown" />

// Default variant (inline buttons)
<LanguageSelector variant="default" showLabel />
```

## Adding New Translations

### 1. Add to English File First

Add new keys to `messages/en.json`:

```json
{
  "newSection": {
    "title": "New Section Title",
    "description": "Description text"
  }
}
```

### 2. Add to Other Language Files

Copy the keys to all other language files in `messages/`. Values can be empty strings for placeholder:

```json
{
  "newSection": {
    "title": "",
    "description": ""
  }
}
```

### 3. Use in Components

```tsx
const { t } = useTranslation();

<h2>{t("newSection.title")}</h2>
<p>{t("newSection.description")}</p>
```

## Translation Workflow

### For Translators

1. All translation files are in `frontend/messages/`
2. Start with `en.json` as the reference
3. Copy keys from `en.json` to target language file
4. Replace empty string values with translations
5. Keep the same JSON structure (nested keys)

### Example Translation (Hindi)

```json
// en.json
{
  "hero": {
    "title": "Know the True Cost Before You Sign."
  }
}

// hi.json
{
  "hero": {
    "title": "हस्ताक्षर करने से पहले वास्तविक लागत जानें।"
  }
}
```

## RTL Support

Right-to-left languages (Urdu, Kashmiri) are automatically detected and the document direction is updated:

```tsx
// In lib/i18n/index.tsx
useEffect(() => {
  document.documentElement.dir = isRTL ? "rtl" : "ltr";
}, [locale]);
```

CSS classes may need adjustment for RTL layouts using Tailwind's RTL variants:

```css
/* Use logical properties where possible */
.ml-4 → ms-4 (margin-start)
.mr-4 → me-4 (margin-end)
```

## Browser Language Detection

The system automatically detects the user's browser language on first visit:

1. Checks `localStorage` for saved preference
2. Falls back to `navigator.language`
3. Maps browser codes to supported locales
4. Defaults to English if no match found

## Currency Formatting

Uses Indian numbering system (lakh, crore):

```tsx
formatCurrency(1500000);  // ₹ 15,00,000
formatCurrency(10000000); // ₹ 1,00,00,000
```

## Date Formatting

Uses Indian date format (DD-MM-YYYY):

```tsx
formatDate(new Date()); // 17-07-2026
```

## Number Formatting

Uses Indian number grouping:

```tsx
formatNumber(100000);  // 1,00,000
formatNumber(10000000); // 1,00,00,000
```

## Testing Translations

1. Switch languages using the language selector
2. Check that all text updates
3. Verify RTL languages flip the layout correctly
4. Test currency and number formatting
5. Check that fallback to English works for missing translations

## Files Changed

### New Files
- `frontend/messages/*.json` (22 files) - Translation files
- `frontend/lib/i18n/index.tsx` - Enhanced i18n provider
- `frontend/app/components/language-selector.tsx` - Language selector

### Modified Files
- `frontend/app/layout.tsx` - Updated to use new i18n provider
- `frontend/app/sections/header.tsx` - Updated navigation strings
- `frontend/app/sections/footer.tsx` - Updated footer strings
- `frontend/app/sections/hero-section.tsx` - Updated hero strings
- `frontend/app/sections/features-section.tsx` - Updated feature strings
- `frontend/app/sections/how-it-works-section.tsx` - Updated step strings
- `frontend/app/sections/trust-section.tsx` - Updated trust strings
- `frontend/app/sections/about-section.tsx` - Updated about strings
- `frontend/app/signin/page.tsx` - Updated auth strings

### Deprecated Files
- `frontend/lib/i18n.tsx` - Old i18n provider (replaced by `frontend/lib/i18n/index.tsx`)
- `frontend/locales/*.json` - Old translation files (migrated to `messages/`)

## Future Enhancements

1. **Translation Management System**: Integrate with Crowdin or Lokalise
2. **Auto-translation**: Add AI-assisted translation for new strings
3. **Regional Variants**: Add en-IN, hi-IN, etc. for region-specific formatting
4. **Voiceover**: Add TTS for key phrases in supported languages
5. **A/B Testing**: Test different translations for conversion optimization

## Build Notes

The build requires Node.js with legacy OpenSSL provider due to Next.js 9.3.3 compatibility:

```bash
# Windows PowerShell
$env:NODE_OPTIONS="--openssl-legacy-provider"
npm run build

# Linux/macOS
export NODE_OPTIONS=--openssl-legacy-provider
npm run build
```

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

All modern browsers with ES6 support.
