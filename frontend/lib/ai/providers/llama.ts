/**
 * AI Provider - Llama Implementation (Placeholder)
 * TrueTerms AI - Production Feature
 *
 * Meta Llama provider for fast chat and general tasks.
 * Currently a production-ready placeholder.
 */

import {
  AIResponse,
  ChatRequest,
  ChatResponse,
  AnalysisRequest,
  AnalysisResponse,
  DocumentRequest,
  DocumentResponse,
  SummarizeRequest,
  SummarizeResponse,
} from '../types';

import { BasePlaceholderProvider, PlaceholderConfig } from './base-placeholder';

// Llama-specific configuration
interface LlamaConfig extends PlaceholderConfig {
  inferenceEndpoint?: string;
}

/**
 * Llama Provider - Fast Chat and General Tasks
 *
 * Routing: Fast chat, general queries
 * Strengths: Speed, cost-effectiveness, general knowledge
 *
 * Environment Variables:
 * - LLAMA_API_KEY: API key for Llama (via AWS Bedrock, Groq, or Together AI)
 */
export class LlamaProvider extends BasePlaceholderProvider {
  readonly name = 'llama';
  readonly supportedModels = [
    'llama-3.3-70b',
    'llama-3.1-70b',
    'llama-3.1-8b',
    'llama-3.1-405b',
  ];
  readonly supportsStreaming = true;
  readonly supportsEmbedding = false;

  constructor(config?: Partial<LlamaConfig>) {
    super('llama', config, 'LLAMA_API_KEY', 'llama-3.3-70b');
  }

  /**
   * Optimized for fast chat responses.
   * Uses Llama 3.1 8B for speed or 70B for quality.
   */
  async chat(request: ChatRequest): Promise<AIResponse<ChatResponse>> {
    const userMessage = request.messages[request.messages.length - 1]?.content || '';

    const mockResponse: ChatResponse = {
      content: `[Llama Placeholder - Fast Chat Response]\n\nQuery: "${userMessage.substring(0, 100)}..."\n\nThis response would be generated using Llama's fast inference for quick chat interactions.\n\nTo enable: Set LLAMA_API_KEY environment variable.\nRecommended: Use Groq or Together AI for fast Llama inference.`,
      model: this.config.model || 'llama-3.1-8b',
      provider: this.name,
      latencyMs: 0,
      timestamp: new Date(),
    };

    return this.createPlaceholderResponse('chat', mockResponse);
  }

  async summarize(request: SummarizeRequest): Promise<AIResponse<SummarizeResponse>> {
    const mockSummary = `[Llama Fast Summary] Quick summary placeholder. Optimized for speed.`;

    const mockResponse: SummarizeResponse = {
      summary: mockSummary,
      originalLength: request.text.length,
      summaryLength: mockSummary.length,
      model: this.config.model || 'llama-placeholder',
      provider: this.name,
      latencyMs: 0,
      timestamp: new Date(),
    };

    return this.createPlaceholderResponse('summarize', mockResponse);
  }
}

export function createLlamaProvider(config?: Partial<LlamaConfig>): LlamaProvider {
  return new LlamaProvider(config);
}

export default LlamaProvider;
