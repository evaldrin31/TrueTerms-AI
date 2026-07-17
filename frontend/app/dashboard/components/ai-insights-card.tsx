"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/app/components/card";
import { MessageSquare } from "lucide-react";
import type { AIInsights } from "@/lib/ai/types";

interface AIInsightsCardProps {
  insights: AIInsights;
}

export function AIInsightsCard({ insights }: AIInsightsCardProps) {
  const {
    executiveSummary,
    positiveHighlights,
    thingsToWatch,
    hiddenCharges,
    plainLanguageExplanation,
    suggestedQuestions,
    confidenceNotes,
  } = insights;

  return (
    <Card variant="default" className="h-full">
      <CardHeader>
        <div className="flex items-center gap-2">
          <MessageSquare className="h-5 w-5 text-accent" />
          <CardTitle>AI‑Generated Insights</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 text-sm text-text-secondary">
        {/* Executive Summary */}
        <section>
          <h4 className="font-medium text-text-primary mb-2">Executive Summary</h4>
          <p>{executiveSummary}</p>
        </section>

        {/* Positive Highlights */}
        <section>
          <h4 className="font-medium text-text-primary mb-2">Positive Highlights</h4>
          <ul className="list-disc list-inside space-y-1">
            {positiveHighlights.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </section>

        {/* Things to Watch */}
        <section>
          <h4 className="font-medium text-text-primary mb-2">Things to Watch</h4>
          <ul className="list-disc list-inside space-y-1">
            {thingsToWatch.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </section>

        {/* Hidden Charges Explained */}
        <section>
          <h4 className="font-medium text-text-primary mb-2">Hidden Charges Explained</h4>
          <ul className="list-disc list-inside space-y-1">
            {hiddenCharges.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </section>

        {/* Plain Language Explanation */}
        <section>
          <h4 className="font-medium text-text-primary mb-2">Plain Language Explanation</h4>
          <p>{plainLanguageExplanation}</p>
        </section>

        {/* Suggested Questions */}
        <section>
          <h4 className="font-medium text-text-primary mb-2">Suggested Questions for Bank</h4>
          <ul className="list-disc list-inside space-y-1">
            {suggestedQuestions.map((q, i) => (
              <li key={i}>{q}</li>
            ))}
          </ul>
        </section>

        {/* Confidence Notes */}
        <section>
          <h4 className="font-medium text-text-primary mb-2">Confidence Notes</h4>
          <ul className="list-disc list-inside space-y-1">
            {Object.entries(confidenceNotes).map(([field, level]) => (
              <li key={field}>
                <span className="font-medium">{field}:</span> {level}
              </li>
            ))}
          </ul>
        </section>
      </CardContent>
    </Card>
  );
}
