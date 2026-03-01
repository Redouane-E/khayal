import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import type { Transition } from "@my-video/core";
import { getTransitionStyle, getSpringProgress } from "../lib/animations";
import { msToFrames } from "../lib/timing";

interface SceneTransitionProps {
  transition?: Transition;
  children: React.ReactNode;
}

export const SceneTransition: React.FC<SceneTransitionProps> = ({
  transition,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (!transition || transition.type === "none") {
    return <AbsoluteFill>{children}</AbsoluteFill>;
  }

  const transitionFrames = msToFrames(transition.durationMs ?? 500, fps);

  if (frame >= transitionFrames) {
    return <AbsoluteFill>{children}</AbsoluteFill>;
  }

  const progress = getSpringProgress(frame, fps, transitionFrames);
  const style = getTransitionStyle(transition.type, progress);

  if (transition.type === "wipe") {
    return (
      <AbsoluteFill
        style={{
          clipPath: `inset(0 ${(1 - progress) * 100}% 0 0)`,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill
      style={{
        opacity: style.opacity,
        transform: style.transform,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
