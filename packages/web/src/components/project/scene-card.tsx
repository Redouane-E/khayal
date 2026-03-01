import type { Scene } from "@my-video/core";
import { Badge } from "@/components/ui/badge";
import { ScenePreview } from "@/components/scenes/scene-preview";
import { cn } from "@/lib/utils";

interface SceneCardProps {
  scene: Scene;
  index: number;
  selected: boolean;
  onClick: () => void;
}

export function SceneCard({ scene, index, selected, onClick }: SceneCardProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full rounded-lg border text-left transition-colors",
        selected
          ? "border-primary bg-accent"
          : "border-border hover:border-muted-foreground/30"
      )}
    >
      <ScenePreview scene={scene} className="aspect-video rounded-t-lg" />
      <div className="flex items-center gap-2 px-3 py-2">
        <span className="text-xs font-medium text-muted-foreground">
          {index + 1}
        </span>
        <Badge variant="outline" className="text-[10px]">
          {scene.type}
        </Badge>
        <span className="ml-auto text-[10px] text-muted-foreground">
          {(scene.durationMs / 1000).toFixed(1)}s
        </span>
      </div>
    </button>
  );
}
