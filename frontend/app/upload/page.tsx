"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Container } from "../components/container";
import { Button } from "../components/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/card";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/lib/i18n";
import {
  Upload,
  FileText,
  X,
  CheckCircle,
  AlertCircle,
  Loader2,
  Shield,
  Lock,
  Eye,
  Home,
  Car,
  CreditCard,
  GraduationCap,
  Building2,
  FileSearch,
  ArrowRight,
  Clock,
  ChevronRight,
} from "lucide-react";

type UploadState = "idle" | "dragging" | "selected" | "error" | "uploading" | "processing" | "success";

interface FileValidationError {
  type: "format" | "size";
  message: string;
}

const ACCEPTED_TYPES = ["application/pdf"];
const MAX_SIZE_MB = 20;
const MAX_SIZE_BYTES = MAX_SIZE_MB * 1024 * 1024;

const ACCEPTED_DOCUMENTS = [
  { icon: Home, label: "Home Loan" },
  { icon: Car, label: "Vehicle Loan" },
  { icon: CreditCard, label: "Credit Card Terms" },
  { icon: GraduationCap, label: "Education Loan" },
  { icon: Building2, label: "Business Loan" },
  { icon: FileText, label: "Personal Loan" },
];

const SECURITY_FEATURES = [
  {
    icon: Shield,
    title: "Secure Processing",
    description: "Bank-grade encryption for document handling",
  },
  {
    icon: Eye,
    title: "Privacy First",
    description: "Your data is never sold or shared",
  },
  {
    icon: Lock,
    title: "No Permanent Storage",
    description: "Documents are deleted after analysis",
  },
];

const RECENT_ANALYSES = [
  { name: "Home Loan Agreement.pdf", date: "2 hours ago", status: "completed" },
  { name: "Vehicle Loan.pdf", date: "Yesterday", status: "completed" },
  { name: "Credit Card Terms.pdf", date: "3 days ago", status: "completed" },
];

function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
}

export default function UploadPage() {
  const [uploadState, setUploadState] = useState<UploadState>("idle");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState<FileValidationError | null>(null);
  const router = useRouter();
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { t } = useTranslation();

  const validateFile = (file: File): FileValidationError | null => {
    if (!ACCEPTED_TYPES.includes(file.type)) {
      return { type: "format", message: t("Only PDF files are supported") };
    }
    if (file.size > MAX_SIZE_BYTES) {
      return { type: "size", message: t(`File size must be less than ${MAX_SIZE_MB} MB`) };
    }
    return null;
  };

  const handleFileSelect = useCallback((file: File) => {
    const validationError = validateFile(file);
    if (validationError) {
      setError(validationError);
      setUploadState("error");
      setSelectedFile(null);
      return;
    }
    setError(null);
    setSelectedFile(file);
    setUploadState("selected");
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setUploadState("idle");

      const files = e.dataTransfer.files;
      if (files.length > 0) {
        handleFileSelect(files[0]);
      }
    },
    [handleFileSelect]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (uploadState !== "uploading" && uploadState !== "processing") {
      setUploadState("dragging");
    }
  }, [uploadState]);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (uploadState === "dragging") {
      setUploadState("idle");
    }
  }, [uploadState]);

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (files && files.length > 0) {
        handleFileSelect(files[0]);
      }
    },
    [handleFileSelect]
  );

  const handleBrowseClick = () => {
    fileInputRef.current?.click();
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setError(null);
    setUploadState("idle");
    setUploadProgress(0);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;
    setUploadState("uploading");
    setUploadProgress(0);

    const progressInterval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return 90;
        }
        return prev + 10;
      });
    }, 200);

    setTimeout(() => {
      clearInterval(progressInterval);
      setUploadProgress(100);
      setUploadState("processing");

      setTimeout(() => {
        setUploadState("success");
      }, 2000);
    }, 2500);
  };

