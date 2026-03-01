"use client";

import { useRouter } from "next/navigation";
import type { VideoProject } from "@my-video/core";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ScenePreview } from "@/components/scenes/scene-preview";
import { Pencil, RotateCcw } from "lucide-react";

interface GenerationResultProps {
  project: VideoProject;
  onReset: () => void;
}

export function GenerationResult({ project, onReset }: GenerationResultProps) {
  const router = useRouter();
  const totalDuration = project.scenes.reduce((s, sc) => s + sc.durationMs, 0);

  function openEditor() {
    sessionStorage.setItem("my-video-project", JSON.stringify(project));
    router.push("/project");
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-xl font-bold">{project.title}</h2>
          {project.description && (
            <p className="mt-1 text-sm text-muted-foreground">
              {project.description}
            </p>
          )}
          <div className="mt-2 flex gap-2">
            <Badge variant="secondary">
              {project.scenes.length} scenes
            </Badge>
            <Badge variant="secondary">
              {(totalDuration / 1000).toFixed(1)}s
            </Badge>
            <Badge variant="secondary">
              {project.format.width}x{project.format.height}
            </Badge>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={onReset}>
            <RotateCcw className="mr-1.5 h-3.5 w-3.5" />
            New
          </Button>
          <Button size="sm" onClick={openEditor}>
            <Pencil className="mr-1.5 h-3.5 w-3.5" />
            Open Editor
          </Button>
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {project.scenes.map((scene, i) => (
          <Card key={scene.id ?? i} className="overflow-hidden border-border">
            <div className="flex items-center gap-2 border-b border-border px-3 py-2">
              <span className="text-xs font-medium text-muted-foreground">
                {i + 1}
              </span>
              <Badge variant="outline" className="text-[10px]">
                {scene.type}
              </Badge>
              <span className="ml-auto text-[10px] text-muted-foreground">
                {(scene.durationMs / 1000).toFixed(1)}s
              </span>
            </div>
            <ScenePreview scene={scene} className="aspect-video" />
          </Card>
        ))}
      </div>
    </div>
  );
}
