import { NextResponse } from "next/server";
import { getJob } from "@/lib/render-store";
import type { RenderStatusResponse, ErrorResponse } from "@/types/api";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ jobId: string }> }
) {
  const { jobId } = await params;
  const job = getJob(jobId);

  if (!job) {
    return NextResponse.json<ErrorResponse>(
      { error: "Job not found" },
      { status: 404 }
    );
  }

  return NextResponse.json<RenderStatusResponse>({
    jobId: job.id,
    status: job.status,
    progress: job.progress,
    phase: job.phase,
    error: job.error,
    outputPath: job.outputPath,
  });
}
