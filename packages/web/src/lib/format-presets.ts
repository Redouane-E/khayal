export const FORMAT_PRESETS = {
  landscape: { width: 1920, height: 1080, fps: 30, label: "Landscape (16:9)" },
  portrait: { width: 1080, height: 1920, fps: 30, label: "Portrait (9:16)" },
  square: { width: 1080, height: 1080, fps: 30, label: "Square (1:1)" },
} as const;

export type FormatKey = keyof typeof FORMAT_PRESETS;
