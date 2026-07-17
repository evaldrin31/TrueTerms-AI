"use client";

import { CheckCircle, MessageCircle, XCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/card";
import { getRecommendationDisplay } from "@/data/mockDashboard";

interface RecommendationCardProps {
  recommendation: "proceed" | "negotiate" | "avoid";
  explanation: string;
}

const iconMap = {
  CheckCircle: CheckCircle,
  MessageCircle: MessageCircle,
  XCircle: XCircle,
};

export function RecommendationCard({
  recommendation,
  explanation,
}: RecommendationCardProps) {
  const display = getRecommendationDisplay(recommendation);
  const IconComponent = iconMap[display.icon as keyof typeof iconMap] || MessageCircle;

  return (
    <Card variant="elevated" className="h-full">
      <CardHeader>
        <div className="flex items-center gap-2">
          <IconComponent className="h-5 w-5 text-accent" />
          <CardTitle>Recommendation</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center text-center">
          {/* Recommendation Badge */}
          <div
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-lg font-semibold ${display.bgColor} ${display.color} border ${display.borderColor} mb-6`}
          >
            <IconComponent className="h-5 w-5" />
            {display.label}
          </div>

          {/* Explanation */}
          <p className="text-sm text-text-secondary leading-relaxed">
            {explanation}
          </p>

          {/* Additional Context */}
          <div className="mt-6 p-4 bg-border-subtle rounded-lg w-full">
            <p className="text-xs text-text-tertiary uppercase tracking-wide font-medium mb-2">
              What This Means
            </p>
            <p className="text-sm text-text-secondary">
              {recommendation === "proceed" &&
                "You can confidently proceed with this loan. The terms are fair and transparent."}
              {recommendation === "negotiate" &&
                "Review the identified concerns with your lender. Ask about processing fees and penalty clauses."}
              {recommendation === "avoid" &&
                "Consider alternative lenders. The risks outweigh the benefits of this loan offer."}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
