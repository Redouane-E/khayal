import { z } from "zod";
import { BackgroundSchema } from "./style.js";
import { TransitionSchema, ElementAnimationSchema } from "./animation.js";

const SceneBase = {
  id: z.string().min(1).describe("Unique scene identifier"),
  durationMs: z
    .number()
    .int()
    .min(500)
    .max(30000)
    .describe("Scene duration in milliseconds"),
  background: BackgroundSchema.optional().describe(
    "Optional scene-level background override"
  ),
  transition: TransitionSchema.optional().describe(
    "Transition to this scene from the previous one"
  ),
  animation: ElementAnimationSchema.optional().describe(
    "Animation settings for elements within this scene"
  ),
  notes: z
    .string()
    .max(500)
    .optional()
    .describe("Internal notes for this scene (not rendered)"),
};

export const TitleSceneSchema = z
  .object({
    ...SceneBase,
    type: z.literal("title").describe("Title card scene"),
    title: z.string().max(80).describe("Main title text (max 80 chars)"),
    subtitle: z
      .string()
      .max(120)
      .optional()
      .describe("Subtitle text (max 120 chars)"),
  })
  .describe("A title card scene with large heading and optional subtitle");

export const TextSceneSchema = z
  .object({
    ...SceneBase,
    type: z.literal("text").describe("Text content scene"),
    heading: z
      .string()
      .max(80)
      .describe("Section heading text (max 80 chars)"),
    body: z.string().max(500).describe("Body text content (max 500 chars)"),
  })
  .describe("A text scene with heading and body paragraph");

export const CodeSceneSchema = z
  .object({
    ...SceneBase,
    type: z.literal("code").describe("Code snippet scene"),
    code: z.string().max(2000).describe("Code snippet content (max 2000 chars)"),
    language: z
      .string()
      .describe("Programming language for syntax highlighting"),
    highlightLines: z
      .array(z.number().int().positive())
      .optional()
      .describe("Line numbers to highlight"),
    showLineNumbers: z
      .boolean()
      .default(true)
      .describe("Whether to show line numbers"),
  })
  .describe("A code snippet scene with syntax highlighting");

export const ImageSceneSchema = z
  .object({
    ...SceneBase,
    type: z.literal("image").describe("Image scene"),
    imageUrl: z.string().url().describe("Image URL to display"),
    caption: z
      .string()
      .max(200)
      .optional()
      .describe("Image caption text"),
    captionPosition: z
      .enum(["top", "bottom", "overlay"])
      .default("bottom")
      .describe("Where to position the caption"),
    fit: z
      .enum(["cover", "contain", "fill"])
      .default("contain")
      .describe("How the image fits its container"),
  })
  .describe("An image scene with optional caption");

export const ListSceneSchema = z
  .object({
    ...SceneBase,
    type: z.literal("list").describe("List scene"),
    heading: z
      .string()
      .max(80)
      .optional()
      .describe("Optional heading for the list"),
    items: z
      .array(
        z.object({
          icon: z
            .string()
            .max(5)
            .optional()
            .describe("Emoji or short icon for this item"),
          text: z
            .string()
            .max(200)
            .describe("List item text"),
        })
      )
      .min(2)
      .max(8)
      .describe("List items (2-8 items)"),
    ordered: z
      .boolean()
      .default(false)
      .describe("Whether to display as numbered list"),
  })
  .describe("A list scene with bullet or numbered items");

export const QuoteSceneSchema = z
  .object({
    ...SceneBase,
    type: z.literal("quote").describe("Quote scene"),
    quote: z
      .string()
      .max(300)
      .describe("Quote text (max 300 chars)"),
    attribution: z
      .string()
      .max(100)
      .optional()
      .describe("Quote attribution (who said it)"),
  })
  .describe("A quote scene with attribution");

export const ComparisonSceneSchema = z
  .object({
    ...SceneBase,
    type: z.literal("comparison").describe("Side-by-side comparison scene"),
    left: z
      .object({
        label: z.string().max(40).describe("Left side label"),
        items: z
          .array(z.string().max(100))
          .min(1)
          .max(6)
          .describe("Left side comparison points"),
        color: z
          .string()
          .regex(/^#[0-9a-fA-F]{6}$/)
          .optional()
          .describe("Left side accent color"),
      })
      .describe("Left side of comparison"),
    right: z
      .object({
        label: z.string().max(40).describe("Right side label"),
        items: z
          .array(z.string().max(100))
          .min(1)
          .max(6)
          .describe("Right side comparison points"),
        color: z
          .string()
          .regex(/^#[0-9a-fA-F]{6}$/)
          .optional()
          .describe("Right side accent color"),
      })
      .describe("Right side of comparison"),
  })
  .describe("A side-by-side comparison scene");

export const SceneSchema = z
  .discriminatedUnion("type", [
    TitleSceneSchema,
    TextSceneSchema,
    CodeSceneSchema,
    ImageSceneSchema,
    ListSceneSchema,
    QuoteSceneSchema,
    ComparisonSceneSchema,
  ])
  .describe("A single scene in the video project");

export type Scene = z.infer<typeof SceneSchema>;
export type TitleScene = z.infer<typeof TitleSceneSchema>;
export type TextScene = z.infer<typeof TextSceneSchema>;
export type CodeScene = z.infer<typeof CodeSceneSchema>;
export type ImageScene = z.infer<typeof ImageSceneSchema>;
export type ListScene = z.infer<typeof ListSceneSchema>;
export type QuoteScene = z.infer<typeof QuoteSceneSchema>;
export type ComparisonScene = z.infer<typeof ComparisonSceneSchema>;
