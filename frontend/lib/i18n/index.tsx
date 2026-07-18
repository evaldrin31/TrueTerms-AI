"use client";

import { createContext, useContext, ReactNode, useState, useCallback } from "react";

// Inline English translations to avoid SSR/JSON import issues in Next.js 15
// This ensures English translations are always available during static generation
const en = {
  "metadata": {
    "title": "TrueTerms AI - Loan Decision Intelligence",
    "description": "AI-Powered Loan Decision Intelligence Platform"
  },
  "brand": {
    "name": "TrueTerms",
    "logoText": "TT",
    "fullName": "TrueTerms AI"
  },
  "navigation": {
    "home": "Home",
    "features": "Features",
    "howItWorks": "How It Works",
    "about": "About",
    "upload": "Upload",
    "dashboard": "Dashboard",
    "processing": "Processing",
    "terms": "Terms",
    "privacy": "Privacy",
    "contact": "Contact",
    "mainNav": "Main navigation",
    "mobileNav": "Mobile navigation",
    "toggleMenu": "Toggle menu",
    "backToUpload": "Back to Upload"
  },
  "language": {
    "english": "English",
    "hindi": "हिन्दी",
    "tamil": "தமிழ்",
    "telugu": "తెలుగు",
    "kannada": "ಕನ್ನಡ",
    "malayalam": "മലയാളം",
    "marathi": "मराठी",
    "gujarati": "ગુજરાતી",
    "bengali": "বাংলা",
    "punjabi": "ਪੰਜਾਬੀ",
    "odia": "ଓଡ଼ିଆ",
    "assamese": "অসমীয়া",
    "urdu": "اردو",
    "sanskrit": "संस्कृत",
    "konkani": "कोंकणी",
    "manipuri": "মৈতৈলোন",
    "bodo": "बड़ो",
    "santali": "ᱥᱟᱱᱛᱟᱲᱤ",
    "dogri": "डोगरी",
    "kashmiri": "کٲشُر",
    "maithili": "मैथिली",
    "nepali": "नेपाली",
    "selectLanguage": "Select Language",
    "switchTo": "Switch to {language}"
  },
  "auth": {
    "signIn": "Sign In",
    "signUp": "Sign Up",
    "signOut": "Sign Out",
    "forgotPassword": "Forgot Password?",
    "resetPassword": "Reset Password",
    "sendResetLink": "Send Reset Link",
    "backToSignIn": "Back to Sign In",
    "noAccount": "Don't have an account?",
    "haveAccount": "Already have an account?",
    "placeholder": "Authentication is not implemented in this phase. Please check back later."
  },
  "hero": {
    "title": "Know the True Cost Before You Sign.",
    "description": "Upload your loan agreement and receive a structured analysis that explains costs, risks, and important clauses in simple language to help you make informed decisions.",
    "analyzeLoan": "Analyze Loan",
    "learnMore": "Learn More",
    "freeAnalysis": "Free Analysis",
    "securePrivate": "Secure & Private",
    "instantResults": "Instant Results",
    "illustration": {
      "fileName": "Loan Agreement.pdf",
      "uploadedTime": "Uploaded 2 mins ago",
      "status": "Analyzed",
      "loanAmount": "Loan Amount",
      "interestRate": "Interest Rate",
      "tenure": "Tenure",
      "emi": "EMI",
      "loanHealthScore": "Loan Health Score",
      "goodTerms": "Good terms with minor concerns",
      "keyFindings": "Key Findings"
    }
  },
  "features": {
    "sectionTitle": "Why Choose TrueTerms",
    "sectionSubtitle": "Built with transparency and trust at the core",
    "comprehensiveAnalysis": "Comprehensive Analysis",
    "analysisDescription": "Every loan agreement is analyzed across five key dimensions",
    "executiveSummary": {
      "title": "Executive Summary",
      "description": "A concise overview of your loan terms, highlighting the most critical information at a glance.",
      "highlights": ["Key terms summary", "Important dates", "Principal highlights"]
    },
    "loanHealthScore": {
      "title": "Loan Health Score",
      "description": "An overall assessment of your loan agreement's fairness and transparency.",
      "highlights": ["Overall rating", "Fairness assessment", "Transparency index"]
    },
    "trueCostCalculator": {
      "title": "True Cost Calculator",
      "description": "Detailed breakdown of all costs including hidden fees and charges over the loan tenure.",
      "highlights": ["Total interest cost", "Processing fees", "Additional charges"]
    },
    "riskAnalysis": {
      "title": "Risk Analysis",
      "description": "Identification of potential risks and unfavorable clauses in your agreement.",
      "highlights": ["Penalty clauses", "Variable rate risks", "Hidden obligations"]
    },
    "recommendation": {
      "title": "Recommendation",
      "description": "Actionable advice on whether to proceed and what to negotiate.",
      "highlights": ["Proceed or negotiate", "Key negotiation points", "Alternative options"]
    }
  },
  "howItWorks": {
    "title": "How It Works",
    "subtitle": "Four simple steps to understanding your loan agreement",
    "steps": {
      "upload": {
        "title": "Upload",
        "description": "Upload your loan agreement PDF or image"
      },
      "extract": {
        "title": "Extract",
        "description": "System extracts key terms and clauses"
      },
      "analyze": {
        "title": "Analyze",
        "description": "Comprehensive analysis of costs and risks"
      },
      "decide": {
        "title": "Decide",
        "description": "Make informed decisions with clarity"
      }
    }
  },
  "trust": {
    "sectionTitle": "Why Choose TrueTerms",
    "sectionSubtitle": "Built with transparency and trust at the core",
    "transparentAnalysis": {
      "title": "Transparent Analysis",
      "description": "Every fee, charge, and clause explained in plain language you can understand."
    },
    "explainableInsights": {
      "title": "Explainable Financial Insights",
      "description": "Clear breakdowns of how costs are calculated and what they mean for your finances."
    },
    "privacyFirst": {
      "title": "Privacy First",
      "description": "Your documents are processed securely and never stored on our servers."
    }
  },
  "about": {
    "title": "About TrueTerms AI",
    "description1": "TrueTerms AI is an AI-powered platform that helps you understand loan agreements before signing. We combine advanced AI analysis with a premium banking aesthetic to provide clear, actionable insights.",
    "description2": "Our mission is to empower borrowers with transparency, helping them make informed decisions and negotiate better terms. All processing happens securely in your browser without storing data on our servers."
  },
  "upload": {
    "pageTitle": "Upload Loan Document",
    "pageDescription": "Upload your loan agreement or credit card terms for a secure financial analysis.",
    "acceptedDocuments": "Accepted Documents",
    "documentTypes": {
      "homeLoan": "Home Loan",
      "vehicleLoan": "Vehicle Loan",
      "creditCard": "Credit Card Terms",
      "educationLoan": "Education Loan",
      "businessLoan": "Business Loan",
      "personalLoan": "Personal Loan"
    },
    "securityFeatures": {
      "secureProcessing": {
        "title": "Secure Processing",
        "description": "Bank-grade encryption for document handling"
      },
      "privacyFirst": {
        "title": "Privacy First",
        "description": "Your data is never sold or shared"
      },
      "noStorage": {
        "title": "No Permanent Storage",
        "description": "Documents are deleted after analysis"
      }
    },
    "dropzone": {
      "dragActive": "Drop your file here",
      "dragIdle": "Drag & Drop your file here",
      "or": "or",
      "browseFiles": "Browse Files",
      "pdfOnly": "PDF only",
      "maxSize": "Max",
      "fileSizeError": "File size must be less than {size} MB",
      "fileTypeError": "Only PDF files are supported"
    },
    "fileSelected": {
      "remove": "Remove",
      "analyze": "Analyze Document"
    },
    "uploading": {
      "title": "Uploading...",
      "progress": "{progress}%"
    },
    "analyzing": {
      "title": "Analyzing Document",
      "description": "Extracting and analyzing terms...",
      "patience": "This may take a moment"
    },
    "success": {
      "title": "Analysis Complete",
      "message": "Your document has been analyzed successfully",
      "redirecting": "Redirecting to processing..."
    },
    "error": {
      "title": "Upload Failed",
      "tryAgain": "Try Again"
    },
    "demo": {
      "title": "Try Demo Document",
      "description": "See how TrueTerms analyzes a sample loan agreement without uploading your own document.",
      "button": "Try Demo"
    },
    "recentAnalyses": "Recent Analyses",
    "viewAnalysis": "View",
    "securityAndPrivacy": "Security & Privacy"
  },
  "processing": {
    "pageTitle": "Processing",
    "headerTitle": "Analyzing Your Loan Document",
    "headerSubtitle": "Please wait while we securely analyze your document.",
    "progressLabel": "Processing",
    "currentStep": "Current step:",
    "secureProcessing": "Secure processing",
    "completion": {
      "title": "Analysis Complete",
      "description": "Your personalized report is ready. We've analyzed your document and prepared a comprehensive breakdown of costs, risks, and recommendations.",
      "viewReport": "View Report",
      "redirectMessage": "Redirecting to dashboard in {seconds} seconds..."
    },
    "error": {
      "title": "Processing Failed",
      "message": "We encountered an issue while analyzing your document. Please try again or contact support if the problem persists.",
      "tryAgain": "Try Again",
      "backToUpload": "Back to Upload"
    },
    "localProcessing": {
      "title": "Processing locally in your browser",
      "description": "Your document is being analyzed securely. Do not close this window until the analysis is complete."
    },
    "timeRemaining": "Est. {time} remaining",
    "steps": {
      "readingDocument": {
        "title": "Reading document",
        "description": "Extracting text and structure from your PDF"
      },
      "detectingLoanType": {
        "title": "Detecting loan type",
        "description": "Identifying the type of loan agreement"
      },
      "extractingFinancialInfo": {
        "title": "Extracting financial information",
        "description": "Finding loan amount, interest rate, and tenure"
      },
      "identifyingHiddenCharges": {
        "title": "Identifying hidden charges",
        "description": "Scanning for processing fees and penalties"
      },
      "calculatingApr": {
        "title": "Calculating Effective APR",
        "description": "Computing the true annual percentage rate"
      },
      "computingHealthScore": {
        "title": "Computing Loan Health Score",
        "description": "Assessing overall fairness and transparency"
      },
      "generatingRiskAnalysis": {
        "title": "Generating Risk Analysis",
        "description": "Identifying potential risks and concerns"
      },
      "preparingRecommendation": {
        "title": "Preparing Recommendation",
        "description": "Creating actionable advice based on findings"
      },
      "finalizingReport": {
        "title": "Finalizing Report",
        "description": "Compiling your comprehensive analysis"
      }
    }
  },
  "dashboard": {
    "pageTitle": "Loan Analysis Report",
    "downloadReport": "Download Report",
    "share": "Share",
    "newAnalysis": "New Analysis",
    "loanHealth": {
      "title": "Loan Health Score",
      "scoreLabel": "Score",
      "excellent": "EXCELLENT",
      "good": "GOOD",
      "fair": "FAIR",
      "poor": "POOR",
      "lowRisk": "LOW RISK",
      "mediumRisk": "MEDIUM RISK",
      "highRisk": "HIGH RISK"
    },
    "recommendation": {
      "title": "Recommendation",
      "proceed": "Proceed",
      "negotiate": "Negotiate First",
      "avoid": "Avoid",
      "review": "Review",
      "proceedDescription": "The loan terms are fair and transparent.",
      "negotiateDescription": "Some terms could be improved with negotiation.",
      "avoidDescription": "Significant concerns identified in this agreement.",
      "reviewDescription": "Please review the analysis carefully."
    },
    "loanOverview": {
      "title": "Loan Overview",
      "loanAmount": "Loan Amount",
      "interestRate": "Interest Rate",
      "apr": "APR",
      "tenure": "Tenure",
      "emi": "EMI",
      "processingFee": "Processing Fee",
      "insurance": "Insurance",
      "months": "months",
      "years": "years"
    },
    "trueCost": {
      "title": "True Cost Breakdown",
      "principal": "Principal",
      "interest": "Interest",
      "fees": "Fees",
      "insurance": "Insurance",
      "totalRepayment": "Total Repayment",
      "interestBreakdown": "Interest Breakdown"
    },
    "hiddenCharges": {
      "title": "Hidden Charges",
      "description": "Additional fees and charges that may not be immediately apparent",
      "highSeverity": "High",
      "mediumSeverity": "Medium",
      "lowSeverity": "Low"
    },
    "riskAnalysis": {
      "title": "Risk Analysis",
      "financial": "Financial",
      "legal": "Legal",
      "flexibility": "Flexibility",
      "transparency": "Transparency",
      "description": "Identified risks in your loan agreement"
    },
    "aiInsights": {
      "title": "AI Insights",
      "executiveSummary": "Executive Summary",
      "positiveHighlights": "Positive Highlights",
      "thingsToWatch": "Things to Watch",
      "hiddenChargesExplained": "Hidden Charges Explained",
      "suggestedQuestions": "Suggested Questions for Your Bank",
      "confidence": "Analysis Confidence",
      "highConfidence": "High Confidence",
      "mediumConfidence": "Medium Confidence",
      "lowConfidence": "Low Confidence"
    },
    "negotiation": {
      "title": "Negotiation Suggestions",
      "priority": {
        "high": "High Priority",
        "medium": "Medium Priority",
        "low": "Low Priority"
      },
      "script": "Suggested Script",
      "expectedOutcome": "Expected Outcome",
      "questionsToAsk": "Questions to Ask"
    },
    "bankComparison": {
      "title": "Bank Comparison",
      "bestMatch": "Best Match",
      "interestRate": "Interest Rate",
      "processingFee": "Processing Fee",
      "overallScore": "Overall Score",
      "yourLoan": "Your Loan",
      "comparedToMarket": "Compared to market average"
    },
    "recommendedBanks": {
      "title": "Recommended Banks",
      "topAlternatives": "Top alternatives based on your profile"
    },
    "comparisonTable": {
      "title": "Detailed Comparison",
      "bank": "Bank",
      "interestRate": "Interest Rate",
      "processingFee": "Proc. Fee",
      "features": "Key Features",
      "score": "Score"
    },
    "financialHealth": {
      "title": "Financial Health Score",
      "description": "Your overall financial health assessment"
    },
    "futureSavings": {
      "title": "Future Savings Estimate",
      "description": "Projected savings based on current terms"
    },
    "actionPlan": {
      "title": "Priority Action Plan",
      "immediate": "Immediate Actions",
      "shortTerm": "Short Term",
      "longTerm": "Long Term"
    },
    "personalizedAnalysis": {
      "title": "Personalized Financial Analysis",
      "monthlyPayment": "Monthly Payment",
      "debtToIncome": "Debt-to-Income Ratio",
      "affordability": "Affordability Assessment",
      "cashFlow": "Cash Flow Impact",
      "prepaymentOptions": "Prepayment Options"
    },
    "insightsSidebar": {
      "quickFacts": "Quick Facts",
      "keyObservations": "Key Observations",
      "positive": "Positive",
      "concern": "Concern",
      "neutral": "Neutral",
      "documentsProcessed": "Documents Processed",
      "confidenceScore": "Confidence Score"
    }
  },
  "footer": {
    "copyright": "© {year} TrueTerms AI. All rights reserved.",
    "tagline": "AI-Powered Loan Decision Intelligence",
    "links": {
      "terms": "Terms",
      "privacy": "Privacy",
      "contact": "Contact"
    }
  },
  "accessibility": {
    "switchToLight": "Switch to light mode",
    "switchToDark": "Switch to dark mode",
    "decreaseFontSize": "Decrease font size",
    "resetFontSize": "Reset font size",
    "increaseFontSize": "Increase font size",
    "fileUploadArea": "File upload area",
    "chooseFile": "Choose file"
  },
  "common": {
    "loading": "Loading...",
    "error": "Error",
    "success": "Success",
    "cancel": "Cancel",
    "save": "Save",
    "edit": "Edit",
    "delete": "Delete",
    "close": "Close",
    "open": "Open",
    "next": "Next",
    "previous": "Previous",
    "submit": "Submit",
    "continue": "Continue",
    "back": "Back",
    "skip": "Skip",
    "done": "Done",
    "view": "View",
    "download": "Download",
    "share": "Share",
    "copy": "Copy",
    "copied": "Copied!",
    "retry": "Retry",
    "tryAgain": "Try Again",
    "learnMore": "Learn More",
    "readMore": "Read More",
    "showMore": "Show More",
    "showLess": "Show Less",
    "expand": "Expand",
    "collapse": "Collapse"
  },
  "currency": {
    "inr": "₹",
    "format": "{symbol} {amount}"
  },
  "time": {
    "justNow": "just now",
    "minutesAgo": "{count} minute ago | {count} minutes ago",
    "hoursAgo": "{count} hour ago | {count} hours ago",
    "daysAgo": "{count} day ago | {count} days ago",
    "weeksAgo": "{count} week ago | {count} weeks ago",
    "monthsAgo": "{count} month ago | {count} months ago",
    "yearsAgo": "{count} year ago | {count} years ago"
  },
  "validation": {
    "required": "This field is required",
    "email": "Please enter a valid email address",
    "minLength": "Must be at least {min} characters",
    "maxLength": "Must be at most {max} characters",
    "passwordMismatch": "Passwords do not match",
    "invalidFile": "Invalid file format",
    "fileTooLarge": "File is too large"
  },
  "errors": {
    "generic": "Something went wrong. Please try again.",
    "network": "Network error. Please check your connection.",
    "server": "Server error. Please try again later.",
    "notFound": "Page not found",
    "unauthorized": "Unauthorized access",
    "forbidden": "Access forbidden"
  }
};

