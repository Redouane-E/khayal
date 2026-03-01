import { NextResponse } from "next/server";
import { join } from "node:path";
import { mkdir } from "node:fs/promises";
import { createJob, updateJob } from "@/lib/render-store";
import type { RenderRequest, RenderResponse, ErrorResponse } from "@/types/api";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as RenderRequest;

    if (!body.project?.scenes?.length) {
      return NextResponse.json<ErrorResponse>(
        { error: "Valid project is required" },
        { status: 400 }
      );
    }

    const job = createJob(body.project);

    // Fire-and-forget render
    (async () => {
      try {
        const outputDir = join(process.cwd(), ".render-output");
        await mkdir(outputDir, { recursive: true });
        const outputPath = join(outputDir, `${job.id}.mp4`);

        const { renderVideoProject } = await import("@my-video/templates");

        let bundled = false;

        await renderVideoProject({
          project: body.project,
          outputPath,
          onBundleProgress: (progress) => {
            if (!bundled) {
              updateJob(job.id, {
                status: "bundling",
                progress: progress * 0.3, // bundling = 0-30%
                phase: `Bundling... ${Math.round(progress * 100)}%`,
              });
            }
          },
          onRenderProgress: (progress) => {
            if (!bundled) {
              bundled = true;
            }
            updateJob(job.id, {
              status: "rendering",
              progress: 0.3 + progress.progress * 0.7, // rendering = 30-100%
              phase: `Rendering... ${Math.round(progress.progress * 100)}% (${progress.renderedFrames} frames)`,
            });
          },
        });

        updateJob(job.id, {
          status: "complete",
          progress: 1,
          phase: "Complete",
          outputPath,
        });
      } catch (err) {
        console.error("Render error:", err);
        updateJob(job.id, {
          status: "error",
          phase: "Failed",
          error: (err as Error).message,
        });
      }
    })();

    return NextResponse.json<RenderResponse>({ jobId: job.id });
  } catch (err) {
    console.error("Render route error:", err);
    return NextResponse.json<ErrorResponse>(
      { error: (err as Error).message },
      { status: 500 }
    );
  }
}
