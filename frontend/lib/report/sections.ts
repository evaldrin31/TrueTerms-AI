import { PDFDocument, PDFPage, PDFFont, rgb, type RGB } from "pdf-lib";
import type { ReportData } from "./types";
import {
  HEADING_FONT_SIZE,
  SUBHEADING_FONT_SIZE,
  BODY_FONT_SIZE,
  MARGIN,
  LINE_SPACING,
  PAGE_WIDTH,
  PAGE_HEIGHT,
} from "./styles";



/** Add text to a page with basic styling */
// Sanitizes text to be safe for pdf-lib (WinAnsi) encoding
function sanitizePdfText(text: string): string {
  return text
    .replace(/\u2011/g, "-") // non-breaking hyphen
    .replace(/[\u2012\u2013\u2014\u2015]/g, "-") // en dash, em dash
    .replace(/\u2022/g, "*") // bullet
    .replace(/[“”]/g, '"') // smart double quotes
    .replace(/[‘’]/g, "'") // smart single quotes
    .replace(/\u2026/g, "...") // ellipsis
    .replace(/[^\x00-\x7F]/g, ""); // remove any other non‑ASCII
}

function drawText(page: PDFPage, text: string, options: { x: number; y: number; size?: number; font?: PDFFont; color?: RGB }) {
  const safeText = sanitizePdfText(text);
  page.drawText(safeText, {
    x: options.x,
    y: options.y,
    size: options.size ?? BODY_FONT_SIZE,
    font: options.font,
    color: options.color ?? rgb(0, 0, 0),
  });
}


/** Cover page */
export function addCoverPage(pdfDoc: PDFDocument, data: ReportData, fontBold: PDFFont, fontRegular: PDFFont) {
  const page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  const { width, height } = page.getSize();
  const centerX = width / 2;
  const topY = height - MARGIN * 3;
  // Title
  const title = "TrueTerms AI";
  const subtitle = "Loan Decision Intelligence Report";
  const date = new Date().toLocaleDateString();
  const timestamp = new Date().toLocaleString();

  // Draw title
  const titleSize = 36;
  const titleWidth = fontBold.widthOfTextAtSize(title, titleSize);
  drawText(page, title, { x: centerX - titleWidth / 2, y: topY, size: titleSize, font: fontBold });

  // Draw subtitle
  const subSize = 24;
  const subWidth = fontBold.widthOfTextAtSize(subtitle, subSize);
  drawText(page, subtitle, { x: centerX - subWidth / 2, y: topY - 50, size: subSize, font: fontBold });

  // Date & Timestamp
  drawText(page, `Date: ${date}`, { x: centerX - 100, y: topY - 120, size: 14, font: fontRegular });
  drawText(page, `Generated: ${timestamp}`,
    { x: centerX - 100, y: topY - 140, size: 14, font: fontRegular });
}

/** Executive Summary section */
export function addExecutiveSummary(pdfDoc: PDFDocument, data: ReportData, fontBold: PDFFont, fontRegular: PDFFont) {
  const page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  let y = PAGE_HEIGHT - MARGIN;
  // Heading
  const heading = "Executive Summary";
  const headingWidth = fontBold.widthOfTextAtSize(heading, HEADING_FONT_SIZE);
  drawText(page, heading, { x: MARGIN, y, size: HEADING_FONT_SIZE, font: fontBold });
  y -= LINE_SPACING * 2;

  // Loan Health Score
  const { loanHealth } = data.financeReport;
  drawText(page, `Loan Health Score: ${loanHealth.score} (${loanHealth.grade})`, { x: MARGIN, y, size: SUBHEADING_FONT_SIZE, font: fontBold });
  y -= LINE_SPACING;
  drawText(page, loanHealth.reasons.join(" "), { x: MARGIN, y, size: BODY_FONT_SIZE, font: fontRegular });
  y -= LINE_SPACING * 2;

  // Overall Recommendation
  const { recommendation } = data.financeReport;
  drawText(page, `Recommendation: ${recommendation.recommendation}`, { x: MARGIN, y, size: SUBHEADING_FONT_SIZE, font: fontBold });
  y -= LINE_SPACING;
  drawText(page, recommendation.reason, { x: MARGIN, y, size: BODY_FONT_SIZE, font: fontRegular });
  y -= LINE_SPACING * 2;

  // Risk Level
  drawText(page, `Risk Level: ${data.personalizedAnalysis.debtRiskLevel}`, { x: MARGIN, y, size: SUBHEADING_FONT_SIZE, font: fontBold });
  y -= LINE_SPACING;
  // Financial Health (short description)
  drawText(page, data.personalizedAnalysis.shortSummary, { x: MARGIN, y, size: BODY_FONT_SIZE, font: fontRegular });
}

