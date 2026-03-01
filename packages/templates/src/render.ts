import { bundle } from "@remotion/bundler";
import type { WebpackOverrideFn } from "@remotion/bundler";
import {
  renderMedia,
  selectComposition,
  ensureBrowser,
} from "@remotion/renderer";
import type { RenderMediaOnProgress } from "@remotion/renderer";
import type { VideoProject } from "@my-video/core";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

// Safety net: stub node: protocol imports in case they leak into the browser bundle
const webpackOverride: WebpackOverrideFn = (config) => ({
  ...config,
  resolve: {
    ...config.resolve,
    alias: {
      ...(config.resolve?.alias as Record<string, string | false>),
      "node:fs": false,
      "node:path": false,
      "node:url": false,
      "node:crypto": false,
      "node:stream": false,
      "node:os": false,
      fs: false,
      path: false,
      url: false,
    },
  },
});

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export interface RenderOptions {
  project: VideoProject;
  outputPath: string;
  onBundleProgress?: (progress: number) => void;
  onRenderProgress?: RenderMediaOnProgress;
}

export interface RenderResult {
  outputPath: string;
  durationInFrames: number;
  codec: string;
}

export async function renderVideoProject(
  options: RenderOptions
): Promise<RenderResult> {
  const { project, outputPath, onBundleProgress, onRenderProgress } = options;

  // Ensure browser is available for rendering
  await ensureBrowser();

  // 1. Bundle the Remotion project
  const entryPoint = resolve(__dirname, "..", "src", "remotion", "entry.tsx");

  const bundleLocation = await bundle({
    entryPoint,
    webpackOverride,
    onProgress: (progress) => {
      onBundleProgress?.(progress / 100);
    },
  });

  // 2. Select the composition with our project props
  const inputProps = { project };

  const composition = await selectComposition({
    serveUrl: bundleLocation,
    id: "VideoProject",
    inputProps,
  });

  // 3. Render to video file
  await renderMedia({
    composition,
    serveUrl: bundleLocation,
    codec: "h264",
    outputLocation: outputPath,
    inputProps,
    imageFormat: "jpeg",
    jpegQuality: 90,
    onProgress: onRenderProgress,
  });

  return {
    outputPath,
    durationInFrames: composition.durationInFrames,
    codec: "h264",
  };
}
