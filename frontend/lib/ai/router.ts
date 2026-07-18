/**
 * AI Provider - Router
 * TrueTerms AI - Production Feature
 *
 * Intelligent task routing to the most appropriate AI provider.
 * Supports fallback chains and health-based provider selection.
 */

import {
  AIProvider,
  AIResponse,
  ChatRequest,
  ChatResponse,
  AnalysisRequest,
  AnalysisResponse,
  DocumentRequest,
  DocumentResponse,
  SummarizeRequest,
  SummarizeResponse,
  EmbedRequest,
  EmbedResponse,
  TaskType,
  RoutingRule,
  RouterConfig,
  ProviderHealthStatus,
} from './types';

import { logger } from './utils';

// Import all providers
import { OpenAIProvider } from './providers/openai';
import { QwenProvider } from './providers/qwen';
import { MistralProvider } from './providers/mistral';
import { LlamaProvider } from './providers/llama';
import { NemotronProvider } from './providers/nemotron';
import { NovaProvider } from './providers/nova';
import { CohereProvider } from './providers/cohere';

// Default routing configuration
const DEFAULT_ROUTING_RULES: RoutingRule[] = [
  {
    task: 'loan-analysis',
    preferredProvider: 'openai',
    fallbackProviders: ['nova', 'mistral'],
    criteria: {
      minConfidence: 70,
      maxLatencyMs: 60000,
    },
  },
  {
    task: 'document-analysis',
    preferredProvider: 'nemotron',
    fallbackProviders: ['openai', 'nova'],
    criteria: {
      minConfidence: 60,
      maxLatencyMs: 45000,
    },
  },
  {
    task: 'financial-calculation',
    preferredProvider: 'qwen',
    fallbackProviders: ['openai', 'nova'],
    criteria: {
      minConfidence: 80,
      maxLatencyMs: 30000,
    },
  },
  {
    task: 'embed',
    preferredProvider: 'cohere',
    fallbackProviders: ['openai'],
    criteria: {
      maxLatencyMs: 30000,
    },
  },
  {
    task: 'chat',
    preferredProvider: 'llama',
    fallbackProviders: ['openai', 'nova'],
    criteria: {
      maxLatencyMs: 30000,
    },
  },
  {
    task: 'summarize',
    preferredProvider: 'openai',
    fallbackProviders: ['llama', 'nova'],
    criteria: {
      maxLatencyMs: 20000,
    },
  },
  {
    task: 'reasoning',
    preferredProvider: 'openai',
    fallbackProviders: ['mistral', 'nova'],
    criteria: {
      minConfidence: 75,
      maxLatencyMs: 60000,
    },
  },
  {
    task: 'general',
    preferredProvider: 'nova',
    fallbackProviders: ['openai', 'llama'],
    criteria: {
      maxLatencyMs: 30000,
    },
  },
];

const DEFAULT_CONFIG: RouterConfig = {
  rules: DEFAULT_ROUTING_RULES,
  defaultProvider: 'openai',
  enableFallback: true,
  enableCaching: false, // Caching can be implemented later
};

/**
 * AI Router - Routes tasks to the most appropriate provider.
 */
export class AIRouter {
  private providers: Map<string, AIProvider> = new Map();
  private config: RouterConfig;
  private healthStatus: Map<string, ProviderHealthStatus> = new Map();

  constructor(config?: Partial<RouterConfig>) {
    this.config = {
      ...DEFAULT_CONFIG,
      ...config,
      rules: config?.rules || DEFAULT_ROUTING_RULES,
    };

    this.initializeProviders();
  }