/** Loan Details section */
export function addLoanDetails(pdfDoc: PDFDocument, data: ReportData, fontBold: PDFFont, fontRegular: PDFFont) {
  const page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  let y = PAGE_HEIGHT - MARGIN;
  const heading = "Loan Details";
  drawText(page, heading, { x: MARGIN, y, size: HEADING_FONT_SIZE, font: fontBold });
  y -= LINE_SPACING * 2;
  const { loanData } = data;
  const { principal, interestRate, tenureMonths, emi, effectiveAPR, processingFee, insurance } = loanData;
  drawText(page, `Principal: ₹${principal.toLocaleString()}`, { x: MARGIN, y, size: BODY_FONT_SIZE, font: fontRegular });
  y -= LINE_SPACING;
  drawText(page, `Interest Rate: ${interestRate}%`, { x: MARGIN, y, size: BODY_FONT_SIZE, font: fontRegular });
  y -= LINE_SPACING;
  drawText(page, `Loan Tenure: ${tenureMonths} months`, { x: MARGIN, y, size: BODY_FONT_SIZE, font: fontRegular });
  y -= LINE_SPACING;
  drawText(page, `EMI: ₹${emi.toLocaleString()}`, { x: MARGIN, y, size: BODY_FONT_SIZE, font: fontRegular });
  y -= LINE_SPACING;
  drawText(page, `APR: ${effectiveAPR}%`, { x: MARGIN, y, size: BODY_FONT_SIZE, font: fontRegular });
  y -= LINE_SPACING;
  drawText(page, `Processing Fee: ₹${(processingFee ?? 0).toLocaleString()}`, { x: MARGIN, y, size: BODY_FONT_SIZE, font: fontRegular });
  y -= LINE_SPACING;
  drawText(page, `Insurance: ₹${(insurance ?? 0).toLocaleString()}`, { x: MARGIN, y, size: BODY_FONT_SIZE, font: fontRegular });
  y -= LINE_SPACING;
  // Foreclosure & Prepayment placeholders – not part of LoanData, but we can use comparison result if needed.
}

/** Financial Analysis section */
export function addFinancialAnalysis(pdfDoc: PDFDocument, data: ReportData, fontBold: PDFFont, fontRegular: PDFFont) {
  const page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  let y = PAGE_HEIGHT - MARGIN;
  const heading = "Financial Analysis";
  drawText(page, heading, { x: MARGIN, y, size: HEADING_FONT_SIZE, font: fontBold });
  y -= LINE_SPACING * 2;

  // Affordability
  drawText(page, `Affordability: ${data.personalizedAnalysis.affordabilityRating}`, { x: MARGIN, y, size: SUBHEADING_FONT_SIZE, font: fontBold });
  y -= LINE_SPACING;
  drawText(page, data.personalizedAnalysis.shortSummary, { x: MARGIN, y, size: BODY_FONT_SIZE, font: fontRegular });
  y -= LINE_SPACING * 2;

  // Cashflow
  const cf = data.personalizedAnalysis.monthlyCashflowImpact;
  drawText(page, `Cashflow Impact – Monthly EMI: ₹${cf.emi.toLocaleString()}`, { x: MARGIN, y, size: SUBHEADING_FONT_SIZE, font: fontBold });
  y -= LINE_SPACING;
  drawText(page, `First month interest: ₹${cf.firstMonthInterest.toLocaleString()}, principal: ₹${cf.firstMonthPrincipal.toLocaleString()}`,
    { x: MARGIN, y, size: BODY_FONT_SIZE, font: fontRegular });
  y -= LINE_SPACING * 2;

  // Recommendations
  drawText(page, `Recommendations: ${data.personalizedAnalysis.recommendedRepaymentStrategy}`,
    { x: MARGIN, y, size: SUBHEADING_FONT_SIZE, font: fontBold });
}

/** AI Insights section */
export function addAIInsights(pdfDoc: PDFDocument, data: ReportData, fontBold: PDFFont, fontRegular: PDFFont) {
  const page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  let y = PAGE_HEIGHT - MARGIN;
  const heading = "AI Insights";
  drawText(page, heading, { x: MARGIN, y, size: HEADING_FONT_SIZE, font: fontBold });
  y -= LINE_SPACING * 2;

  const { aiInsights } = data;
  drawText(page, "Executive Summary", { x: MARGIN, y, size: SUBHEADING_FONT_SIZE, font: fontBold });
  y -= LINE_SPACING;
  drawText(page, aiInsights.executiveSummary, { x: MARGIN, y, size: BODY_FONT_SIZE, font: fontRegular });
  y -= LINE_SPACING * 2;

  drawText(page, "Hidden Charges", { x: MARGIN, y, size: SUBHEADING_FONT_SIZE, font: fontBold });
  y -= LINE_SPACING;
  aiInsights.hiddenCharges.forEach((item) => {
    drawText(page, `- ${item}`, { x: MARGIN + 10, y, size: BODY_FONT_SIZE, font: fontRegular });
    y -= LINE_SPACING;
  });
}

