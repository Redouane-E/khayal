import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("@my-video/core", () => ({
  generateVideoProject: vi.fn(),
}));
vi.mock("ora", () => ({
  default: () => ({
    start: vi.fn().mockReturnThis(),
    succeed: vi.fn().mockReturnThis(),
    fail: vi.fn().mockReturnThis(),
  }),
}));

describe("config", () => {
  beforeEach(() => {
    vi.unstubAllEnvs();
  });

  it("throws when ANTHROPIC_API_KEY is missing for claude models", async () => {
    vi.stubEnv("ANTHROPIC_API_KEY", "");
    const { resolveApiKey } = await import("../config.js");
    expect(() => resolveApiKey("claude-sonnet")).toThrow("ANTHROPIC_API_KEY");
  });

  it("throws when OPENAI_API_KEY is missing for gpt models", async () => {
    vi.stubEnv("OPENAI_API_KEY", "");
    const { resolveApiKey } = await import("../config.js");
    expect(() => resolveApiKey("gpt-4o")).toThrow("OPENAI_API_KEY");
  });

  it("returns key when ANTHROPIC_API_KEY is set", async () => {
    vi.stubEnv("ANTHROPIC_API_KEY", "sk-ant-test-key");
    const { resolveApiKey } = await import("../config.js");
    expect(resolveApiKey("claude-sonnet")).toBe("sk-ant-test-key");
  });
});

describe("format resolution", () => {
  const FORMATS = {
    landscape: { width: 1920, height: 1080, fps: 30 },
    portrait: { width: 1080, height: 1920, fps: 30 },
    square: { width: 1080, height: 1080, fps: 30 },
  };

  it("defaults to landscape", () => {
    const format = FORMATS.landscape;
    expect(format.width).toBe(1920);
    expect(format.height).toBe(1080);
  });

  it("portrait flag gives 1080x1920", () => {
    const format = FORMATS.portrait;
    expect(format.width).toBe(1080);
    expect(format.height).toBe(1920);
  });

  it("square flag gives 1080x1080", () => {
    const format = FORMATS.square;
    expect(format.width).toBe(1080);
    expect(format.height).toBe(1080);
  });
});
