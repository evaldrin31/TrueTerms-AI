// Mock Dashboard Data
// All data is realistic sample data for demonstration
// Future backend integration only requires replacing this data source

export interface LoanOverview {
  loanAmount: number;
  interestRate: number;
  apr: number;
  tenure: number; // in months
  emi: number;
  processingFee: number;
  insurance: number;
}

export interface TrueCostBreakdown {
  principal: number;
  interest: number;
  fees: number;
  insurance: number;
  totalRepayment: number;
}

export interface HiddenCharge {
  name: string;
  amount: number;
  description: string;
  severity: "high" | "medium" | "low";
}

export interface RiskItem {
  category: "financial" | "legal" | "flexibility" | "transparency";
  title: string;
  description: string;
  severity: "high" | "medium" | "low";
}

export interface QuickFact {
  label: string;
  value: string;
}

export interface KeyObservation {
  type: "positive" | "concern" | "neutral";
  text: string;
}

export interface DashboardData {
  // Document info
  documentName: string;
  analysisDate: string;
  loanType: string;

  // Loan Health Score
  loanHealthScore: number;
  scoreLabel: string;
  scoreDescription: string;

  // Recommendation
  recommendation: "proceed" | "negotiate" | "avoid";
  recommendationExplanation: string;

  // Executive Summary
  executiveSummary: string[];

  // Loan Overview
  loanOverview: LoanOverview;

  // True Cost
  trueCost: TrueCostBreakdown;

  // Hidden Charges
  hiddenCharges: HiddenCharge[];

  // Risk Analysis
  risks: RiskItem[];

  // Insights Sidebar
  quickFacts: QuickFact[];
  keyObservations: KeyObservation[];
  documentsProcessed: number;
  confidenceScore: number;
}

// Format currency in Indian Rupees
export function formatCurrency(amount: number): string {
  // Deterministic Indian currency formatting without relying on Intl locale support
  const intPart = Math.round(amount).toString();
  if (intPart.length <= 3) {
    return `₹${intPart}`;
  }
  const last3 = intPart.slice(-3);
  const rest = intPart.slice(0, -3);
  const restGrouped = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return `₹${restGrouped},${last3}`;
}

// Format percentage
export function formatPercentage(value: number): string {
  return `${value.toFixed(2)}%`;
}

// Format number with commas
export function formatNumber(num: number): string {
  return new Intl.NumberFormat("en-IN").format(num);
}

// Mock data for a Home Loan agreement
export const MOCK_DASHBOARD_DATA: DashboardData = {
  documentName: "Home_Loan_Agreement_SBI_2024.pdf",
  analysisDate: "2026-07-17",
  loanType: "Home Loan",

  // Loan Health Score (0-100)
  loanHealthScore: 82,
  scoreLabel: "LOW RISK",
  scoreDescription:
    "This loan agreement shows good transparency with reasonable terms. Most clauses are standard, though there are a few areas worth discussing with your lender.",

  // Recommendation: "proceed" | "negotiate" | "avoid"
  recommendation: "negotiate",
  recommendationExplanation:
    "The loan terms are generally fair, but you may be able to negotiate lower processing fees and remove certain penalty clauses before signing.",

  // Executive Summary (max 5-6 short paragraphs)
  executiveSummary: [
    "This is a standard home loan agreement from a nationalized bank with competitive interest rates and transparent fee structures.",
    "The loan amount of ₹50,00,000 is offered at an interest rate of 8.5% per annum with an effective APR of 8.72%.",
    "The tenure of 20 years (240 months) results in an EMI of ₹43,391, which is within reasonable limits for the loan amount.",
    "Several charges have been identified that were not prominently disclosed, including loan insurance and documentation fees totaling ₹75,000.",
    "The agreement includes standard prepayment clauses but watch out for foreclosure charges applicable in the first 3 years.",
    "Overall, this is a decent loan offer, but we recommend negotiating the processing fees and clarifying the insurance terms before proceeding.",
  ],

  // Loan Overview
  loanOverview: {
    loanAmount: 5000000, // ₹50 Lakhs
    interestRate: 8.5,
    apr: 8.72,
    tenure: 240, // 20 years
    emi: 43391,
    processingFee: 50000, // 1% of loan amount
    insurance: 25000,
  },

  // True Cost Breakdown
  trueCost: {
    principal: 5000000,
    interest: 5413840, // Total interest over 20 years
    fees: 75000, // Processing + documentation
    insurance: 25000,
    totalRepayment: 10513840, // Principal + Interest + Fees + Insurance
  },

  // Hidden Charges
  hiddenCharges: [
    {
      name: "Loan Insurance Premium",
      amount: 25000,
      description: "Mandatory loan protection insurance not clearly disclosed upfront",
      severity: "medium",
    },
    {
      name: "Documentation Charges",
      amount: 15000,
      description: "Legal documentation and verification fees",
      severity: "low",
    },
    {
      name: "Foreclosure Penalty",
      amount: 25000,
      description: "2% penalty if loan is closed within first 3 years",
      severity: "high",
    },
    {
      name: "Late Payment Fee",
      amount: 2000,
      description: "Per occurrence fee for delayed EMI payments",
      severity: "medium",
    },
    {
      name: "Cheque Bounce Charges",
      amount: 500,
      description: "Fee for failed auto-debit transactions",
      severity: "low",
    },
  ],

  // Risk Analysis
  risks: [
    {
      category: "financial",
      title: "High Total Interest Burden",
      description:
        "Over 20 years, you will pay ₹54,13,840 in interest, which is 108% of the principal amount. Consider shorter tenure if possible.",
      severity: "medium",
    },
    {
      category: "legal",
      title: "Foreclosure Restrictions",
      description:
        "2% penalty on outstanding principal if closed within 3 years limits your flexibility to refinance or prepay.",
      severity: "high",
    },
    {
      category: "flexibility",
      title: "Limited EMI Holiday Option",
      description:
        "No provision for EMI moratorium during emergencies like job loss or medical crises.",
      severity: "medium",
    },
    {
      category: "transparency",
      title: "Floating Rate Change Notice",
      description:
        "Bank can revise floating rates with only 15 days notice, which is shorter than the recommended 30 days.",
      severity: "low",
    },
    {
      category: "financial",
      title: "Insurance Cost Not Included in APR",
      description:
        "The mandatory loan insurance premium is not factored into the advertised APR, understating the true cost.",
      severity: "medium",
    },
    {
      category: "legal",
      title: "Security Agreement Terms",
      description:
        "Broad security clause allows the bank to claim other assets beyond the mortgaged property in case of default.",
      severity: "low",
    },
  ],

  // Insights Sidebar
  quickFacts: [
    { label: "Loan Type", value: "Home Loan" },
    { label: "Lender Type", value: "Nationalized Bank" },
    { label: "Interest Type", value: "Floating Rate" },
    { label: "Collateral", value: "Property Mortgage" },
    { label: "Disbursement", value: "Full Amount" },
  ],

  keyObservations: [
    { type: "positive", text: "Competitive interest rate at 8.5%" },
    { type: "positive", text: "No hidden prepayment charges after 3 years" },
    { type: "concern", text: "High processing fee (1% of loan amount)" },
    { type: "concern", text: "Foreclosure penalty in first 3 years" },
    { type: "neutral", text: "Standard floating rate revision clause" },
  ],

  documentsProcessed: 1,
  confidenceScore: 94,
};

