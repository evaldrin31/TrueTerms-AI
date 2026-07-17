"use client";

import { Lightbulb, CheckCircle, AlertCircle, Info, FileCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/card";

interface QuickFact {
  label: string;
  value: string;
}

interface KeyObservation {
  type: "positive" | "concern" | "neutral";
  text: string;
}

interface InsightsSidebarProps {
  quickFacts: QuickFact[];
  keyObservations: KeyObservation[];
  documentsProcessed: number;
  confidenceScore: number;
}

const observationIcons = {
  positive: CheckCircle,
  concern: AlertCircle,
  neutral: Info,
};

const observationColors = {
  positive: "text-status-green bg-status-green/10 border-status-green/20",
  concern: "text-status-amber bg-status-amber/10 border-status-amber/20",
  neutral: "text-text-secondary bg-border-subtle border-border",
};

export function InsightsSidebar({
  quickFacts,
  keyObservations,
  documentsProcessed,
  confidenceScore,
}: InsightsSidebarProps) {
  return (
    <div className="space-y-6">
      {/* Quick Facts */}
      <Card variant="default">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-accent" />
            <CardTitle>Quick Facts</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {quickFacts.map((fact, index) => (
              <div
                key={index}
                className="flex items-center justify-between py-2 border-b border-border-subtle last:border-0 last:pb-0 first:pt-0"
              >
                <span className="text-sm text-text-tertiary">{fact.label}</span>
                <span className="text-sm font-medium text-text-primary">
                  {fact.value}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Key Observations */}
      <Card variant="default">
        <CardHeader>
          <div className="flex items-center gap-2">
            <FileCheck className="h-5 w-5 text-accent" />
            <CardTitle>Key Observations</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {keyObservations.map((observation, index) => {
              const IconComponent = observationIcons[observation.type];
              return (
                <div
                  key={index}
                  className={`flex items-start gap-3 p-3 rounded-lg border ${observationColors[observation.type]}`}
                >
                  <IconComponent className="h-4 w-4 flex-shrink-0 mt-0.5" />
                  <p className="text-sm">{observation.text}</p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Analysis Stats */}
      <Card variant="default">
        <CardContent className="py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-border-subtle rounded-lg">
              <p className="text-2xl font-bold text-primary">
                {documentsProcessed}
              </p>
              <p className="text-xs text-text-tertiary mt-1">Document Processed</p>
            </div>
            <div className="text-center p-3 bg-border-subtle rounded-lg">
              <p className="text-2xl font-bold text-accent">{confidenceScore}%</p>
              <p className="text-xs text-text-tertiary mt-1">Confidence Score</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
