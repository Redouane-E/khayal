import type { VideoProject } from "@my-video/core";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Download, Film } from "lucide-react";

interface ProjectToolbarProps {
  project: VideoProject;
  onRender: () => void;
  onExport: () => void;
}

export function ProjectToolbar({ project, onRender, onExport }: ProjectToolbarProps) {
  const totalDuration = project.scenes.reduce((s, sc) => s + sc.durationMs, 0);

  return (
    <div className="flex items-center justify-between border-b border-border pb-4">
      <div>
        <h1 className="text-xl font-bold">{project.title}</h1>
        <div className="mt-1 flex gap-2">
          <Badge variant="secondary">{project.scenes.length} scenes</Badge>
          <Badge variant="secondary">{(totalDuration / 1000).toFixed(1)}s</Badge>
          <Badge variant="secondary">
            {project.format.width}x{project.format.height}
          </Badge>
          <Badge variant="secondary">{project.theme.preset}</Badge>
        </div>
      </div>
      <div className="flex gap-2">
        <Button variant="outline" size="sm" onClick={onExport}>
          <Download className="mr-1.5 h-3.5 w-3.5" />
          Export JSON
        </Button>
        <Button size="sm" onClick={onRender}>
          <Film className="mr-1.5 h-3.5 w-3.5" />
          Render Video
        </Button>
      </div>
    </div>
  );
}
