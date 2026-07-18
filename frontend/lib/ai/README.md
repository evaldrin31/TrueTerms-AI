# AI Provider Architecture

## TrueTerms AI - Production Feature

A scalable, multi-provider AI architecture for TrueTerms AI. Supports 7 AI providers with intelligent task routing, retry logic, and standardized interfaces.

## Architecture Overview

```
frontend/lib/ai/
├── types.ts              # Common interfaces and types
├── utils.ts              # Retry logic, timeouts, logging, error handling
├── router.ts             # Intelligent task routing
├── index.ts              # Barrel exports
├── providers/
│   ├── openai.ts         # Full implementation - Loan reasoning
│   ├── qwen.ts           # Placeholder - Financial calculations
│   ├── mistral.ts        # Placeholder - Multilingual support
│   ├── llama.ts          # Placeholder - Fast chat
│   ├── nemotron.ts       # Placeholder - Document understanding
│   ├── nova.ts           # Placeholder - General fallback
│   ├── cohere.ts         # Placeholder - Semantic search
│   ├── base-placeholder.ts # Base class for placeholder providers
│   └── index.ts          # Provider exports
└── prompts/
    ├── loan-analysis.ts   # Loan analysis prompts
    ├── document-analysis.ts # Document analysis prompts
    ├── chat.ts           # Chat prompts
    ├── recommendations.ts # Recommendation prompts
    └── index.ts          # Prompt exports
```

## Providers

### Implemented

| Provider | Status | Primary Use | Env Var |
|----------|--------|-------------|---------|
| **OpenAI** | ✅ Full | Loan reasoning, general tasks | `OPENAI_API_KEY` |

### Placeholders (Production-Ready Structure)

| Provider | Primary Use | Env Var |
|----------|-------------|---------|
| **Qwen** | Financial calculations | `QWEN_API_KEY` |
| **Mistral** | Multilingual support | `MISTRAL_API_KEY` |
| **Llama** | Fast chat | `LLAMA_API_KEY` |
| **Nemotron** | Document understanding | `NEMOTRON_API_KEY` |
| **Nova** | General fallback | `AWS_ACCESS_KEY_ID` |
| **Cohere** | Semantic search, embeddings | `COHERE_API_KEY` |

## Routing Rules

| Task | Preferred Provider | Fallback Chain |
|------|-------------------|----------------|
| Loan analysis | OpenAI | Nova → Mistral |
| Document analysis | Nemotron | OpenAI → Nova |
| Financial calculation | Qwen | OpenAI → Nova |
| Semantic search/embed | Cohere | OpenAI |
| Fast chat | Llama | OpenAI → Nova |
| Summarize | OpenAI | Llama → Nova |
| Reasoning | OpenAI | Mistral → Nova |
| General fallback | Nova | OpenAI → Llama |

## Common Interface

All providers implement:

```typescript
interface AIProvider {
  readonly name: string;
  readonly supportedModels: string[];
  readonly supportsStreaming: boolean;
  readonly supportsEmbedding: boolean;

  chat(request: ChatRequest): Promise<AIResponse<ChatResponse>>;
  analyzeLoan(request: AnalysisRequest): Promise<AIResponse<AnalysisResponse>>;
  analyzeDocument(request: DocumentRequest): Promise<AIResponse<DocumentResponse>>;
  summarize(request: SummarizeRequest): Promise<AIResponse<SummarizeResponse>>;
  embed?(request: EmbedRequest): Promise<AIResponse<EmbedResponse>>;
  healthCheck(): Promise<ProviderHealthStatus>;
  getConfig(): AIProviderConfig;
}
```

## Usage

### Basic Usage with Router

```typescript
import { getAIRouter } from '@/lib/ai';

const router = getAIRouter();

// Chat with automatic routing
const response = await router.chat({
  messages: [
    { role: 'user', content: 'Analyze this loan agreement' }
  ]
});

if (response.success) {
  console.log(response.data.content);
}
```

### Direct Provider Usage

```typescript
import { createOpenAIProvider } from '@/lib/ai';

const openai = createOpenAIProvider({
  model: 'gpt-4-turbo-preview',
  temperature: 0.7
});

const result = await openai.analyzeLoan({
  data: { principal: 100000, rate: 10.5 }
});
```

### Task-Specific Routing

```typescript
// Use financial specialist for calculations
const result = await router.analyzeLoan(loanData, true);

// Direct document analysis
const docResult = await router.analyzeDocument({
  content: documentText,
  documentType: 'loan-agreement'
});
```

## Environment Variables

```bash
# OpenAI (Required for full functionality)
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-4-turbo-preview  # Optional

# Other providers (Optional - will use placeholders if not set)
QWEN_API_KEY=...
MISTRAL_API_KEY=...
LLAMA_API_KEY=...
NEMOTRON_API_KEY=...
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
AWS_REGION=us-east-1
COHERE_API_KEY=...
```

## Features

### Retry Logic
- Exponential backoff (1s, 2s, 4s, ...)
- Configurable max retries (default: 3)
- Only retries on retryable errors (429, 500, 502, 503, 504)

### Timeout Handling
- Configurable per-operation timeouts
- Default timeouts:
  - Chat: 30s
  - Analysis: 60s
  - Document: 45s
  - Summarize: 20s
  - Embed: 30s
  - Health check: 10s

### Structured Logging
- All operations logged with provider, operation, duration
- Error tracking with metadata
- Configurable log levels

### Provider Health Checks
- Automatic health monitoring
- Failed providers skipped in routing
- Health status queryable

### Standardized Responses
All responses follow:
```typescript
interface AIResponse<T> {
  success: boolean;
  data?: T;
  error?: AIError;
  metadata: {
    provider: string;
    model: string;
    latencyMs: number;
    timestamp: Date;
    requestId: string;
    retryCount: number;
  };
}
```

## Prompt Library

Prompts are separated from provider code for maintainability:

- `loan-analysis.ts` - Loan analysis, risk assessment, recommendations
- `document-analysis.ts` - Document parsing, field extraction, red flags
- `chat.ts` - System prompts for different assistant roles
- `recommendations.ts` - Product recommendations, comparisons

## Security

- API keys only from environment variables
- Never hardcoded
- Safe config extraction (API key stripped from getConfig())

## Future Enhancements

- [ ] Provider caching
- [ ] Streaming support
- [ ] Multi-provider parallel execution
- [ ] Cost tracking per provider
- [ ] Rate limiting per provider
- [ ] Metrics dashboard
- [ ] Automatic failover with circuit breaker
- [ ] Provider-specific optimizations

## Build

```bash
cd frontend
npm run build
```

The architecture is fully TypeScript-compatible and builds successfully.
