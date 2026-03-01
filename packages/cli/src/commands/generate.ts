import { Command } from "commander";
import ora from "ora";
import chalk from "chalk";
import { mkdir, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { generateVideoProject, type ModelId } from "@my-video/core";
import { resolveApiKey } from "../config.js";

const FORMATS = {
  landscape: { width: 1920, height: 1080, fps: 30 },
  portrait: { width: 1080, height: 1920, fps: 30 },
  square: { width: 1080, height: 1080, fps: 30 },
} as const;

export const generateCommand = new Command("generate")
  .description("Generate a video project from a text prompt")
  .argument("<prompt>", "Description of the video to generate")
  .option("-o, --output <path>", "Output directory", "./output")
  .option("--json-only", "Only generate JSON, skip rendering")
  .option("--portrait", "Use 9:16 portrait format (1080x1920)")
  .option("--square", "Use 1:1 square format (1080x1080)")
  .option("--theme <preset>", "Theme preset", "dark")
  .option(
    "--model <id>",
    "Model to use (claude-sonnet, claude-haiku, claude-opus, gpt-4o, gpt-4o-mini)",
    "claude-sonnet"
  )
  .option("--verbose", "Show step details")
  .action(async (prompt: string, opts) => {
    const modelId = opts.model as ModelId;

    // Validate API key
    try {
      resolveApiKey(modelId);
    } catch (err) {
      console.error(chalk.red((err as Error).message));
      process.exit(1);
    }

    // Resolve format
    const format = opts.portrait
      ? FORMATS.portrait
      : opts.square
        ? FORMATS.square
        : FORMATS.landscape;

    const theme = { preset: opts.theme as "dark" | "light" };

    if (opts.verbose) {
      console.log(chalk.dim(`Model: ${modelId}`));
      console.log(chalk.dim(`Format: ${format.width}x${format.height}`));
      console.log(chalk.dim(`Theme: ${theme.preset}`));
      console.log();
    }

    // Step 1: Generate the video project JSON
    const spinner = ora("Generating video project...").start();

    let project;
    let usage;

    try {
      const result = await generateVideoProject({
        prompt,
        modelId,
        format,
        theme,
      });
      project = result.project;
      usage = result.usage;
      spinner.succeed("Video project generated!");
    } catch (err) {
      spinner.fail("Generation failed");
      console.error(chalk.red((err as Error).message));
      process.exit(1);
    }

    console.log();

    // Print summary
    console.log(chalk.bold(project.title));
    if (project.description) {
      console.log(chalk.dim(project.description));
    }
    console.log();

    const sceneTypes = project.scenes.map((s) => s.type);
    const totalDuration = project.scenes.reduce(
      (sum, s) => sum + s.durationMs,
      0
    );

    console.log(
      `  Scenes: ${chalk.cyan(String(project.scenes.length))} (${sceneTypes.join(" → ")})`
    );
    console.log(
      `  Duration: ${chalk.cyan(`${(totalDuration / 1000).toFixed(1)}s`)}`
    );
    console.log(
      `  Format: ${chalk.cyan(`${project.format.width}x${project.format.height}`)}`
    );

    if (opts.verbose && usage) {
      console.log();
      console.log(
        chalk.dim(
          `  Tokens: ${usage.inputTokens ?? 0} in / ${usage.outputTokens ?? 0} out`
        )
      );
    }

    // Write project.json
    const outputDir = resolve(opts.output);
    await mkdir(outputDir, { recursive: true });
    const jsonPath = join(outputDir, "project.json");
    await writeFile(jsonPath, JSON.stringify(project, null, 2));
    console.log();
    console.log(`  ${chalk.green("JSON")} ${jsonPath}`);

    // Step 2: Render video (unless --json-only)
    if (opts.jsonOnly) {
      return;
    }

    console.log();
    const renderSpinner = ora("Bundling Remotion project...").start();

    try {
      const { renderVideoProject } = await import("@my-video/templates");
      const videoPath = join(outputDir, "video.mp4");

      let bundled = false;

      const result = await renderVideoProject({
        project,
        outputPath: videoPath,
        onBundleProgress: (progress) => {
          if (!bundled) {
            renderSpinner.text = `Bundling Remotion project... ${Math.round(progress * 100)}%`;
          }
        },
        onRenderProgress: (progress) => {
          if (!bundled) {
            bundled = true;
            renderSpinner.succeed("Remotion project bundled!");
            renderSpinner.start("Rendering video...");
          }
          const pct = Math.round(progress.progress * 100);
          renderSpinner.text = `Rendering video... ${pct}% (${progress.renderedFrames} frames)`;
        },
      });

      renderSpinner.succeed("Video rendered!");
      console.log();
      console.log(
        `  ${chalk.green("MP4")} ${videoPath} (${result.durationInFrames} frames)`
      );
    } catch (err) {
      renderSpinner.fail("Rendering failed");
      console.error(chalk.red((err as Error).message));
      if (opts.verbose) {
        console.error(err);
      }
      process.exit(1);
    }
  });