// Import other translation resources (can be empty fallbacks for SSR safety)
import hiData from "../../messages/hi.json";
import taData from "../../messages/ta.json";
import teData from "../../messages/te.json";
import mlData from "../../messages/ml.json";
import knData from "../../messages/kn.json";
import mrData from "../../messages/mr.json";
import guData from "../../messages/gu.json";
import bnData from "../../messages/bn.json";
import paData from "../../messages/pa.json";
import orData from "../../messages/or.json";
import asData from "../../messages/as.json";
import urData from "../../messages/ur.json";
import saData from "../../messages/sa.json";
import kokData from "../../messages/kok.json";
import mniData from "../../messages/mni.json";
import brxData from "../../messages/brx.json";
import satData from "../../messages/sat.json";
import doiData from "../../messages/doi.json";
import ksData from "../../messages/ks.json";
import maiData from "../../messages/mai.json";
import neData from "../../messages/ne.json";

const hi = hiData || {};
const ta = taData || {};
const te = teData || {};
const ml = mlData || {};
const kn = knData || {};
const mr = mrData || {};
const gu = guData || {};
const bn = bnData || {};
const pa = paData || {};
const or = orData || {};
const as = asData || {};
const ur = urData || {};
const sa = saData || {};
const kok = kokData || {};
const mni = mniData || {};
const brx = brxData || {};
const sat = satData || {};
const doi = doiData || {};
const ks = ksData || {};
const mai = maiData || {};
const ne = neData || {};

