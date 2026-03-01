import { Progress } from "@/components/ui/progress";
import type { RenderPhase } from "@/hooks/use-render";

interface RenderProgressProps {
  phase: RenderPhase;
  progress: number;
  phaseLabel: string;
}

export function RenderProgress({ phase, progress, phaseLabel }: RenderProgressProps) {
  const pct = Math.round(progress * 100);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">{phaseLabel || "Starting..."}</span>
        <span className="font-mono tabular-nums">{pct}%</span>
      </div>
      <Progress value={pct} />
      <div className="flex gap-4 text-xs text-muted-foreground">
        <span
          className={
            phase === "bundling" || phase === "starting"
              ? "text-foreground font-medium"
              : ""
          }
        >
          1. Bundle
        </span>
        <span
          className={phase === "rendering" ? "text-foreground font-medium" : ""}
        >
          2. Render
        </span>
        <span
          className={phase === "complete" ? "text-foreground font-medium" : ""}
        >
          3. Done
        </span>
      </div>
    </div>
  );
}