/** Negotiation Suggestions section */
export function addNegotiationSuggestions(pdfDoc: PDFDocument, data: ReportData, fontBold: PDFFont, fontRegular: PDFFont) {
  const page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  let y = PAGE_HEIGHT - MARGIN;
  const heading = "Negotiation Suggestions";
  drawText(page, heading, { x: MARGIN, y, size: HEADING_FONT_SIZE, font: fontBold });
  y -= LINE_SPACING * 2;
  const { negotiationResult } = data;
  drawText(page, `Priority: ${negotiationResult.priority}`, { x: MARGIN, y, size: SUBHEADING_FONT_SIZE, font: fontBold });
  y -= LINE_SPACING;
  drawText(page, "Questions to Ask", { x: MARGIN, y, size: SUBHEADING_FONT_SIZE, font: fontBold });
  y -= LINE_SPACING;
  negotiationResult.suggestedQuestions.forEach((q) => {
    drawText(page, `- ${q}`, { x: MARGIN + 10, y, size: BODY_FONT_SIZE, font: fontRegular });
    y -= LINE_SPACING;
  });
  y -= LINE_SPACING;
  drawText(page, "Checklist", { x: MARGIN, y, size: SUBHEADING_FONT_SIZE, font: fontBold });
  y -= LINE_SPACING;
  negotiationResult.checklist.forEach((c) => {
    drawText(page, `- ${c}`, { x: MARGIN + 10, y, size: BODY_FONT_SIZE, font: fontRegular });
    y -= LINE_SPACING;
  });
}

/** Bank Comparison section */
export function addBankComparison(pdfDoc: PDFDocument, data: ReportData, fontBold: PDFFont, fontRegular: PDFFont) {
  const page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  let y = PAGE_HEIGHT - MARGIN;
  const heading = "Bank Comparison";
  drawText(page, heading, { x: MARGIN, y, size: HEADING_FONT_SIZE, font: fontBold });
  y -= LINE_SPACING * 2;
  const { bankComparisonResult } = data;
  drawText(page, `Top Recommended Bank: ${bankComparisonResult.bank.bankName}`,
    { x: MARGIN, y, size: SUBHEADING_FONT_SIZE, font: fontBold });
  y -= LINE_SPACING;
  drawText(page, `Estimated Savings: ₹${bankComparisonResult.estimatedSavings?.toLocaleString() ?? "N/A"}`,
    { x: MARGIN, y, size: BODY_FONT_SIZE, font: fontRegular });
  y -= LINE_SPACING * 2;
  // Summary
  drawText(page, "Comparison Summary", { x: MARGIN, y, size: SUBHEADING_FONT_SIZE, font: fontBold });
  y -= LINE_SPACING;
  const scores = [
    `Interest Score: ${bankComparisonResult.interestScore}`,
    `Processing Fee Score: ${bankComparisonResult.processingFeeScore}`,
    `Foreclosure Score: ${bankComparisonResult.foreclosureScore}`,
    `Prepayment Score: ${bankComparisonResult.prepaymentScore}`,
    `Documentation Score: ${bankComparisonResult.documentationScore}`,
    `Insurance Score: ${bankComparisonResult.insuranceScore}`,
    `Total Score: ${bankComparisonResult.totalScore}`,
  ];
  scores.forEach((s) => {
    drawText(page, s, { x: MARGIN + 10, y, size: BODY_FONT_SIZE, font: fontRegular });
    y -= LINE_SPACING;
  });
}

/** Personalized Financial Analysis section */
export function addPersonalizedAnalysis(pdfDoc: PDFDocument, data: ReportData, fontBold: PDFFont, fontRegular: PDFFont) {
  const page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  let y = PAGE_HEIGHT - MARGIN;
  const heading = "Personalized Financial Analysis";
  drawText(page, heading, { x: MARGIN, y, size: HEADING_FONT_SIZE, font: fontBold });
  y -= LINE_SPACING * 2;
  const { personalizedAnalysis } = data;
  drawText(page, `Financial Profile: ${personalizedAnalysis.financialHealthScore.grade}`,
    { x: MARGIN, y, size: SUBHEADING_FONT_SIZE, font: fontBold });
  y -= LINE_SPACING;
  drawText(page, personalizedAnalysis.longExplanation, { x: MARGIN, y, size: BODY_FONT_SIZE, font: fontRegular, color: rgb(0, 0, 0) });
}

/** Conclusion section */
export function addConclusion(pdfDoc: PDFDocument, data: ReportData, fontBold: PDFFont, fontRegular: PDFFont) {
  const page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  let y = PAGE_HEIGHT - MARGIN;
  const heading = "Conclusion";
  drawText(page, heading, { x: MARGIN, y, size: HEADING_FONT_SIZE, font: fontBold });
  y -= LINE_SPACING * 2;
  const conclusion = `Final Recommendation: ${data.financeReport.recommendation.recommendation}`;
  drawText(page, conclusion, { x: MARGIN, y, size: BODY_FONT_SIZE, font: fontRegular });
}
