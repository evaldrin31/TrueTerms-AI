// Financial Health Gauge component – similar to LoanHealthCard but for Personalized Analysis
"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/app/components/card";
import { Activity } from "lucide-react";
import { getScoreColor, getScoreLabel } from "@/data/mockDashboard";

interface FinancialHealthGaugeProps {
  score: number;
  grade: string;
  description: string[];
}

export function FinancialHealthGauge({ score, grade, description }: FinancialHealthGaugeProps) {
  const label = getScoreLabel(score);
  const colors = getScoreColor(score);

  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <Card variant="elevated" className="h-full">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Activity className="h-5 w-5 text-accent" />
          <CardTitle>Financial Health Gauge</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center">
          {/* Circular gauge */}
          <div className="relative w-48 h-48 mb-6">
            <svg
              className="w-full h-full transform -rotate-90"
              viewBox="0 0 200 200"
              aria-label={`Financial Health: ${score} out of 100`}
              role="img"
            >
              <circle
                cx="100"
                cy="100"
                r={radius}
                fill="none"
                stroke="currentColor"
                strokeWidth="12"
                className="text-border-subtle"
              />
              <circle
                cx="100"
                cy="100"
                r={radius}
                fill="none"
                stroke="currentColor"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                className={colors.bg.replace("bg-", "text-")}
                style={{ transition: "stroke-dashoffset 0.5s ease-out" }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={`text-5xl font-bold ${colors.text}`}>{score}</span>
              <span className="text-xl text-text-muted">/ 100</span>
            </div>
          </div>
          {/* Label */}
          <div
            className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold ${colors.bgLight} ${colors.text} border ${colors.border} mb-4`}
          >
            {label}
          </div>
          {/* Description */}
          <p className="text-sm text-text-secondary text-center max-w-md">
            {description?.join(" ")}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
