/**
 * AI Provider Architecture - Utility Functions
 * TrueTerms AI - Production Feature
 *
 * Common utilities for retry logic, timeouts, logging, and error handling.
 */

import {
  AIError,
  AIResponse,
  LogEntry,
  Logger,
  RetryConfig,
  DEFAULT_RETRY_CONFIG,
  ResponseMetadata,
} from './types';

// ============================================
// Request ID Generation
// ============================================

export function generateRequestId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 11)}`;
}

// ============================================
// Structured Logger
// ============================================

class StructuredLogger implements Logger {
  private log(entry: LogEntry): void {
    const logData = {
      ...entry,
      timestamp: entry.timestamp.toISOString(),
    };

    // In production, this would send to a logging service
    // For now, we use console with structured formatting
    const logMessage = `[${entry.level.toUpperCase()}] [${entry.provider}] ${entry.operation}: ${entry.message}`;

    switch (entry.level) {
      case 'debug':
        // eslint-disable-next-line no-console
        console.debug(logMessage, logData.metadata || '');
        break;
      case 'info':
        // eslint-disable-next-line no-console
        console.info(logMessage, logData.metadata || '');
        break;
      case 'warn':
        // eslint-disable-next-line no-console
        console.warn(logMessage, logData.metadata || '');
        break;
      case 'error':
        // eslint-disable-next-line no-console
        console.error(logMessage, logData.metadata || '', entry.error || '');
        break;
    }
  }

  debug(entry: Omit<LogEntry, 'level' | 'timestamp'>): void {
    this.log({ ...entry, level: 'debug', timestamp: new Date() });
  }

  info(entry: Omit<LogEntry, 'level' | 'timestamp'>): void {
    this.log({ ...entry, level: 'info', timestamp: new Date() });
  }

  warn(entry: Omit<LogEntry, 'level' | 'timestamp'>): void {
    this.log({ ...entry, level: 'warn', timestamp: new Date() });
  }

  error(entry: Omit<LogEntry, 'level' | 'timestamp'>): void {
    this.log({ ...entry, level: 'error', timestamp: new Date() });
  }
}

export const logger = new StructuredLogger();

// ============================================
// Retry Logic with Exponential Backoff
// ============================================

export async function withRetry<T>(
  operation: () => Promise<T>,
  operationName: string,
  provider: string,
  config: Partial<RetryConfig> = {}
): Promise<{ result: T; attempts: number }> {
  const retryConfig = { ...DEFAULT_RETRY_CONFIG, ...config };
  let lastError: Error | undefined;

  for (let attempt = 0; attempt <= retryConfig.maxRetries; attempt++) {
    try {
      const result = await operation();

      if (attempt > 0) {
        logger.info({
          provider,
          operation: operationName,
          message: `Succeeded after ${attempt + 1} attempts`,
          metadata: { attempts: attempt + 1 },
        });
      }

      return { result, attempts: attempt + 1 };
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));

      const isRetryable =
        error instanceof Error &&
        retryConfig.retryableStatusCodes.some((code) =>
          lastError?.message.includes(String(code))
        );

      if (!isRetryable || attempt === retryConfig.maxRetries) {
        throw lastError;
      }

      const delay = Math.min(
        retryConfig.baseDelayMs * Math.pow(retryConfig.backoffMultiplier, attempt),
        retryConfig.maxDelayMs
      );

      logger.warn({
        provider,
        operation: operationName,
        message: `Attempt ${attempt + 1} failed, retrying in ${delay}ms`,
        metadata: { attempt: attempt + 1, delayMs: delay, error: lastError.message },
      });

      await sleep(delay);
    }
  }

  throw lastError;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// ============================================
// Timeout Wrapper
// ============================================

export async function withTimeout<T>(
  promise: Promise<T>,
  timeoutMs: number,
  operationName: string
): Promise<T> {
  const timeoutPromise = new Promise<never>((_, reject) => {
    setTimeout(() => {
      reject(new Error(`Operation '${operationName}' timed out after ${timeoutMs}ms`));
    }, timeoutMs);
  });

  return Promise.race([promise, timeoutPromise]);
}

// ============================================
// Error Factory
// ============================================

export function createAIError(
  code: string,
  message: string,
  retryable: boolean,
  providerError?: unknown
): AIError {
  return {
    code,
    message,
    retryable,
    providerError,
  };
}

export function createTimeoutError(provider: string): AIError {
  return createAIError(
    'TIMEOUT_ERROR',
    `Request to ${provider} timed out`,
    true
  );
}

export function createAuthError(provider: string, details?: string): AIError {
  return createAIError(
    'AUTHENTICATION_ERROR',
    `Authentication failed for ${provider}${details ? `: ${details}` : ''}`,
    false
  );
}

export function createRateLimitError(provider: string): AIError {
  return createAIError(
    'RATE_LIMIT_ERROR',
    `Rate limit exceeded for ${provider}`,
    true
  );
}

export function createProviderError(provider: string, error: unknown): AIError {
  const message = error instanceof Error ? error.message : String(error);
  return createAIError(
    'PROVIDER_ERROR',
    `Provider ${provider} returned an error: ${message}`,
    true,
    error
  );
}

// ============================================
// Response Builder
// ============================================

export function createSuccessResponse<T>(
  data: T,
  provider: string,
  model: string,
  latencyMs: number,
  retryCount: number
): AIResponse<T> {
  return {
    success: true,
    data,
    metadata: createMetadata(provider, model, latencyMs, retryCount),
  };
}

export function createErrorResponse<T>(
  error: AIError,
  provider: string,
  model: string,
  latencyMs: number,
  retryCount: number
): AIResponse<T> {
  return {
    success: false,
    error,
    metadata: createMetadata(provider, model, latencyMs, retryCount),
  };
}

function createMetadata(
  provider: string,
  model: string,
  latencyMs: number,
  retryCount: number
): ResponseMetadata {
  return {
    provider,
    model,
    latencyMs,
    timestamp: new Date(),
    requestId: generateRequestId(),
    retryCount,
  };
}

// ============================================
// Latency Measurement
// ============================================

export async function measureLatency<T>(
  operation: () => Promise<T>
): Promise<{ result: T; latencyMs: number }> {
  const start = performance.now();
  const result = await operation();
  const latencyMs = Math.round(performance.now() - start);
  return { result, latencyMs };
}
