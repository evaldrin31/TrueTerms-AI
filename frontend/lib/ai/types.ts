/**
 * AI Provider Architecture - Core Types
 * TrueTerms AI - Production Feature
 *
 * Defines the common interface for all AI providers.
 * Every provider must implement these methods.
 */

import type { LoanData } from '@/types/loan';
import type { FinanceReport } from '@/types/finance';

// ============================================
// Legacy Types (for backward compatibility)
// ============================================

/**
 * Confidence level for extracted fields.
 */
export type ConfidenceLevel = "High" | "Medium" | "Low";

/**
 * Optional important clause extracted from the loan agreement.
 * Used to provide extra context for the AI insights.
 */
export interface ImportantClause {
  /** Short title of the clause */
  title: string;
  /** Human readable description */
  description: string;
  /** Severity of the clause – influences the insight level */
  severity: "high" | "medium" | "low";
}

/**
 * Input structure for AI analysis functions.
 * Contains loan data and finance report for analysis.
 */
export interface AIInput {
  /** Raw loan data – source of truth for financial terms */
  loanData: LoanData;
  /** Result of the finance engine calculations */
  financeReport: FinanceReport;
  /** Optional list of clauses that the engine highlights */
  importantClauses?: ImportantClause[];
}

/**
 * AI-generated insights for a loan document.
 * Returned by the AI provider after analysis.
 */
export interface AIInsights {
  /** High-level executive summary – max 150 words */
  executiveSummary: string;
  /** Positive aspects of the loan – 3-5 bullet points */
  positiveHighlights: string[];
  /** Potential concerns – 3-5 bullet points */
  thingsToWatch: string[];
  /** Explanation of every hidden charge detected */
  hiddenCharges: string[];
  /** Plain-language definitions for key financial terms */
  plainLanguageExplanation: string;
  /** Dynamically generated questions to ask the bank */
  suggestedQuestions: string[];
  /** Confidence notes for each extracted field */
  confidenceNotes: Record<string, ConfidenceLevel>;
}

// ============================================
// Provider Configuration
// ============================================
// Provider Configuration
// ============================================

export interface AIProviderConfig {
  apiKey: string;
  baseUrl?: string;
  model?: string;
  timeoutMs?: number;
  maxRetries?: number;
  temperature?: number;
  maxTokens?: number;
}

export interface ProviderHealthStatus {
  provider: string;
  isHealthy: boolean;
  latencyMs: number;
  lastChecked: Date;
  error?: string;
}

// ============================================
// Request/Response Types
// ============================================

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface ChatRequest {
  messages: ChatMessage[];
  temperature?: number;
  maxTokens?: number;
  stream?: boolean;
}

export interface ChatResponse {
  content: string;
  usage?: TokenUsage;
  model: string;
  provider: string;
  latencyMs: number;
  timestamp: Date;
}

export interface TokenUsage {
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
}

export interface AnalysisRequest {
  data: Record<string, unknown>;
  context?: string;
  language?: string;
}

export interface AnalysisResponse {
  analysis: string;
  insights: string[];
  recommendations: string[];
  riskFactors?: string[];
  confidence: number;
  usage?: TokenUsage;
  model: string;
  provider: string;
  latencyMs: number;
  timestamp: Date;
}

export interface DocumentRequest {
  content: string;
  documentType?: string;
  extractFields?: string[];
}

export interface DocumentResponse {
  extractedData: Record<string, unknown>;
  summary: string;
  confidence: number;
  usage?: TokenUsage;
  model: string;
  provider: string;
  latencyMs: number;
  timestamp: Date;
}

export interface SummarizeRequest {
  text: string;
  maxLength?: number;
  format?: 'paragraph' | 'bullet' | 'key-points';
}

export interface SummarizeResponse {
  summary: string;
  originalLength: number;
  summaryLength: number;
  usage?: TokenUsage;
  model: string;
  provider: string;
  latencyMs: number;
  timestamp: Date;
}

