import React from "react";
import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";
import type { VideoProject, Scene } from "@my-video/core";
import { ThemeContext, resolveTheme } from "./lib/theme";
import { msToFrames } from "./lib/timing";
import { TitleScene } from "./components/scenes/TitleScene";
import { TextScene } from "./components/scenes/TextScene";
import { CodeScene } from "./components/scenes/CodeScene";
import { ImageScene } from "./components/scenes/ImageScene";
import { ListScene } from "./components/scenes/ListScene";
import { QuoteScene } from "./components/scenes/QuoteScene";
import { ComparisonScene } from "./components/scenes/ComparisonScene";

interface Props {
  project: VideoProject;
}

function renderScene(scene: Scene): React.ReactNode {
  switch (scene.type) {
    case "title":
      return <TitleScene scene={scene} />;
    case "text":
      return <TextScene scene={scene} />;
    case "code":
      return <CodeScene scene={scene} />;
    case "image":
      return <ImageScene scene={scene} />;
    case "list":
      return <ListScene scene={scene} />;
    case "quote":
      return <QuoteScene scene={scene} />;
    case "comparison":
      return <ComparisonScene scene={scene} />;
    default:
      return null;
  }
}

export const VideoComposition: React.FC<Props> = ({ project }) => {
  const { fps } = useVideoConfig();
  const resolvedTheme = resolveTheme(project.theme);

  let currentFrame = 0;

  return (
    <ThemeContext.Provider value={resolvedTheme}>
      <AbsoluteFill style={{ backgroundColor: resolvedTheme.bg }}>
        {project.scenes.map((scene) => {
          const durationInFrames = msToFrames(scene.durationMs, fps);
          const from = currentFrame;
          currentFrame += durationInFrames;

          return (
            <Sequence
              key={scene.id}
              from={from}
              durationInFrames={durationInFrames}
            >
              {renderScene(scene)}
            </Sequence>
          );
        })}
      </AbsoluteFill>
    </ThemeContext.Provider>
  );
};
