"use client";

import { Card, CardHeader, CardTitle, CardContent } from '@/app/components/card';
import { ArrowRight } from 'lucide-react';
import type { BankComparisonResult } from '@/lib/comparison/types';

interface RecommendedBanksCardProps {
  top5: BankComparisonResult[];
}

export function RecommendedBanksCard({ top5 }: RecommendedBanksCardProps) {
  return (
    <Card variant="default" className="h-full">
      <CardHeader>
        <div className="flex items-center gap-2">
          <ArrowRight className="h-5 w-5 text-accent" />
          <CardTitle>Top 5 Recommended Banks</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {top5.map((b, idx) => (
          <div key={idx} className="flex justify-between items-start">
            <div>
              <p className="font-medium text-text-primary">{idx + 1}. {b.bank.bankName}</p>
              <ul className="list-disc list-inside text-xs text-text-secondary space-y-0.5 mt-1">
                {b.strengths.slice(0, 2).map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>
            <p className="font-semibold text-primary">Score {b.totalScore}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
