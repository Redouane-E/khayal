"use client";

import { useState, useEffect } from "react";
import { VideoProjectSchema, type VideoProject } from "@my-video/core/schema";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, AlertCircle } from "lucide-react";

interface JsonEditorProps {
  project: VideoProject;
  onSave: (project: VideoProject) => void;
}

export function JsonEditor({ project, onSave }: JsonEditorProps) {
  const [json, setJson] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    setJson(JSON.stringify(project, null, 2));
    setErrors([]);
    setDirty(false);
  }, [project]);

  function handleChange(value: string) {
    setJson(value);
    setDirty(true);
    setErrors([]);
  }

  function handleSave() {
    try {
      const parsed = JSON.parse(json);
      const result = VideoProjectSchema.safeParse(parsed);
      if (!result.success) {
        setErrors(
          result.error.issues.slice(0, 5).map(
            (issue) => `${issue.path.join(".")}: ${issue.message}`
          )
        );
        return;
      }
      onSave(result.data);
      setDirty(false);
      setErrors([]);
    } catch (e) {
      const msg = e instanceof SyntaxError ? e.message : "Invalid JSON syntax";
      setErrors([msg]);
    }
  }

  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Project JSON</span>
          {dirty && <Badge variant="secondary">Unsaved</Badge>}
        </div>
        <Button size="sm" onClick={handleSave} disabled={!dirty}>
          <Check className="mr-1.5 h-3.5 w-3.5" />
          Validate & Save
        </Button>
      </div>
      {errors.length > 0 && (
        <div className="space-y-1 rounded-md border border-destructive bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {errors.map((err, i) => (
            <div key={i} className="flex items-center gap-2">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {err}
            </div>
          ))}
        </div>
      )}
      <Textarea
        value={json}
        onChange={(e) => handleChange(e.target.value)}
        className="flex-1 resize-none font-mono text-xs leading-relaxed"
        spellCheck={false}
      />
    </div>
  );
}