// Define all supported locales
export const SUPPORTED_LOCALES = [
  "en", "hi", "ta", "te", "ml", "kn", "mr", "gu", "bn", "pa",
  "or", "as", "ur", "sa", "kok", "mni", "brx", "sat", "doi", "ks", "mai", "ne"
] as const;

export type Locale = typeof SUPPORTED_LOCALES[number];

// Locale metadata for language selector
export interface LocaleMetadata {
  code: Locale;
  name: string;
  nativeName: string;
  rtl: boolean;
  flag?: string;
}

export const LOCALE_METADATA: Record<Locale, LocaleMetadata> = {
  en: { code: "en", name: "English", nativeName: "English", rtl: false },
  hi: { code: "hi", name: "Hindi", nativeName: "हिन्दी", rtl: false },
  ta: { code: "ta", name: "Tamil", nativeName: "தமிழ்", rtl: false },
  te: { code: "te", name: "Telugu", nativeName: "తెలుగు", rtl: false },
  ml: { code: "ml", name: "Malayalam", nativeName: "മലയാളം", rtl: false },
  kn: { code: "kn", name: "Kannada", nativeName: "ಕನ್ನಡ", rtl: false },
  mr: { code: "mr", name: "Marathi", nativeName: "मराठी", rtl: false },
  gu: { code: "gu", name: "Gujarati", nativeName: "ગુજરાતી", rtl: false },
  bn: { code: "bn", name: "Bengali", nativeName: "বাংলা", rtl: false },
  pa: { code: "pa", name: "Punjabi", nativeName: "ਪੰਜਾਬੀ", rtl: false },
  or: { code: "or", name: "Odia", nativeName: "ଓଡ଼ିଆ", rtl: false },
  as: { code: "as", name: "Assamese", nativeName: "অসমীয়া", rtl: false },
  ur: { code: "ur", name: "Urdu", nativeName: "اردو", rtl: true },
  sa: { code: "sa", name: "Sanskrit", nativeName: "संस्कृत", rtl: false },
  kok: { code: "kok", name: "Konkani", nativeName: "कोंकणी", rtl: false },
  mni: { code: "mni", name: "Manipuri", nativeName: "মৈতৈলোন", rtl: false },
  brx: { code: "brx", name: "Bodo", nativeName: "बड़ो", rtl: false },
  sat: { code: "sat", name: "Santali", nativeName: "ᱥᱟᱱᱛᱟᱲᱤ", rtl: false },
  doi: { code: "doi", name: "Dogri", nativeName: "डोगरी", rtl: false },
  ks: { code: "ks", name: "Kashmiri", nativeName: "کٲشُر", rtl: true },
  mai: { code: "mai", name: "Maithili", nativeName: "मैथिली", rtl: false },
  ne: { code: "ne", name: "Nepali", nativeName: "नेपाली", rtl: false },
};

