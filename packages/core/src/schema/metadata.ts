import { z } from "zod";

export const VideoFormatSchema = z.object({
  width: z
    .number()
    .int()
    .min(360)
    .max(3840)
    .default(1920)
    .describe("Video width in pixels"),
  height: z
    .number()
    .int()
    .min(360)
    .max(3840)
    .default(1080)
    .describe("Video height in pixels"),
  fps: z
    .number()
    .int()
    .min(15)
    .max(120)
    .default(30)
    .describe("Frames per second"),
});

export type VideoFormat = z.infer<typeof VideoFormatSchema>;
