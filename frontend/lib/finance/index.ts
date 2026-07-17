/**
 * Finance Engine orchestrator – processes a LoanData object and returns a
 * comprehensive FinanceReport.
 */
import type { LoanData } from "@/types/loan";
import type { FinanceReport, RiskAssessment } from "@/types/finance";
import { calculateEMI } from "./calculateEMI";
import { calculateAPR } from "./calculateAPR";
import { calculateTrueCost } from "./calculateTrueCost";
import { calculateLoanHealthScore } from "./loanHealthScore";
import { assessRisks } from "./riskAssessment";
import { generateRecommendation } from "./recommendation";

export function processFinance(data: LoanData): FinanceReport {
  // Calculate individual components
  const emi = calculateEMI(data);
  const effectiveAPR = calculateAPR(data);
  const trueCost = calculateTrueCost({ ...data, emi });
  const loanHealth = calculateLoanHealthScore({ ...data, emi, effectiveAPR });
  const riskAssessment: RiskAssessment = assessRisks({ ...data, emi, effectiveAPR });
  const recommendation = generateRecommendation(loanHealth, riskAssessment);

  return {
    emi,
    effectiveAPR,
    trueCost,
    loanHealth,
    riskAssessment,
    recommendation,
  };
}