// Translation resources with fallback
const translations: Record<Locale, Record<string, unknown>> = {
  en: en,
  hi: hi || {},
  ta: ta || {},
  te: te || {},
  ml: ml || {},
  kn: kn || {},
  mr: mr || {},
  gu: gu || {},
  bn: bn || {},
  pa: pa || {},
  or: or || {},
  as: as || {},
  ur: ur || {},
  sa: sa || {},
  kok: kok || {},
  mni: mni || {},
  brx: brx || {},
  sat: sat || {},
  doi: doi || {},
  ks: ks || {},
  mai: mai || {},
  ne: ne || {},
};

// Default locale
export const DEFAULT_LOCALE: Locale = "en";

// Storage key
const LOCALE_STORAGE_KEY = "truetterms-locale";

// Type for translation values
export type TranslationValue = string | string[] | Record<string, unknown>;

// Translation context type
interface TranslationContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
  tn: (key: string, count: number, params?: Record<string, string | number>) => string;
  isRTL: boolean;
  localeMetadata: LocaleMetadata;
  formatCurrency: (amount: number) => string;
  formatNumber: (num: number) => string;
  formatDate: (date: Date | string) => string;
  formatRelativeTime: (date: Date | string) => string;
}

// Default context
const TranslationContext = createContext<TranslationContextType>({
  locale: DEFAULT_LOCALE,
  setLocale: () => {},
  t: (key) => key,
  tn: (key) => key,
  isRTL: false,
  localeMetadata: LOCALE_METADATA[DEFAULT_LOCALE],
  formatCurrency: (amount) => `₹ ${amount.toLocaleString("en-IN")}`,
  formatNumber: (num) => num.toLocaleString("en-IN"),
  formatDate: (date) => new Date(date).toLocaleDateString("en-IN"),
  formatRelativeTime: () => "",
});

