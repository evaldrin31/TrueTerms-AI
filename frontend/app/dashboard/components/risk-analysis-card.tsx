"use client";

import { ShieldAlert } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/card";
import {
  getSeverityDisplay,
  getCategoryLabel,
  getCategoryColor,
} from "@/data/mockDashboard";

interface RiskItem {
  category: "financial" | "legal" | "flexibility" | "transparency";
  title: string;
  description: string;
  severity: "high" | "medium" | "low";
}

interface RiskAnalysisCardProps {
  risks: RiskItem[];
}

export function RiskAnalysisCard({ risks }: RiskAnalysisCardProps) {
  // Group risks by category
  const groupedRisks = risks.reduce((acc, risk) => {
    if (!acc[risk.category]) {
      acc[risk.category] = [];
    }
    acc[risk.category].push(risk);
    return acc;
  }, {} as Record<string, RiskItem[]>);

  const categories = ["financial", "legal", "flexibility", "transparency"];

  return (
    <Card variant="default" className="h-full">
      <CardHeader>
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-5 w-5 text-accent" />
          <CardTitle>Risk Analysis</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {categories.map((category) => {
            const categoryRisks = groupedRisks[category];
            if (!categoryRisks || categoryRisks.length === 0) return null;

            const categoryColors = getCategoryColor(category);

            return (
              <div key={category}>
                <div className="flex items-center gap-2 mb-3">
                  <span
                    className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${categoryColors.bg} ${categoryColors.text}`}
                  >
                    {getCategoryLabel(category)}
                  </span>
                  <span className="text-xs text-text-muted">
                    {categoryRisks.length} risk
                    {categoryRisks.length > 1 ? "s" : ""} identified
                  </span>
                </div>
                <div className="space-y-3">
                  {categoryRisks.map((risk, index) => {
                    const severity = getSeverityDisplay(risk.severity);
                    return (
                      <div
                        key={index}
                        className="p-3 border border-border rounded-lg hover:border-accent/30 transition-colors"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <p className="text-sm font-medium text-text-primary">
                                {risk.title}
                              </p>
                            </div>
                            <p className="text-xs text-text-tertiary">
                              {risk.description}
                            </p>
                          </div>
                          <span
                            className={`inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium whitespace-nowrap ${severity.bgColor} ${severity.color}`}
                          >
                            {severity.label}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary */}
        {risks.length > 0 && (
          <div className="mt-6 p-3 bg-border-subtle rounded-lg">
            <p className="text-xs text-text-tertiary uppercase tracking-wide font-medium mb-1">
              Risk Summary
            </p>
            <p className="text-sm text-text-secondary">
              Total of {risks.length} risks identified across{" "}
              {Object.keys(groupedRisks).length} categories. Review each item
              carefully before proceeding.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
