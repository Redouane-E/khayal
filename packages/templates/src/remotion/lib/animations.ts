import { interpolate, spring } from "remotion";
import type { ElementAnimation, Transition } from "@my-video/core";

interface AnimationStyle {
  opacity: number;
  transform: string;
}

export function getEntranceStyle(
  type: ElementAnimation["entrance"],
  progress: number
): AnimationStyle {
  const opacity = interpolate(progress, [0, 1], [0, 1], {
    extrapolateRight: "clamp",
  });

  switch (type) {
    case "fade-in":
      return { opacity, transform: "none" };
    case "slide-up":
      return {
        opacity,
        transform: `translateY(${interpolate(progress, [0, 1], [60, 0])}px)`,
      };
    case "slide-down":
      return {
        opacity,
        transform: `translateY(${interpolate(progress, [0, 1], [-60, 0])}px)`,
      };
    case "slide-left":
      return {
        opacity,
        transform: `translateX(${interpolate(progress, [0, 1], [80, 0])}px)`,
      };
    case "slide-right":
      return {
        opacity,
        transform: `translateX(${interpolate(progress, [0, 1], [-80, 0])}px)`,
      };
    case "scale-in":
      return {
        opacity,
        transform: `scale(${interpolate(progress, [0, 1], [0.7, 1])})`,
      };
    case "none":
      return { opacity: 1, transform: "none" };
    default:
      return { opacity: 1, transform: "none" };
  }
}

export function getExitStyle(
  type: ElementAnimation["exit"],
  progress: number
): AnimationStyle {
  const opacity = interpolate(progress, [0, 1], [1, 0], {
    extrapolateRight: "clamp",
  });

  switch (type) {
    case "fade-out":
      return { opacity, transform: "none" };
    case "slide-up":
      return {
        opacity,
        transform: `translateY(${interpolate(progress, [0, 1], [0, -60])}px)`,
      };
    case "slide-down":
      return {
        opacity,
        transform: `translateY(${interpolate(progress, [0, 1], [0, 60])}px)`,
      };
    case "slide-left":
      return {
        opacity,
        transform: `translateX(${interpolate(progress, [0, 1], [0, -80])}px)`,
      };
    case "slide-right":
      return {
        opacity,
        transform: `translateX(${interpolate(progress, [0, 1], [0, 80])}px)`,
      };
    case "scale-out":
      return {
        opacity,
        transform: `scale(${interpolate(progress, [0, 1], [1, 0.7])})`,
      };
    case "none":
      return { opacity: 1, transform: "none" };
    default:
      return { opacity: 1, transform: "none" };
  }
}

export function getTransitionStyle(
  type: Transition["type"],
  progress: number
): AnimationStyle {
  switch (type) {
    case "fade":
      return {
        opacity: interpolate(progress, [0, 1], [0, 1]),
        transform: "none",
      };
    case "slide-left":
      return {
        opacity: 1,
        transform: `translateX(${interpolate(progress, [0, 1], [100, 0])}%)`,
      };
    case "slide-right":
      return {
        opacity: 1,
        transform: `translateX(${interpolate(progress, [0, 1], [-100, 0])}%)`,
      };
    case "slide-up":
      return {
        opacity: 1,
        transform: `translateY(${interpolate(progress, [0, 1], [100, 0])}%)`,
      };
    case "slide-down":
      return {
        opacity: 1,
        transform: `translateY(${interpolate(progress, [0, 1], [-100, 0])}%)`,
      };
    case "wipe":
      return {
        opacity: 1,
        transform: "none",
      };
    case "none":
      return { opacity: 1, transform: "none" };
    default:
      return { opacity: 1, transform: "none" };
  }
}

export function getSpringProgress(
  frame: number,
  fps: number,
  durationFrames: number = 15
): number {
  return spring({
    frame,
    fps,
    config: { damping: 200 },
    durationInFrames: durationFrames,
  });
}
