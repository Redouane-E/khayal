import { z } from "zod";

export const HexColorSchema = z
  .string()
  .regex(/^#[0-9a-fA-F]{6}$/, "Must be a valid hex color (e.g. #FF5733)")
  .describe("Hex color code");

export const ThemeSchema = z.object({
  preset: z
    .enum(["dark", "light"])
    .default("dark")
    .describe("Base theme preset"),
  primaryColor: z
    .string()
    .regex(/^#[0-9a-fA-F]{6}$/)
    .default("#6366f1")
    .describe("Primary accent color in hex"),
  secondaryColor: z
    .string()
    .regex(/^#[0-9a-fA-F]{6}$/)
    .optional()
    .describe("Secondary accent color in hex"),
  fontFamily: z
    .string()
    .default("Inter")
    .describe("Primary font family name"),
});

export const SolidBackgroundSchema = z.object({
  type: z.literal("solid").describe("Solid color background"),
  color: HexColorSchema.describe("Background color"),
});

export const GradientBackgroundSchema = z.object({
  type: z.literal("gradient").describe("Gradient background"),
  colors: z
    .array(HexColorSchema)
    .min(2)
    .max(4)
    .describe("Gradient color stops"),
  angle: z
    .number()
    .min(0)
    .max(360)
    .default(135)
    .describe("Gradient angle in degrees"),
});

export const ImageBackgroundSchema = z.object({
  type: z.literal("image").describe("Image background"),
  imageUrl: z.string().url().describe("Background image URL"),
  opacity: z
    .number()
    .min(0)
    .max(1)
    .default(0.3)
    .describe("Background image opacity"),
});

export const BackgroundSchema = z
  .discriminatedUnion("type", [
    SolidBackgroundSchema,
    GradientBackgroundSchema,
    ImageBackgroundSchema,
  ])
  .describe("Scene background style");

export type Theme = z.infer<typeof ThemeSchema>;
export type Background = z.infer<typeof BackgroundSchema>;
