/**
 * AI Provider - Base Placeholder Implementation
 * TrueTerms AI - Production Feature
 *
 * Base class for placeholder providers that implement the AIProvider interface
 * with production-ready structure but minimal functionality.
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
  EmbedRequest,
  EmbedResponse,
} from '../types';

import {
  logger,
  createSuccessResponse,
  createErrorResponse,
  createAIError,
} from '../utils';

// Prompts can be imported here when implementing actual provider logic

// Base configuration for placeholder providers
export interface PlaceholderConfig extends AIProviderConfig {
  isPlaceholder: true;
}

/**
 * Base class for placeholder AI providers.
 * Provides production-ready structure with mock responses.
 * Used until the actual provider integration is implemented.
 */
export abstract class BasePlaceholderProvider implements AIProvider {
  abstract readonly name: string;
  abstract readonly supportedModels: string[];
  abstract readonly supportsStreaming: boolean;
  abstract readonly supportsEmbedding: boolean;

  protected config: PlaceholderConfig;

  constructor(
    name: string,
    config?: Partial<PlaceholderConfig>,
    envVarName: string = `${name.toUpperCase().replace(/-/g, '_')}_API_KEY`,
    defaultModel: string = 'placeholder'
  ) {
    const apiKey = config?.apiKey || process.env[envVarName];

    this.config = {
      apiKey: apiKey || '',
      baseUrl: config?.baseUrl || '',
      model: config?.model || defaultModel,
      timeoutMs: config?.timeoutMs || 30000,
      maxRetries: config?.maxRetries || 3,
      temperature: config?.temperature ?? 0.7,
      maxTokens: config?.maxTokens || 4096,
      isPlaceholder: true,
    };
  }

  getConfig(): AIProviderConfig {
    const { apiKey: _, isPlaceholder: __, ...safeConfig } = this.config;
    return safeConfig as AIProviderConfig;
  }

  /**
   * Returns a placeholder response indicating the provider is not yet fully integrated.
   */
  protected createPlaceholderResponse<T>(
    operation: string,
    mockData: T
  ): AIResponse<T> {
    logger.warn({
      provider: this.name,
      operation,
      message: `Using placeholder implementation for ${this.name}`,
      metadata: { provider: this.name, operation },
    });

    return createSuccessResponse(
      mockData,
      this.name,
      this.config.model || 'placeholder',
      0,
      0
    );
  }

  /**
   * Returns an error response indicating the provider needs to be configured.
   */
  protected createNotConfiguredResponse<T>(operation: string): AIResponse<T> {
    const error = createAIError(
      'NOT_CONFIGURED',
      `${this.name} provider is not yet configured. Please set the appropriate API key environment variable.`,
      false
    );

    logger.error({
      provider: this.name,
      operation,
      message: error.message,
      error,
    });

    return createErrorResponse(
      error,
      this.name,
      this.config.model || 'placeholder',
      0,
      0
    );
  }

  // Default chat implementation - can be overridden
  async chat(request: ChatRequest): Promise<AIResponse<ChatResponse>> {
    const mockResponse: ChatResponse = {
      content: `[${this.name} Placeholder] Chat response for: "${request.messages[request.messages.length - 1]?.content.substring(0, 50)}..."\n\nThis is a placeholder response. The ${this.name} provider has not been fully integrated yet.`,
      model: this.config.model || `${this.name}-placeholder`,
      provider: this.name,
      latencyMs: 0,
      timestamp: new Date(),
    };

    return this.createPlaceholderResponse('chat', mockResponse);
  }

  // Default loan analysis implementation
  async analyzeLoan(request: AnalysisRequest): Promise<AIResponse<AnalysisResponse>> {
    const mockResponse: AnalysisResponse = {
      analysis: `[${this.name} Placeholder] Loan analysis placeholder response.`,
      insights: [
        `Using ${this.name} for loan analysis (placeholder)`,
        'Full integration pending',
      ],
      recommendations: [
        'Configure API credentials for full functionality',
        'Review actual loan terms carefully',
      ],
      riskFactors: ['Placeholder provider - verify with actual analysis'],
      confidence: 0,
      model: this.config.model || `${this.name}-placeholder`,
      provider: this.name,
      latencyMs: 0,
      timestamp: new Date(),
    };

    return this.createPlaceholderResponse('analyzeLoan', mockResponse);
  }

  // Default document analysis implementation
  async analyzeDocument(request: DocumentRequest): Promise<AIResponse<DocumentResponse>> {
    const mockResponse: DocumentResponse = {
      extractedData: {
        placeholder: true,
        documentLength: request.content.length,
        message: `${this.name} document analysis not yet implemented`,
      },
      summary: `[${this.name} Placeholder] Document analysis placeholder.`,
      confidence: 0,
      model: this.config.model || `${this.name}-placeholder`,
      provider: this.name,
      latencyMs: 0,
      timestamp: new Date(),
    };

    return this.createPlaceholderResponse('analyzeDocument', mockResponse);
  }

  // Default summarize implementation
  async summarize(request: SummarizeRequest): Promise<AIResponse<SummarizeResponse>> {
    const mockSummary = `[${this.name} Placeholder] Summary of text (${request.text.length} chars). Full ${this.name} integration pending.`;

    const mockResponse: SummarizeResponse = {
      summary: mockSummary,
      originalLength: request.text.length,
      summaryLength: mockSummary.length,
      model: this.config.model || `${this.name}-placeholder`,
      provider: this.name,
      latencyMs: 0,
      timestamp: new Date(),
    };

    return this.createPlaceholderResponse('summarize', mockResponse);
  }

  // Default embed implementation (optional method)
  async embed?(request: EmbedRequest): Promise<AIResponse<EmbedResponse>> {
    const mockResponse: EmbedResponse = {
      embeddings: request.texts.map(() => new Array(1536).fill(0)),
      dimensions: 1536,
      model: this.config.model || `${this.name}-embedding-placeholder`,
      provider: this.name,
      latencyMs: 0,
      timestamp: new Date(),
    };

    return this.createPlaceholderResponse('embed', mockResponse);
  }

  // Default health check - returns healthy but with warning
  async healthCheck(): Promise<ProviderHealthStatus> {
    const isConfigured = !!this.config.apiKey;

    return {
      provider: this.name,
      isHealthy: isConfigured,
      latencyMs: 0,
      lastChecked: new Date(),
      error: isConfigured ? undefined : 'Provider not configured (placeholder mode)',
    };
  }
}

export default BasePlaceholderProvider;
