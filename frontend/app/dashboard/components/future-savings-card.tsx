// Future Savings Card component
"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/app/components/card";
import { PiggyBank } from "lucide-react"; // use an appropriate icon; piggybank is a guess, could be DollarSign
import type { FutureSavings } from "@/lib/analysis/futureSavings";
import { formatCurrency } from "@/data/mockDashboard";

interface FutureSavingsCardProps {
  futureSavings: FutureSavings;
}

export function FutureSavingsCard({ futureSavings }: FutureSavingsCardProps) {
  const { lowerAPR, negotiation, earlyRepayment, lowerProcessingFee, betterBankSelection } = futureSavings;



  const formatAmount = (num: number) =>
    formatCurrency(num);

  const renderDetail = (label: string, detail: { amount: number; explanation: string }) => (
    <div className="mb-4">
      <h5 className="font-medium text-text-primary mb-1">{label}</h5>
      <p className="text-sm text-text-secondary">
        {formatAmount(detail.amount)} – {detail.explanation}
      </p>
    </div>
  );

  return (
    <Card variant="default" className="h-full">
      <CardHeader>
        <div className="flex items-center gap-2">
          <PiggyBank className="h-5 w-5 text-accent" />
          <CardTitle>Future Savings Estimate</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-2 text-sm text-text-secondary">
        {renderDetail("Lower APR", lowerAPR)}
        {renderDetail("Negotiation", negotiation)}
        {renderDetail("Early Repayment", earlyRepayment)}
        {renderDetail("Lower Processing Fee", lowerProcessingFee)}
        {renderDetail("Better Bank Selection", betterBankSelection)}
      </CardContent>
    </Card>
  );
}