// Get nested value from object using dot notation
function getNestedValue(obj: Record<string, unknown>, path: string): TranslationValue | undefined {
  const keys = path.split(".");
  let current: unknown = obj;
  
  for (const key of keys) {
    if (current === null || current === undefined) return undefined;
    if (typeof current !== "object") return undefined;
    current = (current as Record<string, unknown>)[key];
  }
  
  return current as TranslationValue;
}

// Replace parameters in string
function replaceParams(str: string, params?: Record<string, string | number>): string {
  if (!params) return str;
  
  return Object.entries(params).reduce((acc, [key, value]) => {
    return acc.replace(new RegExp(`{${key}}`, "g"), String(value));
  }, str);
}

// Detect browser language
function detectBrowserLocale(): Locale {
  if (typeof navigator === "undefined") return DEFAULT_LOCALE;
  
  const browserLang = navigator.language.split("-")[0].toLowerCase();
  
  // Map browser codes to our locale codes
  const localeMap: Record<string, Locale> = {
    "en": "en",
    "hi": "hi",
    "ta": "ta",
    "te": "te",
    "ml": "ml",
    "kn": "kn",
    "mr": "mr",
    "gu": "gu",
    "bn": "bn",
    "pa": "pa",
    "or": "or",
    "as": "as",
    "ur": "ur",
    "sa": "sa",
    "kok": "kok",
    "mni": "mni",
    "brx": "brx",
    "sat": "sat",
    "doi": "doi",
    "ks": "ks",
    "mai": "mai",
    "ne": "ne",
  };
  
  const detected = localeMap[browserLang];
  if (detected && SUPPORTED_LOCALES.includes(detected)) {
    return detected;
  }
  
  return DEFAULT_LOCALE;
}

