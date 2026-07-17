"use client";

import { FileText, ArrowLeft, Download, Share2, Plus } from "lucide-react";
import { Container } from "@/app/components/container";
import { Button } from "@/app/components/button";
import Link from "next/link";

interface DashboardHeaderProps {
  documentName: string;
  analysisDate: string;
  loanType: string;
}

export function DashboardHeader({
  documentName,
  analysisDate,
  loanType,
}: DashboardHeaderProps) {
  const formattedDate = new Date(analysisDate).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="bg-card border-b border-border">
      <Container>
        {/* Breadcrumb */}
        <nav className="py-4" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-sm">
            <li>
              <Link
                href="/"
                className="text-text-secondary hover:text-text-primary transition-colors"
              >
                Home
              </Link>
            </li>
            <li className="text-text-muted" aria-hidden="true">
              /
            </li>
            <li>
              <Link
                href="/upload"
                className="text-text-secondary hover:text-text-primary transition-colors"
              >
                Upload
              </Link>
            </li>
            <li className="text-text-muted" aria-hidden="true">
              /
            </li>
            <li>
              <Link
                href="/processing"
                className="text-text-secondary hover:text-text-primary transition-colors"
              >
                Processing
              </Link>
            </li>
            <li className="text-text-muted" aria-hidden="true">
              /
            </li>
            <li className="text-text-primary font-medium" aria-current="page">
              Dashboard
            </li>
          </ol>
        </nav>

        {/* Header Content */}
        <div className="pb-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Link
                  href="/upload"
                  className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to Upload</span>
                </Link>
              </div>
              <h1 className="text-2xl font-semibold text-text-primary mb-1">
                Loan Analysis Report
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-sm text-text-secondary">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-text-muted" />
                  <span className="font-medium text-text-primary">
                    {documentName}
                  </span>
                </div>
                <span className="hidden sm:inline text-text-muted" aria-hidden="true">
                  •
                </span>
                <span>{formattedDate}</span>
                <span className="hidden sm:inline text-text-muted" aria-hidden="true">
                  •
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                  {loanType}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="secondary" size="sm" disabled>
                <Download className="h-4 w-4 mr-1.5" />
                Download Report
              </Button>
              <Button variant="secondary" size="sm" disabled>
                <Share2 className="h-4 w-4 mr-1.5" />
                Share
              </Button>
              <Link href="/upload">
                <Button variant="primary" size="sm">
                  <Plus className="h-4 w-4 mr-1.5" />
                  New Analysis
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </header>
  );
}
