import type { Scene } from "@my-video/core";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScenePreview } from "@/components/scenes/scene-preview";

interface SceneDetailPanelProps {
  scene: Scene;
  index: number;
}

export function SceneDetailPanel({ scene, index }: SceneDetailPanelProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <span className="text-lg font-bold text-muted-foreground">
          #{index + 1}
        </span>
        <Badge>{scene.type}</Badge>
        <span className="text-sm text-muted-foreground">
          {(scene.durationMs / 1000).toFixed(1)}s
        </span>
      </div>
      <div className="overflow-hidden rounded-lg border border-border">
        <ScenePreview scene={scene} className="aspect-video" />
      </div>
      <Separator />
      <div className="space-y-2 text-sm">
        {scene.transition && (
          <div className="flex justify-between">
            <span className="text-muted-foreground">Transition</span>
            <span>
              {scene.transition.type} ({scene.transition.durationMs}ms)
            </span>
          </div>
        )}
        {scene.animation && (
          <div className="flex justify-between">
            <span className="text-muted-foreground">Animation</span>
            <span>{scene.animation.entrance}</span>
          </div>
        )}
        {scene.notes && (
          <div>
            <span className="text-muted-foreground">Notes</span>
            <p className="mt-1 text-xs text-muted-foreground">{scene.notes}</p>
          </div>
        )}
      </div>
    </div>
  );
}
