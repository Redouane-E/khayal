import type { ModelId } from "@my-video/core";

export function resolveApiKey(modelId: ModelId): string {
  if (modelId.startsWith("gpt")) {
    const key = process.env.OPENAI_API_KEY;
    if (!key) {
      throw new Error(
        "Missing OPENAI_API_KEY environment variable.\n" +
          "Set it in your .env file or export it:\n" +
          "  export OPENAI_API_KEY=sk-..."
      );
    }
    return key;
  }

  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) {
    throw new Error(
      "Missing ANTHROPIC_API_KEY environment variable.\n" +
        "Set it in your .env file or export it:\n" +
        "  export ANTHROPIC_API_KEY=sk-ant-..."
    );
  }
  return key;
}