const handleDemoDocument = () => {
      const demoFile = new File([""], "Sample_Loan_Agreement.pdf", { type: "application/pdf" });
      setSelectedFile(demoFile);
      setUploadState("selected");
      setError(null);
    };

    // Navigate to processing page after successful upload
    useEffect(() => {
      if (uploadState === "success") {
        router.push("/processing");
      }
    }, [uploadState, router]);

    return (
    <main className="flex-1 bg-background">
      <Container className="py-8 lg:py-12">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <nav aria-label="Breadcrumb" className="mb-4">
              <ol className="flex items-center gap-2 text-sm text-text-tertiary">
                <li>
                  <Link href="/" className="hover:text-text-primary transition-colors">
{t("Home")}
                  </Link>
                </li>
                <li>
                  <ChevronRight className="h-4 w-4" />
                </li>
                <li className="text-text-primary">{t("Upload")}</li>
              </ol>
            </nav>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-text-primary">
              {t("Upload Loan Document")}
            </h1>
            <p className="mt-2 text-text-secondary max-w-2xl">
              {t("Upload your loan agreement or credit card terms for a secure financial analysis.")}
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <Card className="overflow-visible">
                <CardContent className="p-6">
                  <div
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    className={cn(
                      "relative border-2 border-dashed rounded-xl p-8 transition-all duration-200",
                      uploadState === "dragging" && "border-primary bg-primary/5",
                      uploadState === "error" && "border-status-red bg-status-red/5",
                      uploadState === "selected" && "border-status-green bg-status-green/5",
                      uploadState === "uploading" && "border-accent bg-accent/5",
                      uploadState === "processing" && "border-accent bg-accent/5",
                      uploadState === "success" && "border-status-green bg-status-green/5",
                      uploadState === "idle" && "border-border-subtle hover:border-border hover:bg-background"
                    )}
                    role="region"
                    aria-label="File upload area"
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf"
                      onChange={handleInputChange}
                      className="hidden"
                      aria-label="Choose file"
                    />

                    {uploadState === "idle" || uploadState === "dragging" ? (
                      <div className="text-center space-y-4">
                        <div
                          className={cn(
                            "h-16 w-16 mx-auto rounded-full flex items-center justify-center transition-colors",
                            uploadState === "dragging" ? "bg-primary/10" : "bg-primary/5"
                          )}
                        >
                          <Upload
                            className={cn(
                              "h-8 w-8 transition-colors",
                              uploadState === "dragging" ? "text-primary" : "text-primary/60"
                            )}
                          />
                        </div>
                        <div className="space-y-2">
                          <p className="text-text-primary font-medium">
                            {uploadState === "dragging" ? t("Drop your file here") : t("Drag & Drop your file here")}
                          </p>
                          <p className="text-sm text-text-tertiary">{t("or")}</p>
                          <Button
                            type="button"
                            variant="secondary"
                            onClick={handleBrowseClick}
                            className="mt-2"
                          >
                            {t("Browse Files")}
                          </Button>
                        </div>
                        <div className="flex items-center justify-center gap-4 text-xs text-text-tertiary">
                          <span className="flex items-center gap-1.5">
                            <FileText className="h-3.5 w-3.5" />
                            {t("PDF only")}
                          </span>
                          <span>•</span>
                          <span>{t("Max")} {MAX_SIZE_MB} MB</span>
                        </div>
                      </div>
                    ) : uploadState === "selected" && selectedFile ? (
                      <div className="text-center space-y-4">
                        <div className="h-16 w-16 mx-auto rounded-full bg-status-green/10 flex items-center justify-center">
                          <FileText className="h-8 w-8 text-status-green" />
                        </div>
                        <div className="space-y-1">
                          <p className="text-text-primary font-medium">{selectedFile.name}</p>
                          <p className="text-sm text-text-tertiary">{formatFileSize(selectedFile.size)}</p>
                        </div>
                        <div className="flex items-center justify-center gap-3">
                          <Button variant="secondary" onClick={handleRemoveFile}>
                            <X className="h-4 w-4 mr-2" />
{t("Remove")}
                          </Button>
                          <Button onClick={handleUpload}>
                            {t("Analyze Document")}
                            <ArrowRight className="h-4 w-4 ml-2" />
                          </Button>
                        </div>
                      </div>
                    ) : uploadState === "error" ? (
                      <div className="text-center space-y-4">
                        <div className="h-16 w-16 mx-auto rounded-full bg-status-red/10 flex items-center justify-center">
                          <AlertCircle className="h-8 w-8 text-status-red" />
                        </div>
                        <div className="space-y-1">
                          <p className="text-text-primary font-medium">{t("Upload Failed")}</p>
                          <p className="text-sm text-status-red">{error?.message}</p>
                        </div>
                        <Button variant="secondary" onClick={handleRemoveFile}>
                          Try Again
                        </Button>
                      </div>
                    ) : uploadState === "uploading" ? (
                      <div className="text-center space-y-4">
                        <div className="h-16 w-16 mx-auto rounded-full bg-accent/10 flex items-center justify-center">
                          <Loader2 className="h-8 w-8 text-accent animate-spin" />
                        </div>
                        <div className="space-y-3">
                          <p className="text-text-primary font-medium">{t("Uploading...")}</p>
                          <div className="w-full max-w-xs mx-auto">
                            <div className="h-2 bg-border-subtle rounded-full overflow-hidden">
                              <div
                                className="h-full bg-accent transition-all duration-300"
                                style={{ width: `${uploadProgress}%` }}
                              />
                            </div>
                            <p className="text-xs text-text-tertiary mt-1">{uploadProgress}%</p>
                          </div>
                        </div>
                      </div>
                    ) : uploadState === "processing" ? (
                      <div className="text-center space-y-4">
                        <div className="h-16 w-16 mx-auto rounded-full bg-accent/10 flex items-center justify-center">
                          <FileSearch className="h-8 w-8 text-accent animate-pulse" />
                        </div>
                        <div className="space-y-1">
                          <p className="text-text-primary font-medium">{t("Analyzing Document")}</p>
                          <p className="text-sm text-text-tertiary">{t("Extracting and analyzing terms...")}</p>
                        </div>
                        <div className="flex items-center justify-center gap-2 text-xs text-text-tertiary">
                          <Loader2 className="h-3 w-3 animate-spin" />
                          {t("This may take a moment")}
                        </div>
                      </div>
                    ) : uploadState === "success" ? (
                      <div className="text-center space-y-4">
                        <div className="h-16 w-16 mx-auto rounded-full bg-status-green/10 flex items-center justify-center">
                          <CheckCircle className="h-8 w-8 text-status-green" />
                        </div>
                        <div className="space-y-1">
                          <p className="text-text-primary font-medium">{t("Analysis Complete")}</p>
                          <p className="text-sm text-text-tertiary">
                            {t("Your document has been analyzed successfully")}
                          </p>
                        </div>
<p className="text-sm text-text-tertiary">{t("Redirecting to processing...")}</p>
                      </div>
                    ) : null}
                  </div>

                  <div className="mt-6 pt-6 border-t border-border-subtle">
                    <p className="text-xs font-medium text-text-tertiary uppercase tracking-wider mb-3">
                      Accepted Documents
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {ACCEPTED_DOCUMENTS.map((doc) => (
                        <span
                          key={doc.label}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs bg-background border border-border-subtle text-text-secondary"
                        >
                          <doc.icon className="h-3.5 w-3.5" />
                          {doc.label}
                        </span>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card variant="outlined">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <FileText className="h-5 w-5 text-accent" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-medium text-text-primary">{t("Try Demo Document")}</h3>
                      <p className="text-sm text-text-secondary mt-1">
                        {t("See how TrueTerms analyzes a sample loan agreement without uploading your own document.")}
                      </p>
                    </div>
                    <Button variant="secondary" size="sm" onClick={handleDemoDocument}>
                      {t("Try Demo")}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">{t("Security & Privacy")}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {SECURITY_FEATURES.map((feature) => (
                    <div key={feature.title} className="flex items-start gap-3">
                      <div className="h-8 w-8 rounded-lg bg-primary/5 flex items-center justify-center flex-shrink-0">
                        <feature.icon className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-text-primary">{t(feature.title)}</p>
                        <p className="text-xs text-text-secondary mt-0.5">{t(feature.description)}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">{t("Recent Analyses")}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {RECENT_ANALYSES.map((analysis) => (
                    <div
                      key={analysis.name}
                      className="flex items-center justify-between p-3 rounded-lg bg-background border border-border-subtle"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="h-8 w-8 rounded bg-primary/5 flex items-center justify-center flex-shrink-0">
                          <FileText className="h-4 w-4 text-primary" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-text-primary truncate">{analysis.name}</p>
                          <div className="flex items-center gap-1.5 text-xs text-text-tertiary">
                            <Clock className="h-3 w-3" />
                            {analysis.date}
                          </div>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="flex-shrink-0" disabled>
                        {t("View")}
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </Container>
    </main>
  );
}
