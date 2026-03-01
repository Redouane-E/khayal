import { anthropic } from "@ai-sdk/anthropic";
import { openai } from "@ai-sdk/openai";
import type { LanguageModel } from "ai";

export type ModelId =
  | "claude-sonnet"
  | "claude-haiku"
  | "claude-opus"
  | "gpt-4o"
  | "gpt-4o-mini";

const MODEL_MAP: Record<ModelId, () => LanguageModel> = {
  "claude-sonnet": () => anthropic("claude-sonnet-4-20250514"),
  "claude-haiku": () => anthropic("claude-haiku-4-5-20251001"),
  "claude-opus": () => anthropic("claude-opus-4-20250514"),
  "gpt-4o": () => openai("gpt-4o"),
  "gpt-4o-mini": () => openai("gpt-4o-mini"),
};

export function getModel(modelId: ModelId = "claude-sonnet"): LanguageModel {
  const factory = MODEL_MAP[modelId];
  if (!factory) {
    throw new Error(
      `Unknown model: ${modelId}. Available: ${Object.keys(MODEL_MAP).join(", ")}`
    );
  }
  return factory();
}
