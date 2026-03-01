"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Sparkles } from "lucide-react";

export function HeroSection() {
  const router = useRouter();
  const [prompt, setPrompt] = useState("");

  function handleGenerate() {
    if (!prompt.trim()) return;
    router.push(`/generate?prompt=${encodeURIComponent(prompt.trim())}`);
  }

  return (
    <section className="flex flex-col items-center gap-8 py-24 text-center">
      <div className="flex flex-col gap-3">
        <h1 className="text-5xl font-bold tracking-tight">
          Text to video,{" "}
          <span className="text-primary">powered by AI</span>
        </h1>
        <p className="mx-auto max-w-lg text-lg text-muted-foreground">
          Describe what you want to explain, and get a professionally structured
          video project in seconds. Edit, preview, and render to MP4.
        </p>
      </div>
      <div className="w-full max-w-xl space-y-3">
        <Textarea
          placeholder='Try: "Explain how React hooks work with examples"'
          className="min-h-[100px] resize-none text-base"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
              handleGenerate();
            }
          }}
        />
        <Button
          size="lg"
          className="w-full gap-2"
          onClick={handleGenerate}
          disabled={!prompt.trim()}
        >
          <Sparkles className="h-4 w-4" />
          Generate Video
        </Button>
        <p className="text-xs text-muted-foreground">
          Press Cmd+Enter to generate
        </p>
      </div>
    </section>
  );
}
