import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import type { ElementAnimation } from "@my-video/core";
import {
  getEntranceStyle,
  getExitStyle,
  getSpringProgress,
} from "../lib/animations";

interface AnimatedElementProps {
  animation?: ElementAnimation;
  children: React.ReactNode;
  delay?: number;
  style?: React.CSSProperties;
}

export const AnimatedElement: React.FC<AnimatedElementProps> = ({
  animation,
  children,
  delay = 0,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  if (!animation) {
    return <div style={style}>{children}</div>;
  }

  const entrance = animation.entrance ?? "fade-in";
  const exit = animation.exit ?? "fade-out";

  const entranceDuration = 15;
  const exitDuration = 15;
  const exitStart = durationInFrames - exitDuration;

  const delayedFrame = Math.max(0, frame - delay);

  let animStyle: { opacity: number; transform: string };

  if (delayedFrame <= 0 && delay > 0) {
    animStyle = { opacity: 0, transform: "none" };
  } else if (delayedFrame < entranceDuration) {
    const progress = getSpringProgress(delayedFrame, fps, entranceDuration);
    animStyle = getEntranceStyle(entrance, progress);
  } else if (frame >= exitStart) {
    const exitFrame = frame - exitStart;
    const progress = getSpringProgress(exitFrame, fps, exitDuration);
    animStyle = getExitStyle(exit, progress);
  } else {
    animStyle = { opacity: 1, transform: "none" };
  }

  return (
    <div
      style={{
        ...style,
        opacity: animStyle.opacity,
        transform: animStyle.transform,
      }}
    >
      {children}
    </div>
  );
};
