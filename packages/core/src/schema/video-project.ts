import { z } from "zod";
import { VideoFormatSchema } from "./metadata.js";
import { ThemeSchema } from "./style.js";
import { SceneSchema } from "./scene.js";
import { AudioTrackSchema } from "./audio.js";

export const VideoProjectSchema = z
  .object({
    version: z
      .literal("1.0")
      .default("1.0")
      .describe("Schema version identifier"),
    title: z
      .string()
      .min(1)
      .max(200)
      .describe("Video project title"),
    description: z
      .string()
      .max(500)
      .optional()
      .describe("Brief description of the video content"),
    format: VideoFormatSchema.default({
      width: 1920,
      height: 1080,
      fps: 30,
    }).describe("Video format settings (resolution and frame rate)"),
    theme: ThemeSchema.default({
      preset: "dark",
      primaryColor: "#6366f1",
      fontFamily: "Inter",
    }).describe("Visual theme settings"),
    scenes: z
      .array(SceneSchema)
      .min(2)
      .max(20)
      .describe("Ordered list of scenes (2-20 scenes)"),
    audio: z
      .array(AudioTrackSchema)
      .optional()
      .describe("Optional audio tracks"),
  })
  .describe("Complete video project definition");

export type VideoProject = z.infer<typeof VideoProjectSchema>;