// Get recommendation display data
export function getRecommendationDisplay(recommendation: string) {
  switch (recommendation) {
    case "proceed":
      return {
        label: "Proceed",
        color: "text-status-green",
        bgColor: "bg-status-green/10",
        borderColor: "border-status-green/20",
        icon: "CheckCircle",
        description: "The loan terms are fair and transparent.",
      };
    case "negotiate":
      return {
        label: "Negotiate First",
        color: "text-status-amber",
        bgColor: "bg-status-amber/10",
        borderColor: "border-status-amber/20",
        icon: "MessageCircle",
        description: "Some terms could be improved with negotiation.",
      };
    case "avoid":
      return {
        label: "Avoid",
        color: "text-status-red",
        bgColor: "bg-status-red/10",
        borderColor: "border-status-red/20",
        icon: "XCircle",
        description: "Significant concerns identified in this agreement.",
      };
    default:
      return {
        label: "Review",
        color: "text-text-secondary",
        bgColor: "bg-border-subtle",
        borderColor: "border-border",
        icon: "HelpCircle",
        description: "Please review the analysis carefully.",
      };
  }
}

// Get severity display data
export function getSeverityDisplay(severity: string) {
  switch (severity) {
    case "high":
      return {
        label: "High",
        color: "text-status-red",
        bgColor: "bg-status-red/10",
        borderColor: "border-status-red/20",
      };
    case "medium":
      return {
        label: "Medium",
        color: "text-status-amber",
        bgColor: "bg-status-amber/10",
        borderColor: "border-status-amber/20",
      };
    case "low":
      return {
        label: "Low",
        color: "text-status-green",
        bgColor: "bg-status-green/10",
        borderColor: "border-status-green/20",
      };
    default:
      return {
        label: "Unknown",
        color: "text-text-secondary",
        bgColor: "bg-border-subtle",
        borderColor: "border-border",
      };
  }
}

// Get score label based on score
export function getScoreLabel(score: number): string {
  if (score >= 80) return "EXCELLENT";
  if (score >= 60) return "GOOD";
  if (score >= 40) return "FAIR";
  return "POOR";
}

// Get score color based on score
export function getScoreColor(score: number) {
  if (score >= 80) {
    return {
      text: "text-status-green",
      bg: "bg-status-green",
      bgLight: "bg-status-green/10",
      border: "border-status-green/20",
    };
  }
  if (score >= 60) {
    return {
      text: "text-status-amber",
      bg: "bg-status-amber",
      bgLight: "bg-status-amber/10",
      border: "border-status-amber/20",
    };
  }
  if (score >= 40) {
    return {
      text: "text-orange-500",
      bg: "bg-orange-500",
      bgLight: "bg-orange-500/10",
      border: "border-orange-500/20",
    };
  }
  return {
    text: "text-status-red",
    bg: "bg-status-red",
    bgLight: "bg-status-red/10",
    border: "border-status-red/20",
  };
}

// Get category label
export function getCategoryLabel(category: string): string {
  const labels: Record<string, string> = {
    financial: "Financial",
    legal: "Legal",
    flexibility: "Flexibility",
    transparency: "Transparency",
  };
  return labels[category] || category;
}

// Get category color
export function getCategoryColor(category: string) {
  const colors: Record<string, { bg: string; text: string }> = {
    financial: { bg: "bg-blue-500/10", text: "text-blue-600" },
    legal: { bg: "bg-purple-500/10", text: "text-purple-600" },
    flexibility: { bg: "bg-teal-500/10", text: "text-teal-600" },
    transparency: { bg: "bg-indigo-500/10", text: "text-indigo-600" },
  };
  return colors[category] || { bg: "bg-gray-500/10", text: "text-gray-600" };
}
