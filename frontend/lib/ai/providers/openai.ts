/**
 * AI Provider - OpenAI Implementation
 * TrueTerms AI - Production Feature
 *
 * Full implementation of the AIProvider interface for OpenAI.
 * Supports GPT-4, GPT-4 Turbo, and GPT-3.5 Turbo models.
 */

import {
  AIProvider,
  AIProviderConfig,
  AIResponse,
  ChatRequest,
  ChatResponse,
  AnalysisRequest,
  AnalysisResponse,
  DocumentRequest,
  DocumentResponse,
  SummarizeRequest,
  SummarizeResponse,
  ProviderHealthStatus,
  TokenUsage,
} from '../types';

import {
  DEFAULT_TIMEOUT_CONFIG,
  DEFAULT_RETRY_CONFIG,
} from '../types';

import {
  withRetry,
  withTimeout,
  measureLatency,
  logger,
  createSuccessResponse,
  createErrorResponse,
  createTimeoutError,
  createAuthError,
  createProviderError,
  createAIError,
} from '../utils';

import loanAnalysisPrompts from '../prompts/loan-analysis';
import documentAnalysisPrompts from '../prompts/document-analysis';
import chatPrompts from '../prompts/chat';

// Configuration
const PROVIDER_NAME = 'openai';
const DEFAULT_MODEL = 'gpt-4-turbo-preview';

interface OpenAIConfig extends AIProviderConfig {
  organization?: string;
}

// OpenAI API Types
interface OpenAIMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

interface OpenAIChatRequest {
  model: string;
  messages: OpenAIMessage[];
  temperature?: number;
  max_tokens?: number;
  stream?: boolean;
}

interface OpenAIChatResponse {
  id: string;
  object: string;
  created: number;
  model: string;
  choices: {
    index: number;
    message: OpenAIMessage;
    finish_reason: string;
  }[];
  usage?: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

interface OpenAIErrorResponse {
  error: {
    message: string;
    type: string;
    code: string;
  };
}

// OpenAI Provider Implementation
export class OpenAIProvider implements AIProvider {
  readonly name = PROVIDER_NAME;
  readonly supportedModels = [
    'gpt-4-turbo-preview',
    'gpt-4',
    'gpt-4-32k',
    'gpt-3.5-turbo',
    'gpt-3.5-turbo-16k',
  ];
  readonly supportsStreaming = true;
  readonly supportsEmbedding = true;

  private config: OpenAIConfig;

  constructor(config?: Partial<OpenAIConfig>) {
    const apiKey = config?.apiKey || process.env.OPENAI_API_KEY;

    if (!apiKey) {
      throw new Error('OpenAI API key is required. Set OPENAI_API_KEY environment variable.');
    }

    this.config = {
      apiKey,
      baseUrl: config?.baseUrl || 'https://api.openai.com/v1',
      model: config?.model || DEFAULT_MODEL,
      timeoutMs: config?.timeoutMs || DEFAULT_TIMEOUT_CONFIG.chat,
      maxRetries: config?.maxRetries || DEFAULT_RETRY_CONFIG.maxRetries,
      temperature: config?.temperature ?? 0.7,
      maxTokens: config?.maxTokens || 4096,
      organization: config?.organization || process.env.OPENAI_ORGANIZATION,
    };
  }

  getConfig(): AIProviderConfig {
    const { apiKey: _, ...safeConfig } = this.config;
    return safeConfig as AIProviderConfig;
  }

