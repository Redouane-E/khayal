export function msToFrames(ms: number, fps: number): number {
  return Math.round((ms / 1000) * fps);
}

export function framesToMs(frames: number, fps: number): number {
  return Math.round((frames / fps) * 1000);
}

export function getTotalDurationInFrames(
  scenes: Array<{ durationMs: number }>,
  fps: number
): number {
  return scenes.reduce((sum, scene) => sum + msToFrames(scene.durationMs, fps), 0);
}
