"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Sparkles } from "lucide-react";
import { FORMAT_PRESETS, type FormatKey } from "@/lib/format-presets";
import { MODEL_OPTIONS } from "@/lib/model-options";
import type { GenerateRequest } from "@/types/api";

interface PromptFormProps {
  initialPrompt?: string;
  onSubmit: (request: GenerateRequest) => void;
  disabled?: boolean;
}

export function PromptForm({ initialPrompt, onSubmit, disabled }: PromptFormProps) {
  const [prompt, setPrompt] = useState(initialPrompt ?? "");
  const [format, setFormat] = useState<FormatKey>("landscape");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [model, setModel] = useState("claude-sonnet");

  function handleSubmit() {
    if (!prompt.trim() || disabled) return;
    const preset = FORMAT_PRESETS[format];
    onSubmit({
      prompt: prompt.trim(),
      modelId: model,
      format: { width: preset.width, height: preset.height, fps: preset.fps },
      theme: { preset: theme },
    });
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="prompt">Describe your video</Label>
        <Textarea
          id="prompt"
          placeholder='e.g. "Explain how React hooks work with code examples"'
          className="min-h-[120px] resize-none text-base"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) handleSubmit();
          }}
          disabled={disabled}
        />
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div className="space-y-1.5">
          <Label>Format</Label>
          <Select
            value={format}
            onValueChange={(v) => setFormat(v as FormatKey)}
            disabled={disabled}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(FORMAT_PRESETS).map(([key, val]) => (
                <SelectItem key={key} value={key}>
                  {val.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label>Theme</Label>
          <Select
            value={theme}
            onValueChange={(v) => setTheme(v as "dark" | "light")}
            disabled={disabled}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="dark">Dark</SelectItem>
              <SelectItem value="light">Light</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label>Model</Label>
          <Select
            value={model}
            onValueChange={setModel}
            disabled={disabled}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {MODEL_OPTIONS.map((opt) => (
                <SelectItem key={opt.id} value={opt.id}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <Button
        size="lg"
        className="w-full gap-2"
        onClick={handleSubmit}
        disabled={!prompt.trim() || disabled}
      >
        <Sparkles className="h-4 w-4" />
        Generate Video Project
      </Button>
    </div>
  );
}
