"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import type { VideoProject } from "@my-video/core";
import type { RenderStatusResponse, ErrorResponse } from "@/types/api";

export type RenderPhase = "idle" | "starting" | "bundling" | "rendering" | "complete" | "error";

const MAX_POLL_DURATION_MS = 10 * 60 * 1000; // 10 minutes

interface UseRenderReturn {
  phase: RenderPhase;
  progress: number;
  phaseLabel: string;
  jobId: string | null;
  error: string | null;
  startRender: (project: VideoProject) => Promise<void>;
  reset: () => void;
}

export function useRender(): UseRenderReturn {
  const [phase, setPhase] = useState<RenderPhase>("idle");
  const [progress, setProgress] = useState(0);
  const [phaseLabel, setPhaseLabel] = useState("");
  const [jobId, setJobId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const pollingRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const pollStartRef = useRef<number>(0);

  const stopPolling = useCallback(() => {
    if (pollingRef.current) {
      clearInterval(pollingRef.current);
      pollingRef.current = null;
    }
  }, []);

  const startPolling = useCallback(
    (id: string) => {
      pollStartRef.current = Date.now();

      pollingRef.current = setInterval(async () => {
        // Timeout after 10 minutes
        if (Date.now() - pollStartRef.current > MAX_POLL_DURATION_MS) {
          setError("Render timed out after 10 minutes");
          setPhase("error");
          stopPolling();
          return;
        }

        try {
          const res = await fetch(`/api/render/${id}`);
          if (!res.ok) {
            const data = (await res.json()) as ErrorResponse;
            throw new Error(data.error);
          }
          const data = (await res.json()) as RenderStatusResponse;
          setProgress(data.progress);
          setPhaseLabel(data.phase);

          if (data.status === "complete") {
            setPhase("complete");
            stopPolling();
          } else if (data.status === "error") {
            setPhase("error");
            setError(data.error ?? "Render failed");
            stopPolling();
          } else {
            setPhase(data.status);
          }
        } catch (err) {
          setError((err as Error).message);
          setPhase("error");
          stopPolling();
        }
      }, 1000);
    },
    [stopPolling]
  );

  const startRender = useCallback(
    async (project: VideoProject) => {
      setPhase("starting");
      setProgress(0);
      setError(null);

      try {
        const res = await fetch("/api/render", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ project }),
        });

        if (!res.ok) {
          const data = (await res.json()) as ErrorResponse;
          throw new Error(data.error);
        }

        const { jobId: id } = await res.json();
        setJobId(id);
        setPhase("bundling");
        startPolling(id);
      } catch (err) {
        setError((err as Error).message);
        setPhase("error");
      }
    },
    [startPolling]
  );

  const reset = useCallback(() => {
    stopPolling();
    setPhase("idle");
    setProgress(0);
    setPhaseLabel("");
    setJobId(null);
    setError(null);
  }, [stopPolling]);

  useEffect(() => {
    return () => stopPolling();
  }, [stopPolling]);

  return { phase, progress, phaseLabel, jobId, error, startRender, reset };
}
