"use client";

import { Card, CardHeader, CardTitle, CardContent } from '@/app/components/card';
import { Check } from 'lucide-react';
import type { BankComparisonResult } from '@/lib/comparison/types';

interface LoanComparisonCardProps {
  result: BankComparisonResult;
}

export function LoanComparisonCard({ result }: LoanComparisonCardProps) {
  return (
    <Card variant="elevated" className="h-full">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Check className="h-5 w-5 text-status-green" />
          <CardTitle>Best Bank Match</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-lg font-semibold text-primary">
          {result.bank.bankName}
        </p>
        <p className="text-sm text-text-secondary">
          Overall Score: {result.totalScore}
        </p>
        {result.strengths.length > 0 && (
          <div>
            <p className="font-medium text-text-primary mb-1">Strengths</p>
            <ul className="list-disc list-inside space-y-1 text-sm text-text-secondary">
              {result.strengths.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </div>
        )}
        {result.weaknesses.length > 0 && (
          <div>
            <p className="font-medium text-text-primary mb-1">Weaknesses</p>
            <ul className="list-disc list-inside space-y-1 text-sm text-text-secondary">
              {result.weaknesses.map((w, i) => (
                <li key={i}>{w}</li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
