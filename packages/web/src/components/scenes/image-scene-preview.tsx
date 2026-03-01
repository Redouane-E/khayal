import { cn } from "@/lib/utils";
import { ImageIcon } from "lucide-react";

interface ImageScenePreviewProps {
  scene: {
    type: "image";
    imageUrl: string;
    caption?: string;
    captionPosition?: "top" | "bottom" | "overlay";
    fit?: "cover" | "contain" | "fill";
  };
  className?: string;
}

export function ImageScenePreview({ scene, className }: ImageScenePreviewProps) {
  const position = scene.captionPosition ?? "bottom";

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-lg bg-[var(--video-bg)] p-4",
        className
      )}
    >
      {scene.caption && position === "top" && (
        <p className="mb-2 text-center text-xs text-[var(--video-text-secondary)]">
          {scene.caption}
        </p>
      )}
      <div className="relative flex flex-1 items-center justify-center">
        <div className="flex h-20 w-32 items-center justify-center rounded-lg border border-[var(--video-code-border)] bg-[var(--video-surface)]">
          <ImageIcon className="h-8 w-8 text-[var(--video-text-secondary)] opacity-50" />
        </div>
        {scene.caption && position === "overlay" && (
          <div className="absolute inset-x-0 bottom-0 rounded-b-lg bg-black/70 px-2 py-1 text-center text-[10px] text-[var(--video-text)]">
            {scene.caption}
          </div>
        )}
      </div>
      {scene.caption && position === "bottom" && (
        <p className="mt-2 text-center text-xs text-[var(--video-text-secondary)]">
          {scene.caption}
        </p>
      )}
    </div>
  );
}
