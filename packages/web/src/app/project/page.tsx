"use client";

import { useState } from "react";
import { useProject } from "@/hooks/use-project";
import { ProjectToolbar } from "@/components/project/project-toolbar";
import { SceneList } from "@/components/project/scene-list";
import { SceneDetailPanel } from "@/components/project/scene-detail-panel";
import { JsonEditor } from "@/components/project/json-editor";
import { RenderDialog } from "@/components/render/render-dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";

export default function ProjectPage() {
  const {
    project,
    updateProject,
    selectedSceneIndex,
    setSelectedSceneIndex,
    selectedScene,
  } = useProject();
  const [showRender, setShowRender] = useState(false);

  if (!project) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-bold">No project loaded</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Generate a video project first, then open it in the editor.
          </p>
          <a
            href="/generate"
            className="mt-4 inline-block text-sm text-primary underline"
          >
            Go to Generate
          </a>
        </div>
      </div>
    );
  }

  function handleExport() {
    if (!project) return;
    const blob = new Blob([JSON.stringify(project, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "project.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="py-6">
      <ProjectToolbar
        project={project}
        onRender={() => setShowRender(true)}
        onExport={handleExport}
      />
      <div className="mt-6 grid gap-6 lg:grid-cols-[280px_1fr]">
        {/* Left panel: Scene list */}
        <Card className="h-[calc(100vh-220px)] overflow-hidden">
          <SceneList
            scenes={project.scenes}
            selectedIndex={selectedSceneIndex}
            onSelect={setSelectedSceneIndex}
          />
        </Card>

        {/* Right panel: Preview/JSON tabs */}
        <Card className="h-[calc(100vh-220px)] overflow-hidden">
          <Tabs defaultValue="preview" className="flex h-full flex-col">
            <TabsList className="mx-4 mt-4 w-fit">
              <TabsTrigger value="preview">Preview</TabsTrigger>
              <TabsTrigger value="json">JSON</TabsTrigger>
            </TabsList>
            <TabsContent value="preview" className="flex-1 overflow-auto p-4">
              {selectedScene && (
                <SceneDetailPanel
                  scene={selectedScene}
                  index={selectedSceneIndex}
                />
              )}
            </TabsContent>
            <TabsContent value="json" className="flex-1 overflow-hidden p-4">
              <JsonEditor project={project} onSave={updateProject} />
            </TabsContent>
          </Tabs>
        </Card>
      </div>

      {showRender && (
        <RenderDialog
          project={project}
          open={showRender}
          onOpenChange={setShowRender}
        />
      )}
    </div>
  );
}
