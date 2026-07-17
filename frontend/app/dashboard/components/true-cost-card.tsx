"use client";

import { PieChart, IndianRupee } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/card";
import { formatCurrency } from "@/data/mockDashboard";

interface TrueCostCardProps {
  principal: number;
  interest: number;
  fees: number;
  insurance: number;
  totalRepayment: number;
}

export function TrueCostCard({
  principal,
  interest,
  fees,
  insurance,
  totalRepayment,
}: TrueCostCardProps) {
  const costItems = [
    {
      label: "Principal Amount",
      amount: principal,
      color: "bg-primary",
      percentage: Math.round((principal / totalRepayment) * 100),
    },
    {
      label: "Total Interest",
      amount: interest,
      color: "bg-accent",
      percentage: Math.round((interest / totalRepayment) * 100),
    },
    {
      label: "Processing & Other Fees",
      amount: fees,
      color: "bg-status-amber",
      percentage: Math.round((fees / totalRepayment) * 100),
    },
    {
      label: "Insurance Premium",
      amount: insurance,
      color: "bg-status-red",
      percentage: Math.round((insurance / totalRepayment) * 100),
    },
  ];

  return (
    <Card variant="default" className="h-full">
      <CardHeader>
        <div className="flex items-center gap-2">
          <PieChart className="h-5 w-5 text-accent" />
          <CardTitle>True Cost Calculator</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Visual Breakdown */}
          <div className="space-y-3">
            {costItems.map((item) => (
              <div key={item.label}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${item.color}`} />
                    <span className="text-sm text-text-secondary">
                      {item.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-text-primary">
                      {formatCurrency(item.amount)}
                    </span>
                    <span className="text-xs text-text-muted w-10 text-right">
                      {item.percentage}%
                    </span>
                  </div>
                </div>
                {/* Progress bar */}
                <div className="h-2 bg-border-subtle rounded-full overflow-hidden">
                  <div
                    className={`h-full ${item.color} rounded-full transition-all duration-500`}
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Divider */}
          <div className="border-t border-border" />

          {/* Total Repayment */}
          <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <IndianRupee className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-medium text-text-primary">
                    Estimated Total Repayment
                  </p>
                  <p className="text-xs text-text-tertiary">
                    Over the entire loan tenure
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-primary">
                  {formatCurrency(totalRepayment)}
                </p>
                <p className="text-xs text-text-tertiary">
                  Principal + {formatCurrency(totalRepayment - principal)} extra
                </p>
              </div>
            </div>
          </div>

          {/* Cost Insight */}
          <div className="p-3 bg-border-subtle rounded-lg">
            <p className="text-sm text-text-secondary">
              <span className="font-medium text-text-primary">Cost Insight:</span>{" "}
              You will repay{" "}
              <span className="font-medium text-status-amber">
                {Math.round((totalRepayment / principal - 1) * 100)}% more
              </span>{" "}
              than the principal amount over the loan tenure.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
