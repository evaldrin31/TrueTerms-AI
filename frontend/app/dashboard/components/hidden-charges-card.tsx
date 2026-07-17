"use client";

import { AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/card";
import { getSeverityDisplay, formatCurrency } from "@/data/mockDashboard";

interface HiddenCharge {
  name: string;
  amount: number;
  description: string;
  severity: "high" | "medium" | "low";
}

interface HiddenChargesCardProps {
  charges: HiddenCharge[];
}

export function HiddenChargesCard({ charges }: HiddenChargesCardProps) {
  const totalHiddenCharges = charges.reduce((sum, charge) => sum + charge.amount, 0);

  return (
    <Card variant="default" className="h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-accent" />
            <CardTitle>Hidden Charges Identified</CardTitle>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-text-tertiary">Total:</span>
            <span className="font-semibold text-status-red">
              {formatCurrency(totalHiddenCharges)}
            </span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {charges.map((charge, index) => {
            const severity = getSeverityDisplay(charge.severity);
            return (
              <div
                key={index}
                className="p-3 border border-border rounded-lg hover:border-accent/30 transition-colors"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-sm font-medium text-text-primary">
                        {charge.name}
                      </p>
                      <span
                        className={`inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium ${severity.bgColor} ${severity.color}`}
                      >
                        {severity.label}
                      </span>
                    </div>
                    <p className="text-xs text-text-tertiary">
                      {charge.description}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-text-primary">
                      {formatCurrency(charge.amount)}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Warning Note */}
        <div className="mt-4 p-3 bg-status-amber/10 border border-status-amber/20 rounded-lg">
          <p className="text-xs text-text-secondary">
            <span className="font-medium text-status-amber">Note:</span> These
            charges were identified in the agreement but may not have been
            prominently disclosed during initial discussions.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
