
import type { AIInput, AIInsights } from "./types";
import { generateExecutiveSummary } from "./summary";
import { generatePositiveHighlights, generateThingsToWatch } from "./insightGenerator";
import { explainHiddenCharges } from "./clauseExplainer";
import { generatePlainLanguageExplanation } from "./responseParser";
import { generateSuggestedQuestions } from "./promptBuilder";
import { generateConfidenceNotes } from "./responseParser";

/**
 * Abstract AI provider – can be implemented by real LLM providers later.
 */
export interface AIProvider {
  /**
   * Produce structured insights from the given input.
   * Implementations must return a fully populated AIInsights object.
   */
  generateInsights(input: AIInput): Promise<AIInsights>;
}

/** Mock implementation – returns deterministic placeholder insights. */
export class MockAIProvider implements AIProvider {
  async generateInsights(input: AIInput): Promise<AIInsights> {
    const executiveSummary = generateExecutiveSummary(input);
    const positiveHighlights = generatePositiveHighlights(input);
    const thingsToWatch = generateThingsToWatch(input);
    const hiddenCharges = explainHiddenCharges(input);
    const plainLanguageExplanation = generatePlainLanguageExplanation();
    const suggestedQuestions = generateSuggestedQuestions(input);
    const confidenceNotes = generateConfidenceNotes();

    return {
      executiveSummary,
      positiveHighlights,
      thingsToWatch,
      hiddenCharges,
      plainLanguageExplanation,
      suggestedQuestions,
      confidenceNotes,
    };
  }
}

/** Export a singleton mock provider for convenience */
export const mockProvider = new MockAIProvider();