  // Core API Call Method
  private async makeAPICall(
    endpoint: string,
    body: OpenAIChatRequest,
    timeoutMs: number
  ): Promise<OpenAIChatResponse> {
    const url = `${this.config.baseUrl}${endpoint}`;

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${this.config.apiKey}`,
    };

    if (this.config.organization) {
      headers['OpenAI-Organization'] = this.config.organization;
    }

    const fetchPromise = fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
    });

    const response = await withTimeout(fetchPromise, timeoutMs, 'OpenAI API call');

    if (!response.ok) {
      const errorData = (await response.json().catch(() => ({}))) as OpenAIErrorResponse;
      const errorMessage = errorData.error?.message || `HTTP ${response.status}`;

      if (response.status === 401) {
        throw new Error(`Authentication failed: ${errorMessage}`);
      }
      if (response.status === 429) {
        throw new Error(`Rate limit exceeded: ${errorMessage}`);
      }

      throw new Error(`OpenAI API error: ${errorMessage}`);
    }

    return response.json() as Promise<OpenAIChatResponse>;
  }

  private mapTokenUsage(usage?: OpenAIChatResponse['usage']): TokenUsage | undefined {
    if (!usage) return undefined;
    return {
      promptTokens: usage.prompt_tokens,
      completionTokens: usage.completion_tokens,
      totalTokens: usage.total_tokens,
    };
  }

  // Chat Method
  async chat(request: ChatRequest): Promise<AIResponse<ChatResponse>> {
    const operationName = 'chat';
    const startTime = performance.now();

    logger.info({
      provider: this.name,
      operation: operationName,
      message: 'Starting chat request',
      metadata: { messageCount: request.messages.length },
    });

    try {
      const messages: OpenAIMessage[] = [
        { role: 'system', content: chatPrompts.systemPrompt },
        ...request.messages.map((m) => ({ role: m.role, content: m.content })),
      ];

      const body: OpenAIChatRequest = {
        model: this.config.model || DEFAULT_MODEL,
        messages,
        temperature: request.temperature ?? this.config.temperature,
        max_tokens: request.maxTokens ?? this.config.maxTokens,
        stream: request.stream ?? false,
      };

      const { result, attempts } = await withRetry(
        () => this.makeAPICall('/chat/completions', body, this.config.timeoutMs || 30000),
        operationName,
        this.name,
        { maxRetries: this.config.maxRetries }
      );

      const latencyMs = Math.round(performance.now() - startTime);

      const responseData: ChatResponse = {
        content: result.choices[0]?.message.content || '',
        usage: this.mapTokenUsage(result.usage),
        model: result.model,
        provider: this.name,
        latencyMs,
        timestamp: new Date(),
      };

      logger.info({
        provider: this.name,
        operation: operationName,
        message: 'Chat request completed',
        durationMs: latencyMs,
        metadata: { model: result.model, attempts },
      });

      return createSuccessResponse(responseData, this.name, result.model, latencyMs, attempts - 1);
    } catch (error) {
      const latencyMs = Math.round(performance.now() - startTime);

      logger.error({
        provider: this.name,
        operation: operationName,
        message: 'Chat request failed',
        durationMs: latencyMs,
        error: error instanceof Error ? createProviderError(this.name, error) : undefined,
      });

      if (error instanceof Error && error.message.includes('timed out')) {
        return createErrorResponse(createTimeoutError(this.name), this.name, this.config.model || DEFAULT_MODEL, latencyMs, 0);
      }

      if (error instanceof Error && error.message.includes('Authentication')) {
        return createErrorResponse(createAuthError(this.name), this.name, this.config.model || DEFAULT_MODEL, latencyMs, 0);
      }

      return createErrorResponse(createProviderError(this.name, error), this.name, this.config.model || DEFAULT_MODEL, latencyMs, 0);
    }
  }

  // Loan Analysis Method
  async analyzeLoan(request: AnalysisRequest): Promise<AIResponse<AnalysisResponse>> {
    const operationName = 'analyzeLoan';
    const startTime = performance.now();

    logger.info({
      provider: this.name,
      operation: operationName,
      message: 'Starting loan analysis',
      metadata: { dataKeys: Object.keys(request.data) },
    });

    try {
      const messages: OpenAIMessage[] = [
        { role: 'system', content: loanAnalysisPrompts.systemPrompt },
        { role: 'user', content: loanAnalysisPrompts.analyzeLoan(request.data) },
      ];

      const body: OpenAIChatRequest = {
        model: this.config.model || DEFAULT_MODEL,
        messages,
        temperature: 0.3,
        max_tokens: 4096,
      };

      const { result, attempts } = await withRetry(
        () => this.makeAPICall('/chat/completions', body, DEFAULT_TIMEOUT_CONFIG.analysis),
        operationName,
        this.name,
        { maxRetries: this.config.maxRetries }
      );

      const latencyMs = Math.round(performance.now() - startTime);
      const parsedResponse = this.parseAnalysisResponse(result.choices[0]?.message.content || '');

      const responseData: AnalysisResponse = {
        analysis: parsedResponse.analysis,
        insights: parsedResponse.insights,
        recommendations: parsedResponse.recommendations,
        riskFactors: parsedResponse.riskFactors,
        confidence: parsedResponse.confidence,
        usage: this.mapTokenUsage(result.usage),
        model: result.model,
        provider: this.name,
        latencyMs,
        timestamp: new Date(),
      };

      logger.info({
        provider: this.name,
        operation: operationName,
        message: 'Loan analysis completed',
        durationMs: latencyMs,
        metadata: { confidence: parsedResponse.confidence, attempts },
      });

      return createSuccessResponse(responseData, this.name, result.model, latencyMs, attempts - 1);
    } catch (error) {
      const latencyMs = Math.round(performance.now() - startTime);

      logger.error({
        provider: this.name,
        operation: operationName,
        message: 'Loan analysis failed',
        durationMs: latencyMs,
        error: error instanceof Error ? createProviderError(this.name, error) : undefined,
      });

      if (error instanceof Error && error.message.includes('timed out')) {
        return createErrorResponse(createTimeoutError(this.name), this.name, this.config.model || DEFAULT_MODEL, latencyMs, 0);
      }

      return createErrorResponse(createProviderError(this.name, error), this.name, this.config.model || DEFAULT_MODEL, latencyMs, 0);
    }
  }

  private parseAnalysisResponse(content: string): {
    analysis: string;
    insights: string[];
    recommendations: string[];
    riskFactors: string[];
    confidence: number;
  } {
    const confidenceMatch = content.match(/confidence\s*(?:score|level)?:?\s*(\d+)/i);
    const confidence = confidenceMatch ? Math.min(100, Math.max(0, parseInt(confidenceMatch[1], 10))) : 70;

    const insights: string[] = [];
    const recommendations: string[] = [];
    const riskFactors: string[] = [];

    const lines = content.split('\n');
    let currentSection = '';

    for (const line of lines) {
      const lowerLine = line.toLowerCase();
      if (lowerLine.includes('insight') || lowerLine.includes('finding')) {
        currentSection = 'insights';
        continue;
      }
      if (lowerLine.includes('recommendation') || lowerLine.includes('suggestion')) {
        currentSection = 'recommendations';
        continue;
      }
      if (lowerLine.includes('risk') || lowerLine.includes('concern')) {
        currentSection = 'risks';
        continue;
      }

      if (line.trim().startsWith('-') || line.trim().startsWith('•')) {
        const item = line.trim().replace(/^[-•]\s*/, '');
        if (currentSection === 'insights') insights.push(item);
        else if (currentSection === 'recommendations') recommendations.push(item);
        else if (currentSection === 'risks') riskFactors.push(item);
      }
    }

    return {
      analysis: content,
      insights: insights.length > 0 ? insights : ['Analysis completed'],
      recommendations: recommendations.length > 0 ? recommendations : ['Review terms carefully'],
      riskFactors: riskFactors.length > 0 ? riskFactors : ['No major risks identified'],
      confidence,
    };
  }

  // Document Analysis Method
  async analyzeDocument(request: DocumentRequest): Promise<AIResponse<DocumentResponse>> {
    const operationName = 'analyzeDocument';
    const startTime = performance.now();

    logger.info({
      provider: this.name,
      operation: operationName,
      message: 'Starting document analysis',
      metadata: { documentType: request.documentType, contentLength: request.content.length },
    });

    try {
      const messages: OpenAIMessage[] = [
        { role: 'system', content: documentAnalysisPrompts.systemPrompt },
        { role: 'user', content: documentAnalysisPrompts.analyzeDocument(request.content, request.documentType) },
      ];

      const body: OpenAIChatRequest = {
        model: this.config.model || DEFAULT_MODEL,
        messages,
        temperature: 0.3,
        max_tokens: 4096,
      };

      const { result, attempts } = await withRetry(
        () => this.makeAPICall('/chat/completions', body, DEFAULT_TIMEOUT_CONFIG.document),
        operationName,
        this.name,
        { maxRetries: this.config.maxRetries }
      );

      const latencyMs = Math.round(performance.now() - startTime);
      const extractedData = this.extractDocumentData(result.choices[0]?.message.content || '');

      const responseData: DocumentResponse = {
        extractedData,
        summary: this.extractSummary(result.choices[0]?.message.content || ''),
        confidence: this.calculateDocumentConfidence(extractedData),
        usage: this.mapTokenUsage(result.usage),
        model: result.model,
        provider: this.name,
        latencyMs,
        timestamp: new Date(),
      };

      logger.info({
        provider: this.name,
        operation: operationName,
        message: 'Document analysis completed',
        durationMs: latencyMs,
        metadata: { attempts },
      });

      return createSuccessResponse(responseData, this.name, result.model, latencyMs, attempts - 1);
    } catch (error) {
      const latencyMs = Math.round(performance.now() - startTime);

      logger.error({
        provider: this.name,
        operation: operationName,
        message: 'Document analysis failed',
        durationMs: latencyMs,
        error: error instanceof Error ? createProviderError(this.name, error) : undefined,
      });

      if (error instanceof Error && error.message.includes('timed out')) {
        return createErrorResponse(createTimeoutError(this.name), this.name, this.config.model || DEFAULT_MODEL, latencyMs, 0);
      }

      return createErrorResponse(createProviderError(this.name, error), this.name, this.config.model || DEFAULT_MODEL, latencyMs, 0);
    }
  }

  private extractDocumentData(content: string): Record<string, unknown> {
    const data: Record<string, unknown> = {};

    const jsonMatch = content.match(/```json\n([\s\S]*?)\n```/) || content.match(/{[\s\S]*?}/);
    if (jsonMatch) {
      try {
        return JSON.parse(jsonMatch[1] || jsonMatch[0]);
      } catch {
        // Continue with manual extraction
      }
    }

    const patterns: Record<string, RegExp> = {
      lender_name: /lender[:\s]+([^\n]+)/i,
      principal_amount: /principal[:\s]+(?:Rs\.?\s*)?([\d,]+(?:\.\d{2})?)/i,
      interest_rate: /interest\s*rate[:\s]+(\d+\.?\d*)%?/i,
      tenure: /tenure[:\s]+(\d+)\s*(?:months?|years?)/i,
    };

    for (const [key, pattern] of Object.entries(patterns)) {
      const match = content.match(pattern);
      if (match) {
        data[key] = match[1].trim();
      }
    }

    return data;
  }

  private extractSummary(content: string): string {
    const paragraphs = content.split('\n\n');
    return paragraphs[0]?.substring(0, 500) || 'Document analysis completed.';
  }

  private calculateDocumentConfidence(data: Record<string, unknown>): number {
    const keyFields = ['lender_name', 'principal_amount', 'interest_rate', 'tenure'];
    const foundFields = keyFields.filter((field) => data[field] !== undefined && data[field] !== null);
    return Math.round((foundFields.length / keyFields.length) * 100);
  }

  // Summarize Method
  async summarize(request: SummarizeRequest): Promise<AIResponse<SummarizeResponse>> {
    const operationName = 'summarize';
    const startTime = performance.now();

    logger.info({
      provider: this.name,
      operation: operationName,
      message: 'Starting summarization',
      metadata: { originalLength: request.text.length, format: request.format },
    });

    try {
      const format = request.format || 'paragraph';
      const maxLength = request.maxLength || 200;

      const formatInstruction = {
        paragraph: 'Provide a concise paragraph summary.',
        bullet: 'Provide a bulleted list summary.',
        'key-points': 'Provide 3-5 key points.',
      }[format];

      const messages: OpenAIMessage[] = [
        {
          role: 'system',
          content: `You are a summarization expert. ${formatInstruction} Keep the summary under ${maxLength} words.`,
        },
        { role: 'user', content: `Summarize the following text:\n\n${request.text}` },
      ];

      const body: OpenAIChatRequest = {
        model: this.config.model || DEFAULT_MODEL,
        messages,
        temperature: 0.5,
        max_tokens: Math.min(maxLength * 2, 1000),
      };

      const { result, attempts } = await withRetry(
        () => this.makeAPICall('/chat/completions', body, DEFAULT_TIMEOUT_CONFIG.summarize),
        operationName,
        this.name,
        { maxRetries: this.config.maxRetries }
      );

      const latencyMs = Math.round(performance.now() - startTime);
      const summary = result.choices[0]?.message.content || '';

      const responseData: SummarizeResponse = {
        summary,
        originalLength: request.text.length,
        summaryLength: summary.length,
        usage: this.mapTokenUsage(result.usage),
        model: result.model,
        provider: this.name,
        latencyMs,
        timestamp: new Date(),
      };

      logger.info({
        provider: this.name,
        operation: operationName,
        message: 'Summarization completed',
        durationMs: latencyMs,
        metadata: { compressionRatio: summary.length / request.text.length, attempts },
      });

      return createSuccessResponse(responseData, this.name, result.model, latencyMs, attempts - 1);
    } catch (error) {
      const latencyMs = Math.round(performance.now() - startTime);

      logger.error({
        provider: this.name,
        operation: operationName,
        message: 'Summarization failed',
        durationMs: latencyMs,
        error: error instanceof Error ? createProviderError(this.name, error) : undefined,
      });

      if (error instanceof Error && error.message.includes('timed out')) {
        return createErrorResponse(createTimeoutError(this.name), this.name, this.config.model || DEFAULT_MODEL, latencyMs, 0);
      }

      return createErrorResponse(createProviderError(this.name, error), this.name, this.config.model || DEFAULT_MODEL, latencyMs, 0);
    }
  }

  // Embed Method
  async embed(request: { texts: string[] }): Promise<AIResponse<{
    embeddings: number[][];
    dimensions: number;
    usage?: TokenUsage;
    model: string;
    provider: string;
    latencyMs: number;
    timestamp: Date;
  }>> {
    const operationName = 'embed';
    const startTime = performance.now();

    logger.info({
      provider: this.name,
      operation: operationName,
      message: 'Starting embedding generation',
      metadata: { textCount: request.texts.length },
    });

    try {
      const url = `${this.config.baseUrl}/embeddings`;

      const fetchPromise = fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.config.apiKey}`,
        },
        body: JSON.stringify({
          model: 'text-embedding-3-small',
          input: request.texts,
        }),
      });

      const response = await withTimeout(fetchPromise, DEFAULT_TIMEOUT_CONFIG.embed, 'OpenAI embedding');

      if (!response.ok) {
        throw new Error(`OpenAI API error: ${response.status}`);
      }

      const result = await response.json() as {
        data: { embedding: number[]; index: number }[];
        model: string;
        usage: { prompt_tokens: number; total_tokens: number };
      };

      const latencyMs = Math.round(performance.now() - startTime);

      const embeddings = result.data
        .sort((a, b) => a.index - b.index)
        .map((d) => d.embedding);

      const responseData = {
        embeddings,
        dimensions: embeddings[0]?.length || 0,
        usage: {
          promptTokens: result.usage.prompt_tokens,
          completionTokens: 0,
          totalTokens: result.usage.total_tokens,
        },
        model: result.model,
        provider: this.name,
        latencyMs,
        timestamp: new Date(),
      };

      logger.info({
        provider: this.name,
        operation: operationName,
        message: 'Embedding generation completed',
        durationMs: latencyMs,
        metadata: { dimensions: responseData.dimensions },
      });

      return createSuccessResponse(responseData, this.name, result.model, latencyMs, 0);
    } catch (error) {
      const latencyMs = Math.round(performance.now() - startTime);

      logger.error({
        provider: this.name,
        operation: operationName,
        message: 'Embedding generation failed',
        durationMs: latencyMs,
        error: error instanceof Error ? createProviderError(this.name, error) : undefined,
      });

      if (error instanceof Error && error.message.includes('timed out')) {
        return createErrorResponse(createTimeoutError(this.name), this.name, 'text-embedding-3-small', latencyMs, 0);
      }

      return createErrorResponse(createProviderError(this.name, error), this.name, 'text-embedding-3-small', latencyMs, 0);
    }
  }

  // Health Check
  async healthCheck(): Promise<ProviderHealthStatus> {
    const startTime = performance.now();

    try {
      const body: OpenAIChatRequest = {
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: 'Hello' }],
        max_tokens: 5,
      };

      await this.makeAPICall('/chat/completions', body, 10000);

      const latencyMs = Math.round(performance.now() - startTime);

      return {
        provider: this.name,
        isHealthy: true,
        latencyMs,
        lastChecked: new Date(),
      };
    } catch (error) {
      const latencyMs = Math.round(performance.now() - startTime);

      return {
        provider: this.name,
        isHealthy: false,
        latencyMs,
        lastChecked: new Date(),
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }
}

// Factory function
export function createOpenAIProvider(config?: Partial<OpenAIConfig>): OpenAIProvider {
  return new OpenAIProvider(config);
}

export default OpenAIProvider;
