"use client";

import type { VideoProject } from "@my-video/core";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { RenderProgress } from "./render-progress";
import { DownloadButton } from "./download-button";
import { useRender } from "@/hooks/use-render";
import { AlertCircle, Film } from "lucide-react";

interface RenderDialogProps {
  project: VideoProject;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function RenderDialog({
  project,
  open,
  onOpenChange,
}: RenderDialogProps) {
  const { phase, progress, phaseLabel, jobId, error, startRender, reset } =
    useRender();

  function handleClose(value: boolean) {
    if (!value) {
      reset();
    }
    onOpenChange(value);
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Render Video</DialogTitle>
          <DialogDescription>
            Render your project to an MP4 video file
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-2">
          {phase === "idle" && (
            <div className="space-y-4">
              <div className="rounded-lg border border-border bg-muted/50 p-3 text-sm">
                <p>
                  <strong>{project.scenes.length}</strong> scenes,{" "}
                  <strong>{project.format.width}x{project.format.height}</strong>,{" "}
                  <strong>
                    {(
                      project.scenes.reduce((s, sc) => s + sc.durationMs, 0) / 1000
                    ).toFixed(1)}
                    s
                  </strong>
                </p>
              </div>
              <Button
                className="w-full gap-2"
                onClick={() => startRender(project)}
              >
                <Film className="h-4 w-4" />
                Start Rendering
              </Button>
            </div>
          )}

          {(phase === "starting" ||
            phase === "bundling" ||
            phase === "rendering") && (
            <RenderProgress
              phase={phase}
              progress={progress}
              phaseLabel={phaseLabel}
            />
          )}

          {phase === "complete" && jobId && (
            <div className="space-y-3 text-center">
              <p className="text-sm font-medium text-green-500">
                Render complete!
              </p>
              <DownloadButton jobId={jobId} />
            </div>
          )}

          {phase === "error" && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-destructive">
                <AlertCircle className="h-4 w-4" />
                {error}
              </div>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => {
                  reset();
                  startRender(project);
                }}
              >
                Retry
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