export interface EmbedRequest {
  texts: string[];
}

export interface EmbedResponse {
  embeddings: number[][];
  dimensions: number;
  usage?: TokenUsage;
  model: string;
  provider: string;
  latencyMs: number;
  timestamp: Date;
}

// ============================================
// Standardized Response Wrapper
// ============================================

export interface AIResponse<T> {
  success: boolean;
  data?: T;
  error?: AIError;
  metadata: ResponseMetadata;
}

export interface AIError {
  code: string;
  message: string;
  retryable: boolean;
  providerError?: unknown;
}

export interface ResponseMetadata {
  provider: string;
  model: string;
  latencyMs: number;
  timestamp: Date;
  requestId: string;
  retryCount: number;
}

// ============================================
// Provider Interface
// ============================================

export interface AIProvider {
  readonly name: string;
  readonly supportedModels: string[];
  readonly supportsStreaming: boolean;
  readonly supportsEmbedding: boolean;

  // Core Methods
  chat(request: ChatRequest): Promise<AIResponse<ChatResponse>>;
  analyzeLoan(request: AnalysisRequest): Promise<AIResponse<AnalysisResponse>>;
  analyzeDocument(request: DocumentRequest): Promise<AIResponse<DocumentResponse>>;
  summarize(request: SummarizeRequest): Promise<AIResponse<SummarizeResponse>>;
  embed?(request: EmbedRequest): Promise<AIResponse<EmbedResponse>>;

  // Health & Utilities
  healthCheck(): Promise<ProviderHealthStatus>;
  getConfig(): AIProviderConfig;
}

// ============================================
// Router Types
// ============================================

export type TaskType =
  | 'chat'
  | 'loan-analysis'
  | 'document-analysis'
  | 'summarize'
  | 'embed'
  | 'financial-calculation'
  | 'reasoning'
  | 'general';

export interface RoutingRule {
  task: TaskType;
  preferredProvider: string;
  fallbackProviders: string[];
  criteria?: {
    minConfidence?: number;
    maxLatencyMs?: number;
    requireStreaming?: boolean;
  };
}

export interface RouterConfig {
  rules: RoutingRule[];
  defaultProvider: string;
  enableFallback: boolean;
  enableCaching: boolean;
}

// ============================================
// Logging Types
// ============================================

export interface LogEntry {
  level: 'debug' | 'info' | 'warn' | 'error';
  provider: string;
  operation: string;
  message: string;
  timestamp: Date;
  durationMs?: number;
  metadata?: Record<string, unknown>;
  error?: AIError;
}

export interface Logger {
  debug(entry: Omit<LogEntry, 'level' | 'timestamp'>): void;
  info(entry: Omit<LogEntry, 'level' | 'timestamp'>): void;
  warn(entry: Omit<LogEntry, 'level' | 'timestamp'>): void;
  error(entry: Omit<LogEntry, 'level' | 'timestamp'>): void;
}

// ============================================
// Retry Configuration
// ============================================

export interface RetryConfig {
  maxRetries: number;
  baseDelayMs: number;
  maxDelayMs: number;
  backoffMultiplier: number;
  retryableStatusCodes: number[];
}

export const DEFAULT_RETRY_CONFIG: RetryConfig = {
  maxRetries: 3,
  baseDelayMs: 1000,
  maxDelayMs: 30000,
  backoffMultiplier: 2,
  retryableStatusCodes: [429, 500, 502, 503, 504],
};

// ============================================
// Timeout Configuration
// ============================================

export interface TimeoutConfig {
  chat: number;
  analysis: number;
  document: number;
  summarize: number;
  embed: number;
  healthCheck: number;
}

export const DEFAULT_TIMEOUT_CONFIG: TimeoutConfig = {
  chat: 30000,
  analysis: 60000,
  document: 45000,
  summarize: 20000,
  embed: 30000,
  healthCheck: 10000,
};
