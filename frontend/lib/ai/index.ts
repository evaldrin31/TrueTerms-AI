/**
 * AI Provider Architecture - Main Entry Point
 * TrueTerms AI - Production Feature
 *
 * Centralized exports for the AI provider layer.
 */

// Types
export * from './types';

// Utilities
export * from './utils';

// Router
export { AIRouter, getAIRouter, resetAIRouter } from './router';

// Providers
export { OpenAIProvider, createOpenAIProvider } from './providers/openai';
export { QwenProvider, createQwenProvider } from './providers/qwen';
export { MistralProvider, createMistralProvider } from './providers/mistral';
export { LlamaProvider, createLlamaProvider } from './providers/llama';
export { NemotronProvider, createNemotronProvider } from './providers/nemotron';
export { NovaProvider, createNovaProvider } from './providers/nova';
export { CohereProvider, createCohereProvider } from './providers/cohere';
export { BasePlaceholderProvider } from './providers/base-placeholder';

// Prompts
export { loanAnalysisPrompts } from './prompts/loan-analysis';
export { documentAnalysisPrompts } from './prompts/document-analysis';
export { chatPrompts } from './prompts/chat';
export { recommendationsPrompts } from './prompts/recommendations';
