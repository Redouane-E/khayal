"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { useGenerate } from "@/hooks/use-generate";
import { PromptForm } from "@/components/generate/prompt-form";
import { GenerationProgress } from "@/components/generate/generation-progress";
import { GenerationResult } from "@/components/generate/generation-result";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";

function GenerateContent() {
  const searchParams = useSearchParams();
  const initialPrompt = searchParams.get("prompt") ?? "";
  const { phase, project, error, generate, reset } = useGenerate();

  return (
    <div className="py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Generate</h1>
        <p className="mt-1 text-muted-foreground">
          Describe your video and let AI create the project structure
        </p>
      </div>

      {phase === "idle" && (
        <Card>
          <CardContent className="pt-6">
            <PromptForm initialPrompt={initialPrompt} onSubmit={generate} />
          </CardContent>
        </Card>
      )}

      {phase === "generating" && (
        <Card>
          <CardContent className="pt-6">
            <GenerationProgress />
          </CardContent>
        </Card>
      )}

      {phase === "error" && (
        <div className="space-y-4">
          <Card className="border-destructive">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-destructive">
                <AlertCircle className="h-5 w-5" />
                Generation Failed
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{error}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <PromptForm
                initialPrompt={initialPrompt}
                onSubmit={generate}
              />
            </CardContent>
          </Card>
        </div>
      )}

      {phase === "complete" && project && (
        <GenerationResult project={project} onReset={reset} />
      )}
    </div>
  );
}

export default function GeneratePage() {
  return (
    <Suspense>
      <GenerateContent />
    </Suspense>
  );
}