// Get initial locale from localStorage or browser
function getInitialLocale(): Locale {
  if (typeof window === "undefined") return DEFAULT_LOCALE;
  
  const stored = localStorage.getItem(LOCALE_STORAGE_KEY) as Locale;
  if (stored && SUPPORTED_LOCALES.includes(stored)) {
    return stored;
  }
  
  return detectBrowserLocale();
}

// Lazy initializer for useState
function getInitialLocaleLazy(): Locale {
  if (typeof window === "undefined") return DEFAULT_LOCALE;
  return getInitialLocale();
}

// Format currency in Indian format
function formatIndianCurrency(amount: number): string {
  const formatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
  return formatter.format(amount);
}

// Format number in Indian format
function formatIndianNumber(num: number): string {
  return num.toLocaleString("en-IN");
}

// Format date
function formatIndianDate(date: Date | string): string {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

// Format relative time
function formatRelativeTime(date: Date | string): string {
  const now = new Date();
  const target = new Date(date);
  const diffMs = now.getTime() - target.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);
  const diffWeek = Math.floor(diffDay / 7);
  const diffMonth = Math.floor(diffDay / 30);
  const diffYear = Math.floor(diffDay / 365);

  if (diffSec < 60) return "just now";
  if (diffMin < 60) return `${diffMin} minute${diffMin > 1 ? "s" : ""} ago`;
  if (diffHour < 24) return `${diffHour} hour${diffHour > 1 ? "s" : ""} ago`;
  if (diffDay < 7) return `${diffDay} day${diffDay > 1 ? "s" : ""} ago`;
  if (diffWeek < 4) return `${diffWeek} week${diffWeek > 1 ? "s" : ""} ago`;
  if (diffMonth < 12) return `${diffMonth} month${diffMonth > 1 ? "s" : ""} ago`;
  return `${diffYear} year${diffYear > 1 ? "s" : ""} ago`;
}

