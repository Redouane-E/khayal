import { cn } from "@/lib/utils";

interface CodeScenePreviewProps {
  scene: {
    type: "code";
    code: string;
    language: string;
    highlightLines?: number[];
    showLineNumbers?: boolean;
  };
  className?: string;
}

export function CodeScenePreview({ scene, className }: CodeScenePreviewProps) {
  const lines = scene.code.split("\n");
  const showNumbers = scene.showLineNumbers !== false;

  return (
    <div
      className={cn(
        "flex flex-col justify-center rounded-lg bg-[var(--video-bg)] p-4",
        className
      )}
    >
      <span className="mb-2 font-mono text-[10px] uppercase tracking-widest text-[var(--video-primary)]">
        {scene.language}
      </span>
      <div className="rounded-lg border border-[var(--video-code-border)] bg-[var(--video-code-bg)] p-3">
        <div className="mb-2 flex gap-1">
          <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
          <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
          <span className="h-2 w-2 rounded-full bg-[#28c840]" />
        </div>
        <pre className="overflow-hidden text-[11px] leading-relaxed">
          {lines.slice(0, 12).map((line, i) => {
            const highlighted = scene.highlightLines?.includes(i + 1);
            return (
              <div
                key={i}
                className={cn(
                  "flex",
                  highlighted &&
                    "border-l-2 border-[var(--video-primary)] bg-[var(--video-primary)]/10"
                )}
              >
                {showNumbers && (
                  <span className="mr-3 w-5 select-none text-right font-mono text-[var(--video-text-secondary)] opacity-50">
                    {i + 1}
                  </span>
                )}
                <code className="font-mono text-[var(--video-text)]">
                  {line}
                </code>
              </div>
            );
          })}
          {lines.length > 12 && (
            <div className="mt-1 text-[var(--video-text-secondary)] opacity-50">
              ... {lines.length - 12} more lines
            </div>
          )}
        </pre>
      </div>
    </div>
  );
}
