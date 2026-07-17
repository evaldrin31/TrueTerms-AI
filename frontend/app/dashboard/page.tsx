import { MOCK_DASHBOARD_DATA } from "@/data/mockDashboard";
import { loanDataFromMock } from "@/lib/finance/fromMock";
import { processFinance } from "@/lib/finance";
import { compareBanks } from "@/lib/comparison";
import { mockProvider } from "@/lib/ai/provider";

import { Container } from "@/app/components/container";
import { PdfDownloadButton } from "./components/pdf-download-button";
import {
  DashboardHeader,
  LoanHealthCard,
  RecommendationCard,
  ExecutiveSummaryCard,
  LoanOverviewCard,
  TrueCostCard,
  HiddenChargesCard,
  RiskAnalysisCard,
  InsightsSidebar,
  AIInsightsCard,
  NegotiationSuggestionsCard,
  LoanComparisonCard,
  RecommendedBanksCard,
  ComparisonTable,
  FinancialHealthGauge,
  FutureSavingsCard,
  ActionPlanCard,
  FinancialAnalysisCard,
} from "./components";
import { generateNegotiationResult } from "@/lib/negotiation";
import { runAnalysisEngine } from "@/lib/analysis";

export default async function DashboardPage() {
  // Convert mock dashboard data to base LoanData for finance calculations
  const baseLoanData = loanDataFromMock(MOCK_DASHBOARD_DATA);
  // Run the Finance Engine to get computed results
  const financeReport = processFinance(baseLoanData);
  const comparisonResult = compareBanks(baseLoanData, financeReport);

  // Generate negotiation result (no AI insights needed for now)
  const negotiationResult = generateNegotiationResult(baseLoanData, financeReport);

  // Use financeReport data for display (fallback to mock where not computed)
  const loanHealth = financeReport.loanHealth;
  const recommendation = financeReport.recommendation;

  // Generate AI insights using the mock provider
  const aiInsights = await mockProvider.generateInsights({
    loanData: baseLoanData,
    financeReport,
    // No explicit clause extraction in the mock data – placeholder
    importantClauses: undefined,
  });

  // Run the personalized financial analysis engine
  const analysisResult = runAnalysisEngine({
    loanData: baseLoanData,
    financeReport,
    aiInsights,
    negotiationResult,
    bankComparisonResult: comparisonResult.overallBestMatch,
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <DashboardHeader
        documentName={MOCK_DASHBOARD_DATA.documentName}
        analysisDate={MOCK_DASHBOARD_DATA.analysisDate}
        loanType={MOCK_DASHBOARD_DATA.loanType}
      />

      {/* Main Content */}
        <div className="flex justify-end px-4 py-2">
          <PdfDownloadButton
            loanData={baseLoanData}
            financeReport={financeReport}
            aiInsights={aiInsights}
            negotiationResult={negotiationResult}
            bankComparisonResult={comparisonResult.overallBestMatch}
            personalizedAnalysis={analysisResult}
          />
        </div>
      <main className="py-8">
        <Container>
          <div className="space-y-8">
            {/* Row 1: Loan Health Score + Recommendation */}
            <section aria-label="Loan Health and Recommendation">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <LoanHealthCard
                  score={loanHealth.score}
                  scoreLabel={loanHealth.grade}
                  description={loanHealth.reasons.join(" ")}
                />
                <RecommendationCard
                  recommendation={recommendation.recommendation}
                  explanation={recommendation.reason}
                />
              </div>
            </section>

            {/* Row 2: Executive Summary */}
            <section aria-label="Executive Summary">
              <ExecutiveSummaryCard summary={MOCK_DASHBOARD_DATA.executiveSummary} />
            </section>

            {/* Row 3: Loan Overview + True Cost */}
            <section aria-label="Loan Overview and True Cost">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <LoanOverviewCard
                  loanAmount={baseLoanData.principal}
                  interestRate={baseLoanData.interestRate}
                  apr={baseLoanData.effectiveAPR}
                  tenure={baseLoanData.tenureMonths}
                  emi={baseLoanData.emi}
                  processingFee={baseLoanData.processingFee ?? 0}
                  insurance={baseLoanData.insurance ?? 0}
                />
                <TrueCostCard
                  principal={financeReport.trueCost.principal}
                  interest={financeReport.trueCost.interest}
                  fees={financeReport.trueCost.fees}
                  insurance={financeReport.trueCost.insurance}
                  totalRepayment={financeReport.trueCost.totalRepayment}
                />
              </div>
            </section>

            {/* Row 4: Hidden Charges + Risk Analysis */}
            <section aria-label="Hidden Charges and Risk Analysis">
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                <HiddenChargesCard charges={MOCK_DASHBOARD_DATA.hiddenCharges} />
                <RiskAnalysisCard risks={financeReport.riskAssessment} />
              </div>
            </section>

            {/* Row X: Personalized Financial Analysis */}
            <section aria-label="Personalized Financial Analysis">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <FinancialHealthGauge
                  score={analysisResult.financialHealthScore.score}
                  grade={analysisResult.financialHealthScore.grade}
                  description={analysisResult.financialHealthScore.reasons}
                />
                <FutureSavingsCard futureSavings={analysisResult.futureSavingsEstimate} />
              </div>
              <div className="mt-6">
                <ActionPlanCard actions={analysisResult.priorityActions} />
              </div>
              <div className="mt-6">
                <FinancialAnalysisCard analysis={analysisResult} />
              </div>
            </section>
            {/* Row 5: Bank Comparison */}
            <section aria-label="Bank Comparison">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <LoanComparisonCard result={comparisonResult.overallBestMatch} />
                <RecommendedBanksCard top5={comparisonResult.top5} />
              </div>
              <div className="mt-6">
                <ComparisonTable rankedList={comparisonResult.rankedList} />
              </div>
            </section>

            {/* Row 5: Insights Sidebar (Full Width on Mobile, Sidebar on Desktop) */}
            <section aria-label="Insights">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
<AIInsightsCard insights={aiInsights} />
                     <NegotiationSuggestionsCard loanData={baseLoanData} financeReport={financeReport} />
                  </div>
                </div>
                <div className="lg:col-span-1">
                  <InsightsSidebar
                    quickFacts={MOCK_DASHBOARD_DATA.quickFacts}
                    keyObservations={MOCK_DASHBOARD_DATA.keyObservations}
                    documentsProcessed={MOCK_DASHBOARD_DATA.documentsProcessed}
                    confidenceScore={MOCK_DASHBOARD_DATA.confidenceScore}
                  />
                </div>
              </div>
            </section>
          </div>
        </Container>
      </main>
    </div>
  );
}