  /**
   * Initialize all providers with configuration from environment.
   */
  private initializeProviders(): void {
    // OpenAI - Primary provider for reasoning
    try {
      const openai = new OpenAIProvider({
        apiKey: process.env.OPENAI_API_KEY || '',
        model: process.env.OPENAI_MODEL || 'gpt-4-turbo-preview',
      });
      this.providers.set('openai', openai);
    } catch {
      logger.warn({
        provider: 'openai',
        operation: 'initialize',
        message: 'OpenAI provider not configured',
      });
    }

    // Qwen - Financial calculations
    this.providers.set('qwen', new QwenProvider({
      apiKey: process.env.QWEN_API_KEY || '',
    }));

    // Mistral - Multilingual support
    this.providers.set('mistral', new MistralProvider({
      apiKey: process.env.MISTRAL_API_KEY || '',
    }));

    // Llama - Fast chat
    this.providers.set('llama', new LlamaProvider({
      apiKey: process.env.LLAMA_API_KEY || '',
    }));

    // Nemotron - Document understanding
    this.providers.set('nemotron', new NemotronProvider({
      apiKey: process.env.NEMOTRON_API_KEY || '',
    }));

    // Nova - General fallback
    this.providers.set('nova', new NovaProvider({
      apiKey: process.env.AWS_ACCESS_KEY_ID || '',
    }));

    // Cohere - Semantic search
    this.providers.set('cohere', new CohereProvider({
      apiKey: process.env.COHERE_API_KEY || '',
    }));

    logger.info({
      provider: 'router',
      operation: 'initialize',
      message: `Initialized ${this.providers.size} providers`,
      metadata: { providers: Array.from(this.providers.keys()) },
    });
  }

  /**
   * Get the routing rule for a specific task.
   */
  private getRoutingRule(task: TaskType): RoutingRule {
    const rule = this.config.rules.find((r) => r.task === task);
    if (rule) return rule;

    // Return default rule for unknown tasks
    return {
      task,
      preferredProvider: this.config.defaultProvider,
      fallbackProviders: [],
    };
  }

  /**
   * Get a provider by name.
   */
  private getProvider(name: string): AIProvider | undefined {
    return this.providers.get(name);
  }

  /**
   * Check if a provider is healthy.
   */
  private isProviderHealthy(name: string): boolean {
    const health = this.healthStatus.get(name);
    return health?.isHealthy ?? true; // Assume healthy if not checked
  }

  /**
   * Select the best provider for a task.
   * Considers health status and fallback chain.
   */
  private async selectProvider(task: TaskType): Promise<AIProvider> {
    const rule = this.getRoutingRule(task);
    const providerNames = [rule.preferredProvider, ...rule.fallbackProviders];

    for (const name of providerNames) {
      const provider = this.getProvider(name);
      if (provider && this.isProviderHealthy(name)) {
        logger.debug({
          provider: 'router',
          operation: 'selectProvider',
          message: `Selected ${name} for ${task}`,
          metadata: { task, provider: name },
        });
        return provider;
      }
    }

    // Fallback to default provider
    const defaultProvider = this.getProvider(this.config.defaultProvider);
    if (defaultProvider) {
      logger.warn({
        provider: 'router',
        operation: 'selectProvider',
        message: `Using default provider for ${task}`,
        metadata: { task, defaultProvider: this.config.defaultProvider },
      });
      return defaultProvider;
    }

    throw new Error(`No available providers for task: ${task}`);
  }

  /**
   * Run health checks on all providers.
   */
  async runHealthChecks(): Promise<ProviderHealthStatus[]> {
    const results: ProviderHealthStatus[] = [];

    for (const [name, provider] of this.providers) {
      try {
        const status = await provider.healthCheck();
        this.healthStatus.set(name, status);
        results.push(status);
      } catch (error) {
        const status: ProviderHealthStatus = {
          provider: name,
          isHealthy: false,
          latencyMs: 0,
          lastChecked: new Date(),
          error: error instanceof Error ? error.message : 'Unknown error',
        };
        this.healthStatus.set(name, status);
        results.push(status);
      }
    }

    return results;
  }

  /**
   * Get current health status of all providers.
   */
  getHealthStatus(): ProviderHealthStatus[] {
    return Array.from(this.healthStatus.values());
  }

