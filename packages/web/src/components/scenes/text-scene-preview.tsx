import { cn } from "@/lib/utils";

interface TextScenePreviewProps {
  scene: { type: "text"; heading: string; body: string };
  className?: string;
}

export function TextScenePreview({ scene, className }: TextScenePreviewProps) {
  return (
    <div
      className={cn(
        "flex flex-col justify-center rounded-lg bg-[var(--video-bg)] p-6",
        className
      )}
    >
      <h3 className="border-l-[3px] border-[var(--video-primary)] pl-3 text-base font-bold text-[var(--video-text)]">
        {scene.heading}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-[var(--video-text-secondary)]">
        {scene.body}
      </p>
    </div>
  );
}
