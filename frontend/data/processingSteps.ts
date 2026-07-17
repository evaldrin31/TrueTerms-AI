import type { LucideIcon } from "lucide-react";
import {
  FileText,
  Search,
  Calculator,
  AlertTriangle,
  Percent,
  Activity,
  ShieldAlert,
  ThumbsUp,
  FileCheck,
} from "lucide-react";

export interface ProcessingStep {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  estimatedDuration: number;
  status: "pending" | "current" | "completed";
}

export const PROCESSING_STEPS: Omit<ProcessingStep, "status">[] = [
  {
    id: "reading-document",
    title: "Reading document",
    description: "Extracting text and structure from your PDF",
    icon: FileText,
    estimatedDuration: 2000,
  },
  {
    id: "detecting-loan-type",
    title: "Detecting loan type",
    description: "Identifying the type of loan agreement",
    icon: Search,
    estimatedDuration: 1500,
  },
  {
    id: "extracting-financial-info",
    title: "Extracting financial information",
    description: "Finding loan amount, interest rate, and tenure",
    icon: Calculator,
    estimatedDuration: 2500,
  },
  {
    id: "identifying-hidden-charges",
    title: "Identifying hidden charges",
    description: "Scanning for processing fees and penalties",
    icon: AlertTriangle,
    estimatedDuration: 2000,
  },
  {
    id: "calculating-apr",
    title: "Calculating Effective APR",
    description: "Computing the true annual percentage rate",
    icon: Percent,
    estimatedDuration: 1800,
  },
  {
    id: "computing-health-score",
    title: "Computing Loan Health Score",
    description: "Assessing overall fairness and transparency",
    icon: Activity,
    estimatedDuration: 2200,
  },
  {
    id: "generating-risk-analysis",
    title: "Generating Risk Analysis",
    description: "Identifying potential risks and concerns",
    icon: ShieldAlert,
    estimatedDuration: 2000,
  },
  {
    id: "preparing-recommendation",
    title: "Preparing Recommendation",
    description: "Creating actionable advice based on findings",
    icon: ThumbsUp,
    estimatedDuration: 1500,
  },
  {
    id: "finalizing-report",
    title: "Finalizing Report",
    description: "Compiling your comprehensive analysis",
    icon: FileCheck,
    estimatedDuration: 2000,
  },
];

export const TOTAL_ESTIMATED_DURATION = PROCESSING_STEPS.reduce(
  (total, step) => total + step.estimatedDuration,
  0
);

export function getInitialSteps(): ProcessingStep[] {
  return PROCESSING_STEPS.map((step, index) => ({
    ...step,
    status: index === 0 ? "current" : "pending",
  }));
}