  /**
   * Route a chat request to the appropriate provider.
   */
  async chat(request: ChatRequest, taskType: TaskType = 'chat'): Promise<AIResponse<ChatResponse>> {
    const provider = await this.selectProvider(taskType);
    return provider.chat(request);
  }

  /**
   * Route a loan analysis request.
   * Uses financial-calculation provider (Qwen) for math-heavy tasks.
   */
  async analyzeLoan(
    request: AnalysisRequest,
    useFinancialProvider: boolean = false
  ): Promise<AIResponse<AnalysisResponse>> {
    const taskType = useFinancialProvider ? 'financial-calculation' : 'loan-analysis';
    const provider = await this.selectProvider(taskType);
    return provider.analyzeLoan(request);
  }

  /**
   * Route a document analysis request.
   * Uses document-specialist provider (Nemotron).
   */
  async analyzeDocument(request: DocumentRequest): Promise<AIResponse<DocumentResponse>> {
    const provider = await this.selectProvider('document-analysis');
    return provider.analyzeDocument(request);
  }

  /**
   * Route a summarize request.
   */
  async summarize(request: SummarizeRequest): Promise<AIResponse<SummarizeResponse>> {
    const provider = await this.selectProvider('summarize');
    return provider.summarize(request);
  }

  /**
   * Route an embed request.
   * Uses embedding-specialist provider (Cohere).
   */
  async embed(request: EmbedRequest): Promise<AIResponse<EmbedResponse>> {
    const provider = await this.selectProvider('embed');

    if (!provider.embed) {
      return {
        success: false,
        error: {
          code: 'EMBED_NOT_SUPPORTED',
          message: `Provider ${provider.name} does not support embeddings`,
          retryable: false,
        },
        metadata: {
          provider: provider.name,
          model: 'unknown',
          latencyMs: 0,
          timestamp: new Date(),
          requestId: 'unknown',
          retryCount: 0,
        },
      };
    }

    return provider.embed(request);
  }

  /**
   * General chat with task detection.
   * Automatically detects the appropriate provider based on content.
   */
  async chatWithDetection(request: ChatRequest): Promise<AIResponse<ChatResponse>> {
    const lastMessage = request.messages[request.messages.length - 1]?.content.toLowerCase() || '';

    // Simple task detection based on keywords
    let taskType: TaskType = 'chat';

    if (lastMessage.includes('loan') || lastMessage.includes('emi') || lastMessage.includes('interest')) {
      taskType = 'loan-analysis';
    } else if (lastMessage.includes('document') || lastMessage.includes('agreement') || lastMessage.includes('terms')) {
      taskType = 'document-analysis';
    } else if (lastMessage.includes('calculate') || lastMessage.includes('compute') || lastMessage.includes('math')) {
      taskType = 'financial-calculation';
    } else if (lastMessage.includes('summarize') || lastMessage.includes('summary')) {
      taskType = 'summarize';
    }

    return this.chat(request, taskType);
  }

  /**
   * Get router configuration.
   */
  getConfig(): RouterConfig {
    return { ...this.config };
  }

  /**
   * Get available providers.
   */
  getAvailableProviders(): string[] {
    return Array.from(this.providers.keys());
  }

  /**
   * Get provider details.
   */
  getProviderDetails(name: string): { name: string; supportedModels: string[]; supportsEmbedding: boolean; supportsStreaming: boolean } | undefined {
    const provider = this.getProvider(name);
    if (!provider) return undefined;

    return {
      name: provider.name,
      supportedModels: provider.supportedModels,
      supportsEmbedding: provider.supportsEmbedding,
      supportsStreaming: provider.supportsStreaming,
    };
  }
}

// Singleton instance
let routerInstance: AIRouter | null = null;

/**
 * Get or create the AI Router singleton.
 */
export function getAIRouter(config?: Partial<RouterConfig>): AIRouter {
  if (!routerInstance) {
    routerInstance = new AIRouter(config);
  }
  return routerInstance;
}

/**
 * Reset the router instance (useful for testing).
 */
export function resetAIRouter(): void {
  routerInstance = null;
}

export default AIRouter;
