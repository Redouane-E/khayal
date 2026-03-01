import { z } from "zod";

export const AudioTrackSchema = z.object({
  type: z
    .enum(["background-music", "voiceover", "sound-effect"])
    .describe("Type of audio track"),
  src: z.string().describe("Audio source URL or asset identifier"),
  volume: z
    .number()
    .min(0)
    .max(1)
    .default(0.5)
    .describe("Audio volume from 0 to 1"),
  startMs: z
    .number()
    .int()
    .min(0)
    .optional()
    .describe("Start time offset in milliseconds"),
  endMs: z
    .number()
    .int()
    .min(0)
    .optional()
    .describe("End time in milliseconds"),
});

export type AudioTrack = z.infer<typeof AudioTrackSchema>;
