import { z } from "zod";

export const TransitionSchema = z.object({
  type: z
    .enum(["fade", "slide-left", "slide-right", "slide-up", "slide-down", "wipe", "none"])
    .default("fade")
    .describe("Transition type between scenes"),
  durationMs: z
    .number()
    .int()
    .min(100)
    .max(2000)
    .default(500)
    .describe("Transition duration in milliseconds"),
});

export const ElementAnimationSchema = z.object({
  entrance: z
    .enum(["fade-in", "slide-up", "slide-down", "slide-left", "slide-right", "scale-in", "none"])
    .default("fade-in")
    .describe("How elements enter the scene"),
  exit: z
    .enum(["fade-out", "slide-up", "slide-down", "slide-left", "slide-right", "scale-out", "none"])
    .default("fade-out")
    .describe("How elements exit the scene"),
  easing: z
    .enum(["ease", "ease-in", "ease-out", "ease-in-out", "linear"])
    .default("ease-out")
    .describe("Animation easing function"),
  staggerMs: z
    .number()
    .int()
    .min(0)
    .max(1000)
    .default(100)
    .describe("Delay between animating each child element in milliseconds"),
});

export type Transition = z.infer<typeof TransitionSchema>;
export type ElementAnimation = z.infer<typeof ElementAnimationSchema>;
