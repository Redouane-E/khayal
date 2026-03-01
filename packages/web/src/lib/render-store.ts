import type { VideoProject } from "@my-video/core";

export interface RenderJob {
  id: string;
  status: "bundling" | "rendering" | "complete" | "error";
  progress: number; // 0-1
  phase: string;
  project: VideoProject;
  outputPath?: string;
  error?: string;
  createdAt: number;
}

const jobs = new Map<string, RenderJob>();

const JOB_TTL_MS = 30 * 60 * 1000; // 30 minutes

function cleanupOldJobs() {
  const now = Date.now();
  for (const [id, job] of jobs) {
    if (
      now - job.createdAt > JOB_TTL_MS &&
      (job.status === "complete" || job.status === "error")
    ) {
      jobs.delete(id);
    }
  }
}

export function createJob(project: VideoProject): RenderJob {
  cleanupOldJobs();
  const id = crypto.randomUUID();
  const job: RenderJob = {
    id,
    status: "bundling",
    progress: 0,
    phase: "Bundling Remotion project...",
    project,
    createdAt: Date.now(),
  };
  jobs.set(id, job);
  return job;
}

export function getJob(id: string): RenderJob | undefined {
  return jobs.get(id);
}

export function updateJob(id: string, update: Partial<RenderJob>) {
  const job = jobs.get(id);
  if (job) {
    Object.assign(job, update);
  }
}
