import { cn } from "@/lib/utils";

interface ComparisonScenePreviewProps {
  scene: {
    type: "comparison";
    left: { label: string; items: string[]; color?: string };
    right: { label: string; items: string[]; color?: string };
  };
  className?: string;
}

export function ComparisonScenePreview({
  scene,
  className,
}: ComparisonScenePreviewProps) {
  const leftColor = scene.left.color ?? "var(--video-primary)";
  const rightColor = scene.right.color ?? "var(--video-text-secondary)";

  return (
    <div
      className={cn(
        "flex gap-2 rounded-lg bg-[var(--video-bg)] p-4",
        className
      )}
    >
      {/* Left panel */}
      <div className="flex-1 rounded-lg bg-[var(--video-surface)]/80 p-3" style={{ borderTop: `3px solid ${leftColor}` }}>
        <h4
          className="mb-2 text-xs font-bold"
          style={{ color: leftColor }}
        >
          {scene.left.label}
        </h4>
        <div className="space-y-1">
          {scene.left.items.slice(0, 4).map((item, i) => (
            <div key={i} className="flex items-center gap-1.5">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: leftColor }}
              />
              <span className="text-[10px] text-[var(--video-text)]">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
      {/* Divider */}
      <div className="w-px self-stretch bg-[var(--video-text-secondary)] opacity-20" />
      {/* Right panel */}
      <div className="flex-1 rounded-lg bg-[var(--video-surface)]/80 p-3" style={{ borderTop: `3px solid ${rightColor}` }}>
        <h4
          className="mb-2 text-xs font-bold"
          style={{ color: rightColor }}
        >
          {scene.right.label}
        </h4>
        <div className="space-y-1">
          {scene.right.items.slice(0, 4).map((item, i) => (
            <div key={i} className="flex items-center gap-1.5">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: rightColor }}
              />
              <span className="text-[10px] text-[var(--video-text)]">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
