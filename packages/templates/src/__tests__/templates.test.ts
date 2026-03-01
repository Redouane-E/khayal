import { describe, it, expect } from "vitest";
import { resolveTheme } from "../remotion/lib/theme.js";
import { msToFrames, framesToMs, getTotalDurationInFrames } from "../remotion/lib/timing.js";
import {
  getEntranceStyle,
  getExitStyle,
  getTransitionStyle,
} from "../remotion/lib/animations.js";

describe("theme", () => {
  it("resolves dark theme", () => {
    const theme = resolveTheme({
      preset: "dark",
      primaryColor: "#61dafb",
      fontFamily: "Inter",
    });
    expect(theme.bg).toBe("#0a0a0a");
    expect(theme.text).toBe("#fafafa");
    expect(theme.primary).toBe("#61dafb");
    expect(theme.fontFamily).toBe("Inter");
  });

  it("resolves light theme", () => {
    const theme = resolveTheme({
      preset: "light",
      primaryColor: "#6366f1",
      fontFamily: "Inter",
    });
    expect(theme.bg).toBe("#fafafa");
    expect(theme.text).toBe("#0a0a0a");
    expect(theme.surface).toBe("#ffffff");
  });

  it("uses primary as secondary when not specified", () => {
    const theme = resolveTheme({
      preset: "dark",
      primaryColor: "#ff0000",
      fontFamily: "Inter",
    });
    expect(theme.secondary).toBe("#ff0000");
  });

  it("uses explicit secondary when specified", () => {
    const theme = resolveTheme({
      preset: "dark",
      primaryColor: "#ff0000",
      secondaryColor: "#00ff00",
      fontFamily: "Inter",
    });
    expect(theme.secondary).toBe("#00ff00");
  });
});

describe("timing", () => {
  it("converts ms to frames at 30fps", () => {
    expect(msToFrames(1000, 30)).toBe(30);
    expect(msToFrames(5000, 30)).toBe(150);
    expect(msToFrames(500, 30)).toBe(15);
  });

  it("converts frames to ms at 30fps", () => {
    expect(framesToMs(30, 30)).toBe(1000);
    expect(framesToMs(150, 30)).toBe(5000);
  });

  it("calculates total duration in frames", () => {
    const scenes = [
      { durationMs: 3000 },
      { durationMs: 5000 },
      { durationMs: 4000 },
    ];
    expect(getTotalDurationInFrames(scenes, 30)).toBe(360); // 12s * 30fps
  });
});

describe("animations", () => {
  describe("entrance styles", () => {
    it("fade-in starts invisible and ends visible", () => {
      const start = getEntranceStyle("fade-in", 0);
      const end = getEntranceStyle("fade-in", 1);
      expect(start.opacity).toBe(0);
      expect(end.opacity).toBe(1);
    });

    it("slide-up has vertical transform", () => {
      const start = getEntranceStyle("slide-up", 0);
      expect(start.transform).toContain("translateY");
      expect(start.transform).toContain("60");
    });

    it("scale-in starts smaller", () => {
      const start = getEntranceStyle("scale-in", 0);
      expect(start.transform).toContain("scale");
      expect(start.transform).toContain("0.7");
    });

    it("none has full opacity", () => {
      const style = getEntranceStyle("none", 0.5);
      expect(style.opacity).toBe(1);
    });
  });

  describe("exit styles", () => {
    it("fade-out starts visible and ends invisible", () => {
      const start = getExitStyle("fade-out", 0);
      const end = getExitStyle("fade-out", 1);
      expect(start.opacity).toBe(1);
      expect(end.opacity).toBe(0);
    });
  });

  describe("transition styles", () => {
    it("fade transition interpolates opacity", () => {
      const start = getTransitionStyle("fade", 0);
      const end = getTransitionStyle("fade", 1);
      expect(start.opacity).toBe(0);
      expect(end.opacity).toBe(1);
    });

    it("slide-left moves from right", () => {
      const start = getTransitionStyle("slide-left", 0);
      expect(start.transform).toContain("translateX");
      expect(start.transform).toContain("100");
    });

    it("none has no animation", () => {
      const style = getTransitionStyle("none", 0.5);
      expect(style.opacity).toBe(1);
      expect(style.transform).toBe("none");
    });
  });
});

describe("render export", () => {
  it("exports renderVideoProject function", async () => {
    const mod = await import("../index.js");
    expect(mod.renderVideoProject).toBeDefined();
    expect(typeof mod.renderVideoProject).toBe("function");
  });
});
