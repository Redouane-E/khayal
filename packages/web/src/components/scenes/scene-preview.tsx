import type { Scene } from "@my-video/core";
import { TitleScenePreview } from "./title-scene-preview";
import { TextScenePreview } from "./text-scene-preview";
import { CodeScenePreview } from "./code-scene-preview";
import { ImageScenePreview } from "./image-scene-preview";
import { ListScenePreview } from "./list-scene-preview";
import { QuoteScenePreview } from "./quote-scene-preview";
import { ComparisonScenePreview } from "./comparison-scene-preview";

interface ScenePreviewProps {
  scene: Scene;
  className?: string;
}

export function ScenePreview({ scene, className }: ScenePreviewProps) {
  switch (scene.type) {
    case "title":
      return <TitleScenePreview scene={scene} className={className} />;
    case "text":
      return <TextScenePreview scene={scene} className={className} />;
    case "code":
      return <CodeScenePreview scene={scene} className={className} />;
    case "image":
      return <ImageScenePreview scene={scene} className={className} />;
    case "list":
      return <ListScenePreview scene={scene} className={className} />;
    case "quote":
      return <QuoteScenePreview scene={scene} className={className} />;
    case "comparison":
      return <ComparisonScenePreview scene={scene} className={className} />;
    default:
      return (
        <div className={className}>
          <div className="flex h-full items-center justify-center rounded-lg bg-[var(--video-surface)] text-sm text-[var(--video-text-secondary)]">
            Unknown scene type
          </div>
        </div>
      );
  }
}
