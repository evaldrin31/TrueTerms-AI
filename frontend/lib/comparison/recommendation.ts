import type { BankComparisonResult, ComparisonOutput } from '@/lib/comparison/types';
import { rankBanks } from './ranking';

/**
 * Generate a textual recommendation based on the top bank matches.
 * The output mirrors the structure of the overall best match and lists strengths.
 */
export function generateRecommendation(comparison: ComparisonOutput): string {
  const { overallBestMatch, top5 } = comparison;
  const lines: string[] = [];
  lines.push(`Overall best match: ${overallBestMatch.bank.bankName}`);
  lines.push(`Why it's a good fit:`);
  overallBestMatch.strengths.forEach((s) => lines.push(`- ${s}`));
  lines.push('');
  lines.push('Top 5 recommended banks:');
  top5.forEach((b, idx) => {
    lines.push(`${idx + 1}. ${b.bank.bankName} (Score: ${b.totalScore})`);
    if (b.strengths.length) {
      lines.push(`   Strengths: ${b.strengths.join(', ')}`);
    }
    if (b.weaknesses.length) {
      lines.push(`   Weaknesses: ${b.weaknesses.join(', ')}`);
    }
  });
  return lines.join('\n');
}
