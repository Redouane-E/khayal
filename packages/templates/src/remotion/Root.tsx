import React from "react";
import { Composition } from "remotion";
import { z } from "zod";
import { VideoProjectSchema } from "@my-video/core/schema";
import { VideoComposition } from "./VideoComposition";
import { getTotalDurationInFrames } from "./lib/timing";

const FPS = 30;

const CompositionSchema = z.object({
  project: VideoProjectSchema,
});

type CompositionProps = z.infer<typeof CompositionSchema>;

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="VideoProject"
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      component={VideoComposition as React.FC<any>}
      fps={FPS}
      width={1920}
      height={1080}
      durationInFrames={300}
      schema={CompositionSchema}
      defaultProps={{
        project: {
          version: "1.0",
          title: "Preview",
          format: { width: 1920, height: 1080, fps: 30 },
          theme: {
            preset: "dark",
            primaryColor: "#6366f1",
            fontFamily: "Inter",
          },
          scenes: [
            {
              id: "preview-1",
              type: "title",
              title: "Preview Video",
              subtitle: "This is a preview",
              durationMs: 5000,
            },
            {
              id: "preview-2",
              type: "text",
              heading: "Getting Started",
              body: "Generate a video project with AI and render it with Remotion.",
              durationMs: 5000,
            },
          ],
        } satisfies CompositionProps["project"],
      }}
      calculateMetadata={async ({ props }) => {
        const p = (props as unknown as CompositionProps).project;
        return {
          width: p.format.width,
          height: p.format.height,
          fps: p.format.fps,
          durationInFrames: getTotalDurationInFrames(p.scenes, p.format.fps),
        };
      }}
    />
  );
};
