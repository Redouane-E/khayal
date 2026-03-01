import { cn } from "@/lib/utils";

interface ListScenePreviewProps {
  scene: {
    type: "list";
    heading?: string;
    items: Array<{ icon?: string; text: string }>;
    ordered?: boolean;
  };
  className?: string;
}

export function ListScenePreview({ scene, className }: ListScenePreviewProps) {
  return (
    <div
      className={cn(
        "flex flex-col justify-center rounded-lg bg-[var(--video-bg)] p-5",
        className
      )}
    >
      {scene.heading && (
        <h3 className="mb-3 text-base font-bold text-[var(--video-text)]">
          {scene.heading}
        </h3>
      )}
      <div className="space-y-1.5">
        {scene.items.slice(0, 6).map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-2 rounded-lg border-l-[3px] border-[var(--video-primary)] bg-[var(--video-surface)]/80 px-3 py-1.5"
          >
            <span className="text-sm">
              {item.icon ?? (scene.ordered ? `${i + 1}.` : "·")}
            </span>
            <span className="text-xs text-[var(--video-text)]">
              {item.text}
            </span>
          </div>
        ))}
        {scene.items.length > 6 && (
          <p className="text-[10px] text-[var(--video-text-secondary)]">
            +{scene.items.length - 6} more items
          </p>
        )}
      </div>
    </div>
  );
}
