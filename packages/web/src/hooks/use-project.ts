"use client";

import { useState, useEffect, useCallback } from "react";
import { VideoProjectSchema, type VideoProject } from "@my-video/core/schema";

const STORAGE_KEY = "my-video-project";

export function useProject() {
  const [project, setProject] = useState<VideoProject | null>(null);
  const [selectedSceneIndex, setSelectedSceneIndex] = useState(0);

  useEffect(() => {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        const result = VideoProjectSchema.safeParse(parsed);
        if (result.success) {
          setProject(result.data);
        } else {
          console.warn("Invalid project in sessionStorage:", result.error.issues);
          sessionStorage.removeItem(STORAGE_KEY);
        }
      } catch {
        sessionStorage.removeItem(STORAGE_KEY);
      }
    }
  }, []);

  const updateProject = useCallback((updated: VideoProject) => {
    setProject(updated);
    setSelectedSceneIndex((prev) =>
      prev >= updated.scenes.length ? Math.max(0, updated.scenes.length - 1) : prev
    );
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }, []);

  const selectedScene = project?.scenes[selectedSceneIndex] ?? null;

  return {
    project,
    updateProject,
    selectedSceneIndex,
    setSelectedSceneIndex,
    selectedScene,
  };
}
