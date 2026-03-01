import type { VideoProject } from "@my-video/core";

// POST /api/generate
export interface GenerateRequest {
  prompt: string;
  modelId?: string;
  format?: { width: number; height: number; fps: number };
  theme?: { preset: "dark" | "light" };
}

export interface GenerateResponse {
  project: VideoProject;
  usage?: {
    inputTokens?: number;
    outputTokens?: number;
  };
}

// POST /api/render
export interface RenderRequest {
  project: VideoProject;
}

export interface RenderResponse {
  jobId: string;
}

// GET /api/render/[jobId]
export interface RenderStatusResponse {
  jobId: string;
  status: "bundling" | "rendering" | "complete" | "error";
  progress: number; // 0-1
  phase: string;
  error?: string;
  outputPath?: string;
}

// Error response
export interface ErrorResponse {
  error: string;
}
