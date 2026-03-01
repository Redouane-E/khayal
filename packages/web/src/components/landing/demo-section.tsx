import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const exampleScenes = [
  { type: "title" as const, label: "React Hooks", subtitle: "A visual explainer" },
  { type: "text" as const, label: "What are Hooks?", body: "Functions that let you use state..." },
  { type: "code" as const, label: "useState", code: "const [count, setCount] = useState(0);" },
  { type: "list" as const, label: "Built-in Hooks", items: ["useState", "useEffect", "useContext"] },
  { type: "quote" as const, label: "Key Insight", quote: "Hooks let you reuse stateful logic..." },
];

export function DemoSection() {
  return (
    <section className="py-16">
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-bold">See what you can create</h2>
        <p className="mt-2 text-muted-foreground">
          A single prompt generates a complete multi-scene video project
        </p>
      </div>
      <div className="flex gap-3 overflow-x-auto pb-4">
        {exampleScenes.map((scene, i) => (
          <Card
            key={i}
            className="flex min-w-[200px] flex-col gap-2 border-border bg-[var(--video-surface,#171717)] p-4"
          >
            <Badge variant="secondary" className="w-fit text-xs">
              {scene.type}
            </Badge>
            <p className="text-sm font-medium text-[var(--video-text,#fafafa)]">
              {scene.label}
            </p>
            {"subtitle" in scene && (
              <p className="text-xs text-[var(--video-text-secondary,#a1a1aa)]">
                {scene.subtitle}
              </p>
            )}
            {"body" in scene && (
              <p className="text-xs text-[var(--video-text-secondary,#a1a1aa)]">
                {scene.body}
              </p>
            )}
            {"code" in scene && (
              <code className="rounded bg-[var(--video-code-bg,#1e1e2e)] px-2 py-1 font-mono text-xs text-[var(--video-primary,#6366f1)]">
                {scene.code}
              </code>
            )}
            {"items" in scene && scene.items && (
              <ul className="space-y-0.5 text-xs text-[var(--video-text-secondary,#a1a1aa)]">
                {scene.items.map((item: string, j: number) => (
                  <li key={j}>- {item}</li>
                ))}
              </ul>
            )}
            {"quote" in scene && (
              <p className="border-l-2 border-[var(--video-primary,#6366f1)] pl-2 text-xs italic text-[var(--video-text-secondary,#a1a1aa)]">
                {scene.quote}
              </p>
            )}
          </Card>
        ))}
      </div>
    </section>
  );
}
