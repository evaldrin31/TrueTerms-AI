import type { LoanData } from '@/types/loan';
import type { FinanceReport } from '@/types/finance';
import { BANK_DATA } from '@/data/banks';
import type { BankInfo, BankComparisonResult, ComparisonOutput } from '@/lib/comparison/types';
import { rankBanks } from './ranking';

/** Helper to parse a percentage range string like "6.70% - 9.70%" */
function parseRateRange(range: string): [number, number] {
  const parts = range.split('-').map((p) => p.trim().replace('%', ''));
  const low = parseFloat(parts[0]) || 0;
  const high = parseFloat(parts[1]) || 0;
  return [low, high];
}

/** Simple numeric extraction from a percentage description string */
function extractPercent(value: string): number {
  const match = value.match(/([0-9]+(?:\.[0-9]+)?)%/);
  return match ? parseFloat(match[1]) : 0;
}

/** Compute individual scores for a bank based on the user's loan data */
function computeScores(bank: BankInfo, loan: LoanData): BankComparisonResult {
  // Interest rate scoring
  const [lowRate, highRate] = parseRateRange(bank.interestRateRange);
  const userRate = loan.interestRate;
  let interestScore: number;
  if (userRate <= lowRate) interestScore = 100;
  else if (userRate <= highRate) interestScore = 70;
  else interestScore = 30;

  // Processing fee scoring – use policy range if available
  const procPercent = extractPercent(bank.processingFeePolicy);
  const processingFeeScore = procPercent ? 100 - procPercent : 80; // lower fee better

  // Foreclosure scoring – lower percentage better
  const foreClosePercent = extractPercent(bank.foreclosurePolicy);
  const foreclosureScore = foreClosePercent ? 100 - foreClosePercent : 80;

  // Pre‑payment scoring – lower penalty better
  const prepayPercent = extractPercent(bank.prepaymentPolicy);
  const prepaymentScore = prepayPercent ? 100 - prepayPercent : 80;

  // Documentation scoring – assume lower charges better (use any number)
  const docPercent = extractPercent(bank.documentationCharges);
  const documentationScore = docPercent ? 100 - docPercent : 80;

  // Insurance scoring – lower insurance premium better
  const insPercent = extractPercent(bank.insuranceInformation);
  const insuranceScore = insPercent ? 100 - insPercent : 80;

  const totalScore = Math.round(
    (interestScore + processingFeeScore + foreclosureScore + prepaymentScore + documentationScore + insuranceScore) / 6,
  );

  // Determine strengths and weaknesses based on simple thresholds
  const strengths: string[] = [];
  const weaknesses: string[] = [];

  if (interestScore >= 80) strengths.push('Competitive interest rate');
  else if (interestScore <= 40) weaknesses.push('Higher interest rate');

  if (processingFeeScore >= 80) strengths.push('Low processing fee');
  else weaknesses.push('Higher processing fee');

  if (foreclosureScore >= 80) strengths.push('Favourable foreclosure terms');
  else weaknesses.push('Foreclosure charges apply');

  if (prepaymentScore >= 80) strengths.push('Flexible pre‑payment options');
  else weaknesses.push('Pre‑payment penalty present');

  if (documentationScore >= 80) strengths.push('Reasonable documentation charges');
  else weaknesses.push('High documentation fees');

  if (insuranceScore >= 80) strengths.push('Low insurance premium');
  else weaknesses.push('Higher insurance cost');

  return {
    bank,
    interestScore,
    processingFeeScore,
    foreclosureScore,
    prepaymentScore,
    documentationScore,
    insuranceScore,
    totalScore,
    strengths,
    weaknesses,
  };
}

/** Main engine – compare user's loan against all banks */
export function compareBanks(loan: LoanData, financeReport: FinanceReport): ComparisonOutput {
  const results = BANK_DATA.map((bank) => computeScores(bank, loan));
  const ranked = rankBanks(results);
  const overallBestMatch = ranked[0];
  const top5 = ranked.slice(0, 5);
  return {
    overallBestMatch,
    top5,
    rankedList: ranked,
  };
}