// I18n Provider Component
export const I18nProvider = ({ children }: { children: ReactNode }) => {
  const [locale, setLocaleState] = useState<Locale>(getInitialLocaleLazy);
  const [isMounted, setIsMounted] = useState(() => typeof window !== "undefined");

  // Update locale with persistence
  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale);
    if (typeof window !== "undefined") {
      localStorage.setItem(LOCALE_STORAGE_KEY, newLocale);
      // Update HTML lang attribute
      document.documentElement.lang = newLocale;
      // Update dir for RTL languages
      document.documentElement.dir = LOCALE_METADATA[newLocale].rtl ? "rtl" : "ltr";
    }
  }, []);

  // Translation function
  const t = useCallback((key: string, params?: Record<string, string | number>): string => {
    // Safety check for SSR/static generation
    if (!translations) return key;
    
    const currentTranslations = translations[locale] || translations[DEFAULT_LOCALE];
    const fallbackTranslations = translations[DEFAULT_LOCALE];
    
    if (!currentTranslations) return key;
    
    let value = getNestedValue(currentTranslations, key);
    
    // Fallback to English if not found or empty
    if (!value || (typeof value === "string" && value === "")) {
      value = getNestedValue(fallbackTranslations, key);
    }
    
    // Return the key if no translation found
    if (!value) return key;
    
    // Handle string values
    if (typeof value === "string") {
      return replaceParams(value, params);
    }
    
    // Return key for non-string values (arrays, objects)
    return key;
  }, [locale]);

  // Pluralization function
  const tn = useCallback((key: string, count: number, params?: Record<string, string | number>): string => {
    const currentTranslations = translations[locale];
    const fallbackTranslations = translations[DEFAULT_LOCALE];
    
    let value = getNestedValue(currentTranslations, key);
    
    // Fallback to English
    if (!value || (typeof value === "string" && value === "")) {
      value = getNestedValue(fallbackTranslations, key);
    }
    
    // Handle plural forms
    if (typeof value === "string" && value.includes(" | ")) {
      const [singular, plural] = value.split(" | ");
      const result = count === 1 ? singular : plural;
      return replaceParams(result, { count, ...params });
    }
    
    // Handle arrays
    if (Array.isArray(value) && value.length >= 2) {
      const result = count === 1 ? value[0] : value[1];
      return replaceParams(result, { count, ...params });
    }
    
    // Fallback to singular/plural logic
    return t(key, { count, ...params });
  }, [locale, t]);

  const localeMetadata = LOCALE_METADATA[locale];
  const isRTL = localeMetadata.rtl;

  // Prevent hydration mismatch by rendering nothing until mounted
  if (!isMounted) {
    return null;
  }

  return (
    <TranslationContext.Provider
      value={{
        locale,
        setLocale,
        t,
        tn,
        isRTL,
        localeMetadata,
        formatCurrency: formatIndianCurrency,
        formatNumber: formatIndianNumber,
        formatDate: formatIndianDate,
        formatRelativeTime,
      }}
    >
      {children}
    </TranslationContext.Provider>
  );
};

// Hook to use translations
export const useTranslation = () => useContext(TranslationContext);

// Hook for locale-specific formatting
export const useLocale = () => {
  const { locale, localeMetadata, isRTL } = useContext(TranslationContext);
  return { locale, localeMetadata, isRTL };
};

// Hook for formatting functions
export const useFormat = () => {
  const { formatCurrency, formatNumber, formatDate, formatRelativeTime } = useContext(TranslationContext);
  return { formatCurrency, formatNumber, formatDate, formatRelativeTime };
};
