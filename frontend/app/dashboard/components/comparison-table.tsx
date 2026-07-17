"use client";

import { Card, CardHeader, CardTitle, CardContent } from '@/app/components/card';
import type { BankComparisonResult } from '@/lib/comparison/types';

interface ComparisonTableProps {
  rankedList: BankComparisonResult[];
}

export function ComparisonTable({ rankedList }: ComparisonTableProps) {
  return (
    <Card variant="default" className="overflow-x-auto">
      <CardHeader>
        <CardTitle>Full Bank Comparison</CardTitle>
      </CardHeader>
      <CardContent>
        <table className="w-full text-sm border-collapse">
          <thead className="bg-border-subtle">
            <tr>
              <th className="p-2 text-left font-medium">Bank</th>
              <th className="p-2 text-left font-medium">Interest</th>
              <th className="p-2 text-left font-medium">Processing Fee</th>
              <th className="p-2 text-left font-medium">Foreclosure</th>
              <th className="p-2 text-left font-medium">Pre‑payment</th>
              <th className="p-2 text-left font-medium">Documentation</th>
              <th className="p-2 text-left font-medium">Insurance</th>
              <th className="p-2 text-left font-medium">Score</th>
            </tr>
          </thead>
          <tbody>
            {rankedList.map((b, i) => (
              <tr key={i} className={i % 2 === 0 ? 'bg-card' : ''}>
                <td className="p-2 font-medium text-text-primary">{b.bank.bankName}</td>
                <td className="p-2 text-text-secondary">{b.bank.interestRateRange}</td>
                <td className="p-2 text-text-secondary">{b.bank.processingFeePolicy}</td>
                <td className="p-2 text-text-secondary">{b.bank.foreclosurePolicy}</td>
                <td className="p-2 text-text-secondary">{b.bank.prepaymentPolicy}</td>
                <td className="p-2 text-text-secondary">{b.bank.documentationCharges}</td>
                <td className="p-2 text-text-secondary">{b.bank.insuranceInformation}</td>
                <td className="p-2 font-semibold text-primary">{b.totalScore}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}
