import { cn } from "@/lib/utils";

interface QuoteScenePreviewProps {
  scene: {
    type: "quote";
    quote: string;
    attribution?: string;
  };
  className?: string;
}

export function QuoteScenePreview({ scene, className }: QuoteScenePreviewProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-lg bg-[var(--video-bg)] p-6",
        className
      )}
    >
      <span className="font-serif text-4xl leading-none text-[var(--video-primary)] opacity-30">
        &ldquo;
      </span>
      <p className="mt-1 text-center text-sm font-medium italic leading-relaxed text-[var(--video-text)]">
        {scene.quote}
      </p>
      {scene.attribution && (
        <p className="mt-3 text-xs font-semibold text-[var(--video-primary)]">
          &mdash; {scene.attribution}
        </p>
      )}
    </div>
  );
}
