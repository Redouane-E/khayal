"use client";

import { useState, useCallback } from "react";
import type { VideoProject } from "@my-video/core";
import type { GenerateRequest, GenerateResponse, ErrorResponse } from "@/types/api";

export type GeneratePhase = "idle" | "generating" | "complete" | "error";

interface UseGenerateReturn {
  phase: GeneratePhase;
  project: VideoProject | null;
  error: string | null;
  generate: (request: GenerateRequest) => Promise<void>;
  reset: () => void;
}

export function useGenerate(): UseGenerateReturn {
  const [phase, setPhase] = useState<GeneratePhase>("idle");
  const [project, setProject] = useState<VideoProject | null>(null);
  const [error, setError] = useState<string | null>(null);

  const generate = useCallback(async (request: GenerateRequest) => {
    setPhase("generating");
    setError(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      });

      if (!res.ok) {
        const data = (await res.json()) as ErrorResponse;
        throw new Error(data.error || "Generation failed");
      }

      const data = (await res.json()) as GenerateResponse;
      setProject(data.project);
      setPhase("complete");
    } catch (err) {
      setError((err as Error).message);
      setPhase("error");
    }
  }, []);

  const reset = useCallback(() => {
    setPhase("idle");
    setProject(null);
    setError(null);
  }, []);

  return { phase, project, error, generate, reset };
}
