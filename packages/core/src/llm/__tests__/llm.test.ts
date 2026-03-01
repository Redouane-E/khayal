import { describe, it, expect, vi } from "vitest";
import { buildSystemPrompt } from "../prompts/system.js";

vi.mock("ai", () => ({
  generateText: vi.fn(),
  Output: {
    object: vi.fn(({ schema }: { schema: unknown }) => ({
      type: "object",
      schema,
    })),
  },
  NoObjectGeneratedError: {
    isInstance: (err: unknown) =>
      err instanceof Error && err.name === "AI_NoObjectGeneratedError",
  },
}));

describe("buildSystemPrompt", () => {
  it("includes role description", () => {
    const prompt = buildSystemPrompt();
    expect(prompt).toContain("professional video producer");
    expect(prompt).toContain("motion graphics designer");
  });

  it("includes design rules", () => {
    const prompt = buildSystemPrompt();
    expect(prompt).toContain("Pacing");
    expect(prompt).toContain("Variety");
    expect(prompt).toContain("Visual Cohesion");
  });

  it("includes forbidden patterns", () => {
    const prompt = buildSystemPrompt();
    expect(prompt).toContain("Forbidden Patterns");
    expect(prompt).toContain("placehold.co");
    expect(prompt).toContain("Do NOT");
  });

  it("includes all three examples", () => {
    const prompt = buildSystemPrompt();
    expect(prompt).toContain("How React Hooks Work");
    expect(prompt).toContain("Build a REST API with Node.js");
    expect(prompt).toContain("5 TypeScript Tips You Need to Know");
  });
});

describe("generateVideoProject", () => {
  it("calls generateText with correct parameters", async () => {
    const { generateText } = await import("ai");
    const mockGenerateText = vi.mocked(generateText);

    mockGenerateText.mockResolvedValueOnce({
      output: {
        version: "1.0",
        title: "Test",
        format: { width: 1920, height: 1080, fps: 30 },
        theme: { preset: "dark", primaryColor: "#6366f1", fontFamily: "Inter" },
        scenes: [
          { id: "s1", type: "title", title: "A", durationMs: 3000 },
          { id: "s2", type: "title", title: "B", durationMs: 3000 },
        ],
      },
      usage: { inputTokens: 100, outputTokens: 200 },
    } as never);

    const { generateVideoProject } = await import("../generate.js");
    const result = await generateVideoProject({
      prompt: "test prompt",
      modelId: "claude-sonnet",
    });

    expect(mockGenerateText).toHaveBeenCalledOnce();
    expect(result.project.title).toBe("Test");
    expect(result.usage.inputTokens).toBe(100);
  });

  it("throws descriptive error when no object generated", async () => {
    const { generateText } = await import("ai");
    const mockGenerateText = vi.mocked(generateText);

    mockGenerateText.mockResolvedValueOnce({
      output: null,
      usage: { inputTokens: 100, outputTokens: 0 },
    } as never);

    const { generateVideoProject } = await import("../generate.js");
    await expect(
      generateVideoProject({ prompt: "test" })
    ).rejects.toThrow("No video project was generated");
  });
});
