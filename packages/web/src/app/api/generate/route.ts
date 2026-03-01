import { NextResponse } from "next/server";
import { generateVideoProject, type ModelId } from "@my-video/core";
import type { GenerateRequest, GenerateResponse, ErrorResponse } from "@/types/api";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as GenerateRequest;

    if (!body.prompt?.trim()) {
      return NextResponse.json<ErrorResponse>(
        { error: "Prompt is required" },
        { status: 400 }
      );
    }

    const result = await generateVideoProject({
      prompt: body.prompt,
      modelId: (body.modelId as ModelId) ?? "claude-sonnet",
      format: body.format,
      theme: body.theme,
    });

    return NextResponse.json<GenerateResponse>({
      project: result.project,
      usage: {
        inputTokens: result.usage.inputTokens ?? undefined,
        outputTokens: result.usage.outputTokens ?? undefined,
      },
    });
  } catch (err) {
    console.error("Generate error:", err);
    return NextResponse.json<ErrorResponse>(
      { error: (err as Error).message },
      { status: 500 }
    );
  }
}
