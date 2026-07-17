import type { LoanData, LoanDocumentType } from '@/types/loan';
import type { DashboardData } from '@/data/mockDashboard';

/**
 * Convert mock dashboard data into a LoanData object suitable for the Finance Engine.
 * This is a temporary bridge until the Extraction Pipeline provides real LoanData.
 */
export function loanDataFromMock(mock: DashboardData): LoanData {
  // Derive loan type from mock.loanType string (lowercase, replace spaces)
  const typeMap: Record<string, LoanDocumentType> = {
    'home loan': 'home',
    'personal loan': 'personal',
    'vehicle loan': 'vehicle',
    'education loan': 'education',
    'business loan': 'business',
    'credit card': 'credit-card',
  };
  const normalized = mock.loanType.toLowerCase();
  const loanType = typeMap[normalized] ?? 'unknown';

  return {
    lenderName: mock.documentName ?? '',
    loanType,
    borrowerName: '',
    principal: mock.loanOverview.loanAmount,
    interestRate: mock.loanOverview.interestRate,
    effectiveAPR: mock.loanOverview.apr,
    tenureMonths: mock.loanOverview.tenure,
    emi: mock.loanOverview.emi,
    processingFee: mock.loanOverview.processingFee,
    insurance: mock.loanOverview.insurance,
    documentationCharges: 0,
    prepaymentPenalty: 0,
    foreclosureCharges: 0,
    latePaymentPenalty: 0,
    otherCharges: 0,
    loanPurpose: '',
    disbursementDate: '',
    maturityDate: '',
    notes: '',
    confidenceScore: mock.confidenceScore,
  };
}
