import { generateText, Output, NoObjectGeneratedError } from "ai";
import type { LanguageModelUsage } from "ai";
import { VideoProjectSchema, type VideoProject } from "../schema/index.js";
import { getModel, type ModelId } from "./providers.js";
import { buildSystemPrompt } from "./prompts/system.js";

export interface GenerateOptions {
  prompt: string;
  modelId?: ModelId;
  format?: { width: number; height: number; fps: number };
  theme?: { preset: "dark" | "light" };
}

export interface GenerateResult {
  project: VideoProject;
  usage: LanguageModelUsage;
}

export async function generateVideoProject(
  options: GenerateOptions
): Promise<GenerateResult> {
  const { prompt, modelId = "claude-sonnet", format, theme } = options;

  const userPrompt = buildUserPrompt(prompt, format, theme);

  try {
    const result = await generateText({
      model: getModel(modelId),
      output: Output.object({ schema: VideoProjectSchema }),
      system: buildSystemPrompt(),
      prompt: userPrompt,
    });

    if (!result.output) {
      throw new Error(
        "No video project was generated. The model did not return a valid object."
      );
    }

    return {
      project: result.output,
      usage: result.usage,
    };
  } catch (error) {
    if (NoObjectGeneratedError.isInstance(error)) {
      const cause = (error as any).cause;
      const details = cause ? `\nValidation: ${JSON.stringify(cause, null, 2)}` : "";
      const text = (error as any).text;
      const textPreview = text ? `\nModel output (first 500 chars): ${text.slice(0, 500)}` : "";
      throw new Error(
        `Failed to generate video project: the model could not produce valid JSON matching the schema. ` +
          `Cause: ${error.message}${details}${textPreview}`
      );
    }
    throw error;
  }
}

function buildUserPrompt(
  prompt: string,
  format?: { width: number; height: number; fps: number },
  theme?: { preset: "dark" | "light" }
): string {
  const parts = [`Create a video project about: ${prompt}`];

  if (format) {
    const aspect =
      format.width > format.height
        ? "landscape"
        : format.width < format.height
          ? "portrait"
          : "square";
    parts.push(`Format: ${format.width}x${format.height} (${aspect})`);
  }

  if (theme) {
    parts.push(`Theme: ${theme.preset}`);
  }

  return parts.join("\n");
}
