"use client";

import { Wallet, Percent, Clock, IndianRupee, Calendar, Receipt } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/card";
import {
  formatCurrency,
  formatPercentage,
} from "@/data/mockDashboard";

interface LoanOverviewCardProps {
  loanAmount: number;
  interestRate: number;
  apr: number;
  tenure: number;
  emi: number;
  processingFee: number;
  insurance: number;
}

export function LoanOverviewCard({
  loanAmount,
  interestRate,
  apr,
  tenure,
  emi,
  processingFee,
  insurance,
}: LoanOverviewCardProps) {
  const tenureYears = Math.floor(tenure / 12);
  const tenureMonths = tenure % 12;

  const overviewItems = [
    {
      icon: Wallet,
      label: "Loan Amount",
      value: formatCurrency(loanAmount),
      highlight: true,
    },
    {
      icon: Percent,
      label: "Interest Rate",
      value: formatPercentage(interestRate),
    },
    {
      icon: Percent,
      label: "Effective APR",
      value: formatPercentage(apr),
    },
    {
      icon: IndianRupee,
      label: "Monthly EMI",
      value: formatCurrency(emi),
    },
    {
      icon: Calendar,
      label: "Tenure",
      value:
        tenureMonths > 0
          ? `${tenureYears} years ${tenureMonths} months`
          : `${tenureYears} years`,
    },
    {
      icon: Receipt,
      label: "Processing Fee",
      value: formatCurrency(processingFee),
    },
  ];

  return (
    <Card variant="default" className="h-full">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-accent" />
          <CardTitle>Loan Overview</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          {overviewItems.map((item) => (
            <div
              key={item.label}
              className="p-4 bg-border-subtle rounded-lg"
            >
              <div className="flex items-center gap-2 mb-2">
                <item.icon className="h-4 w-4 text-text-muted" />
                <span className="text-xs text-text-tertiary uppercase tracking-wide font-medium">
                  {item.label}
                </span>
              </div>
              <p
                className={`text-lg font-semibold ${
                  item.highlight ? "text-primary" : "text-text-primary"
                }`}
              >
                {item.value}
              </p>
            </div>
          ))}
        </div>

        {/* Insurance Note */}
        {insurance > 0 && (
          <div className="mt-4 p-3 bg-status-amber/10 border border-status-amber/20 rounded-lg">
            <p className="text-xs text-text-tertiary uppercase tracking-wide font-medium mb-1">
              Insurance Included
            </p>
            <p className="text-sm text-text-secondary">
              Loan insurance premium of {formatCurrency(insurance)} will be added
              to your total cost.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
