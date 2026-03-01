import { describe, it, expect } from "vitest";
import { VideoProjectSchema, SceneSchema, VideoFormatSchema, ThemeSchema } from "../index.js";
import explainer from "../../llm/prompts/examples/explainer.json";
import tutorial from "../../llm/prompts/examples/tutorial.json";
import socialClip from "../../llm/prompts/examples/social-clip.json";

describe("VideoProjectSchema", () => {
  describe("example validation", () => {
    it("parses explainer example", () => {
      const result = VideoProjectSchema.parse(explainer);
      expect(result.title).toBe("How React Hooks Work");
      expect(result.scenes).toHaveLength(6);
    });

    it("parses tutorial example", () => {
      const result = VideoProjectSchema.parse(tutorial);
      expect(result.title).toBe("Build a REST API with Node.js");
      expect(result.scenes).toHaveLength(8);
    });

    it("parses social-clip example", () => {
      const result = VideoProjectSchema.parse(socialClip);
      expect(result.title).toBe("5 TypeScript Tips You Need to Know");
      expect(result.format.width).toBe(1080);
      expect(result.format.height).toBe(1920);
    });
  });

  describe("invalid inputs", () => {
    it("rejects missing scenes", () => {
      expect(() =>
        VideoProjectSchema.parse({
          version: "1.0",
          title: "Test",
        })
      ).toThrow();
    });

    it("rejects empty scenes array", () => {
      expect(() =>
        VideoProjectSchema.parse({
          version: "1.0",
          title: "Test",
          scenes: [],
        })
      ).toThrow();
    });

    it("rejects single scene (min 2)", () => {
      expect(() =>
        VideoProjectSchema.parse({
          version: "1.0",
          title: "Test",
          scenes: [
            { id: "s1", type: "title", title: "Hello", durationMs: 3000 },
          ],
        })
      ).toThrow();
    });

    it("rejects scene with duration too short", () => {
      expect(() =>
        SceneSchema.parse({
          id: "s1",
          type: "title",
          title: "Hello",
          durationMs: 100,
        })
      ).toThrow();
    });

    it("rejects scene with duration too long", () => {
      expect(() =>
        SceneSchema.parse({
          id: "s1",
          type: "title",
          title: "Hello",
          durationMs: 50000,
        })
      ).toThrow();
    });

    it("rejects invalid scene type", () => {
      expect(() =>
        SceneSchema.parse({
          id: "s1",
          type: "unknown",
          title: "Hello",
          durationMs: 3000,
        })
      ).toThrow();
    });

    it("rejects invalid hex color in theme", () => {
      expect(() =>
        ThemeSchema.parse({
          preset: "dark",
          primaryColor: "not-a-color",
        })
      ).toThrow();
    });
  });

  describe("discriminated union", () => {
    it("parses title scene", () => {
      const scene = SceneSchema.parse({
        id: "s1",
        type: "title",
        title: "Hello World",
        durationMs: 3000,
      });
      expect(scene.type).toBe("title");
      if (scene.type === "title") {
        expect(scene.title).toBe("Hello World");
      }
    });

    it("parses code scene", () => {
      const scene = SceneSchema.parse({
        id: "s1",
        type: "code",
        code: "console.log('hi')",
        language: "javascript",
        durationMs: 5000,
      });
      expect(scene.type).toBe("code");
    });

    it("parses comparison scene", () => {
      const scene = SceneSchema.parse({
        id: "s1",
        type: "comparison",
        left: { label: "React", items: ["Virtual DOM"] },
        right: { label: "Vue", items: ["Reactive"] },
        durationMs: 6000,
      });
      expect(scene.type).toBe("comparison");
    });

    it("parses list scene", () => {
      const scene = SceneSchema.parse({
        id: "s1",
        type: "list",
        items: [
          { text: "Item 1" },
          { text: "Item 2" },
        ],
        durationMs: 5000,
      });
      expect(scene.type).toBe("list");
    });

    it("parses quote scene", () => {
      const scene = SceneSchema.parse({
        id: "s1",
        type: "quote",
        quote: "To be or not to be",
        attribution: "Shakespeare",
        durationMs: 4000,
      });
      expect(scene.type).toBe("quote");
    });
  });

  describe("defaults", () => {
    it("applies default format", () => {
      const project = VideoProjectSchema.parse({
        version: "1.0",
        title: "Test",
        scenes: [
          { id: "s1", type: "title", title: "A", durationMs: 3000 },
          { id: "s2", type: "title", title: "B", durationMs: 3000 },
        ],
      });
      expect(project.format.width).toBe(1920);
      expect(project.format.height).toBe(1080);
      expect(project.format.fps).toBe(30);
    });

    it("applies default theme", () => {
      const project = VideoProjectSchema.parse({
        version: "1.0",
        title: "Test",
        scenes: [
          { id: "s1", type: "title", title: "A", durationMs: 3000 },
          { id: "s2", type: "title", title: "B", durationMs: 3000 },
        ],
      });
      expect(project.theme.preset).toBe("dark");
      expect(project.theme.primaryColor).toBe("#6366f1");
    });
  });
});
