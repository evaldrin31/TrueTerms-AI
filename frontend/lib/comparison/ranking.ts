import type { BankComparisonResult } from '@/lib/comparison/types';

/** Simple descending sort by totalScore */
export function rankBanks(list: BankComparisonResult[]): BankComparisonResult[] {
  return [...list].sort((a, b) => b.totalScore - a.totalScore);
}
