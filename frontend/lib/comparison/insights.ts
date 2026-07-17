import type { BankComparisonResult, ComparisonOutput } from '@/lib/comparison/types';

/**
 * Generate a brief insight string for each bank comparison result.
 * This can be displayed in UI tables or cards.
 */
export function generateInsights(comparison: ComparisonOutput): string[] {
  return comparison.rankedList.map((result) => {
    const { bank, totalScore, strengths, weaknesses } = result;
    const tags = [] as string[];
    if (strengths.includes('Competitive interest rate')) tags.push('Low Rate');
    if (strengths.includes('Low processing fee')) tags.push('Low Fee');
    if (strengths.includes('Favourable foreclosure terms')) tags.push('Easy Foreclosure');
    if (strengths.includes('Flexible pre‑payment options')) tags.push('Flexibility');
    const tagString = tags.length ? ` [${tags.join(', ')}]` : '';
    return `${bank.bankName}: Score ${totalScore}${tagString}`;
  });
}
