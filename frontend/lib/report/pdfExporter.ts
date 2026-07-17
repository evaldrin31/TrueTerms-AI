import { generatePdf } from "./reportGenerator";
import type { ReportData } from "./types";

/**
 * Generate the PDF report and trigger a download in the browser.
 * This function is intended to be called from a client component.
 */
export async function exportPdf(reportData: ReportData): Promise<void> {
  const pdfBytes = await generatePdf(reportData);
  const blob = new Blob([pdfBytes as unknown as BlobPart], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  const timestamp = new Date().toISOString().split("T")[0];
  a.download = `TrueTerms_AI_Report_${timestamp}.pdf`;
  a.click();
  URL.revokeObjectURL(url);
}
