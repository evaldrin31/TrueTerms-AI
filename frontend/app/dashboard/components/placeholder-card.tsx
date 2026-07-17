"use client";

import { MessageSquare, Scale, Clock } from "lucide-react";
import { Card, CardContent } from "@/app/components/card";

interface PlaceholderCardProps {
  type: "negotiation" | "comparison";
}

export function PlaceholderCard({ type }: PlaceholderCardProps) {
  const config = {
    negotiation: {
      icon: MessageSquare,
      title: "Negotiation Suggestions",
      description: "Get AI-powered tips on what terms to negotiate",
    },
    comparison: {
      icon: Scale,
      title: "Loan Comparison",
      description: "Compare with similar loan offers in the market",
    },
  };

  const { icon: Icon, title, description } = config[type];

  return (
    <Card variant="outlined" className="h-full opacity-75">
      <CardContent className="p-6">
        <div className="flex flex-col items-center text-center">
          <div className="w-12 h-12 rounded-full bg-border-subtle flex items-center justify-center mb-4">
            <Icon className="h-6 w-6 text-text-muted" />
          </div>
          <h3 className="text-lg font-medium text-text-primary mb-2">{title}</h3>
          <p className="text-sm text-text-secondary mb-4">{description}</p>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-border-subtle text-text-muted text-xs font-medium">
            <Clock className="h-3 w-3" />
            Coming in the next phase
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
