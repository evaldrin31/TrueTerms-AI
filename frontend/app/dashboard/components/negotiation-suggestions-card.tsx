import type { LoanData } from "@/types/loan";
import type { FinanceReport } from "@/types/finance";
import type { NegotiationOpportunity } from "@/lib/negotiation/types";
import { Card, CardHeader, CardTitle, CardContent } from "@/app/components/card";
import { MessageSquare } from "lucide-react";
import { generateNegotiationResult } from "@/lib/negotiation";
import { formatCurrency } from "@/data/mockDashboard";

interface NegotiationSuggestionsCardProps {
  loanData: LoanData;
  financeReport: FinanceReport;
}

export function NegotiationSuggestionsCard({ loanData, financeReport }: NegotiationSuggestionsCardProps) {
  const result = generateNegotiationResult(loanData, financeReport);
  const {
    negotiationScore,
    priority,
    opportunities,
    suggestedQuestions,
    expectedBenefits,
    estimatedSavings,
    checklist,
    finalRecommendation,
  } = result;

  return (
    <Card variant="default" className="h-full">
      <CardHeader>
        <div className="flex items-center gap-2">
          <MessageSquare className="h-5 w-5 text-accent" />
          <CardTitle>Negotiation Suggestions</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 text-sm text-text-secondary">
        {/* Negotiation Score */}
        <section>
          <h4 className="font-medium text-text-primary mb-2">Negotiation Score</h4>
          <p>{negotiationScore} / 100</p>
        </section>
        {/* Priority */}
        <section>
          <h4 className="font-medium text-text-primary mb-2">Priority Level</h4>
          <p>{priority}</p>
        </section>
        {/* Opportunities */}
        <section>
          <h4 className="font-medium text-text-primary mb-2">Opportunities</h4>
          <ul className="list-disc list-inside space-y-1">
            {opportunities.map((opp: NegotiationOpportunity) => (
              <li key={opp.id}>
                <strong>{opp.title}</strong>: {opp.description}
              </li>
            ))}
          </ul>
        </section>
        {/* Suggested Questions */}
        <section>
          <h4 className="font-medium text-text-primary mb-2">Suggested Questions</h4>
          <ul className="list-disc list-inside space-y-1">
            {suggestedQuestions.map((q, i) => (
              <li key={i}>{q}</li>
            ))}
          </ul>
        </section>
        {/* Expected Benefits */}
        <section>
          <h4 className="font-medium text-text-primary mb-2">Expected Benefits</h4>
          <ul className="list-disc list-inside space-y-1">
            {expectedBenefits.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        </section>
        {/* Estimated Savings */}
        {estimatedSavings && Object.keys(estimatedSavings).length > 0 && (
          <section>
            <h4 className="font-medium text-text-primary mb-2">Estimated Savings</h4>
            <ul className="list-disc list-inside space-y-1">
              {Object.entries(estimatedSavings).map(([id, amount]) => (
                <li key={id}>{`${id}: ${formatCurrency(amount)}`}</li>
              ))}
            </ul>
          </section>
        )}
        {/* Checklist */}
        <section>
          <h4 className="font-medium text-text-primary mb-2">Checklist</h4>
          <ul className="list-disc list-inside space-y-1">
            {checklist.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </section>
        {/* Final Recommendation */}
        <section>
          <h4 className="font-medium text-text-primary mb-2">Final Recommendation</h4>
          <p>{finalRecommendation}</p>
        </section>
      </CardContent>
    </Card>
  );
}
