import type { BankComparisonResult } from '@/lib/comparison/types';
import type { FilterFunction } from '@/lib/comparison/types';

/** Filter for lowest interest (higher interestScore means lower rate) */
export const filterLowestInterest: FilterFunction = (list) =>
  [...list].sort((a, b) => b.interestScore - a.interestScore);

/** Filter for lowest APR – approximated by interestScore for now */
export const filterLowestApr: FilterFunction = filterLowestInterest;

/** Filter for lowest processing fee */
export const filterLowestProcessingFee: FilterFunction = (list) =>
  [...list].sort((a, b) => b.processingFeeScore - a.processingFeeScore);

/** Filter for lowest EMI – not directly available; use interestScore as proxy */
export const filterLowestEmi: FilterFunction = filterLowestInterest;

/** Filter for highest loan health – use totalScore as proxy for overall health */
export const filterHighestLoanHealth: FilterFunction = (list) =>
  [...list].sort((a, b) => b.totalScore - a.totalScore);

/** Best overall – same as rank (totalScore) */
export const filterBestOverall: FilterFunction = filterHighestLoanHealth;
