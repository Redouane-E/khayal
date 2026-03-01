import { cn } from "@/lib/utils";

interface TitleScenePreviewProps {
  scene: { type: "title"; title: string; subtitle?: string };
  className?: string;
}

export function TitleScenePreview({ scene, className }: TitleScenePreviewProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-lg bg-[var(--video-bg)] p-6",
        className
      )}
    >
      <h3 className="text-center text-lg font-extrabold leading-tight text-[var(--video-text)]">
        {scene.title}
      </h3>
      {scene.subtitle && (
        <p className="mt-2 text-center text-sm text-[var(--video-primary)]">
          {scene.subtitle}
        </p>
      )}
    </div>
  );
}
