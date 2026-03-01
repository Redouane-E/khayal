export const MODEL_OPTIONS = [
  { id: "claude-sonnet", label: "Claude Sonnet", provider: "anthropic" },
  { id: "claude-haiku", label: "Claude Haiku", provider: "anthropic" },
  { id: "claude-opus", label: "Claude Opus", provider: "anthropic" },
  { id: "gpt-4o", label: "GPT-4o", provider: "openai" },
  { id: "gpt-4o-mini", label: "GPT-4o Mini", provider: "openai" },
] as const;

export type ModelOptionId = (typeof MODEL_OPTIONS)[number]["id"];
