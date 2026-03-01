import { Command } from "commander";
import ora from "ora";
import chalk from "chalk";
import { readFile } from "node:fs/promises";
import { join, resolve, dirname } from "node:path";
import { VideoProjectSchema } from "@my-video/core";

export const renderCommand = new Command("render")
  .description("Render a project.json file to MP4 video")
  .argument("<input>", "Path to project.json file")
  .option("-o, --output <path>", "Output video path")
  .option("--verbose", "Show step details")
  .action(async (input: string, opts) => {
    const inputPath = resolve(input);

    // Read and validate project.json
    let project;
    try {
      const raw = await readFile(inputPath, "utf-8");
      const json = JSON.parse(raw);
      project = VideoProjectSchema.parse(json);
    } catch (err) {
      console.error(chalk.red(`Failed to read/validate ${inputPath}`));
      console.error(chalk.red((err as Error).message));
      process.exit(1);
    }

    console.log(chalk.bold(project.title));
    console.log(
      `  ${project.scenes.length} scenes, ${(project.scenes.reduce((s, sc) => s + sc.durationMs, 0) / 1000).toFixed(1)}s`
    );
    console.log();

    const outputPath =
      opts.output ?? join(dirname(inputPath), "video.mp4");

    const renderSpinner = ora("Bundling Remotion project...").start();

    try {
      const { renderVideoProject } = await import("@my-video/templates");

      let bundled = false;

      const result = await renderVideoProject({
        project,
        outputPath: resolve(outputPath),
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
        `  ${chalk.green("MP4")} ${resolve(outputPath)} (${result.durationInFrames} frames)`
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
