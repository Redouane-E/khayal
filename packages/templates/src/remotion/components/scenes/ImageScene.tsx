import React from "react";
import { AbsoluteFill, Img } from "remotion";
import type { ImageScene as ImageSceneType } from "@my-video/core";
import { useTheme } from "../../lib/theme";
import { AnimatedElement } from "../AnimatedElement";
import { Background } from "../Background";
import { SceneTransition } from "../SceneTransition";

interface Props {
  scene: ImageSceneType;
}

export const ImageScene: React.FC<Props> = ({ scene }) => {
  const theme = useTheme();
  const fit = scene.fit ?? "contain";
  const captionPos = scene.captionPosition ?? "bottom";
  const stagger = scene.animation?.staggerMs
    ? Math.round((scene.animation.staggerMs / 1000) * 30)
    : 5;

  return (
    <SceneTransition transition={scene.transition}>
      <AbsoluteFill>
        <Background background={scene.background} />
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            padding: "60px",
          }}
        >
          {scene.caption && captionPos === "top" && (
            <AnimatedElement animation={scene.animation} delay={0}>
              <p style={captionStyle(theme)}>{scene.caption}</p>
            </AnimatedElement>
          )}

          <AnimatedElement
            animation={scene.animation}
            delay={captionPos === "top" ? stagger : 0}
            style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", width: "100%" }}
          >
            <Img
              src={scene.imageUrl}
              style={{
                maxWidth: "100%",
                maxHeight: "100%",
                objectFit: fit,
                borderRadius: 12,
              }}
            />
          </AnimatedElement>

          {scene.caption && captionPos === "bottom" && (
            <AnimatedElement animation={scene.animation} delay={stagger}>
              <p style={captionStyle(theme)}>{scene.caption}</p>
            </AnimatedElement>
          )}

          {scene.caption && captionPos === "overlay" && (
            <AbsoluteFill
              style={{
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "center",
                padding: 60,
              }}
            >
              <AnimatedElement animation={scene.animation} delay={stagger}>
                <p
                  style={{
                    ...captionStyle(theme),
                    backgroundColor: "rgba(0,0,0,0.7)",
                    padding: "16px 32px",
                    borderRadius: 8,
                  }}
                >
                  {scene.caption}
                </p>
              </AnimatedElement>
            </AbsoluteFill>
          )}
        </AbsoluteFill>
      </AbsoluteFill>
    </SceneTransition>
  );
};

function captionStyle(theme: { textSecondary: string; fontFamily: string }): React.CSSProperties {
  return {
    color: theme.textSecondary,
    fontSize: 28,
    fontFamily: theme.fontFamily,
    textAlign: "center" as const,
    margin: "16px 0",
  };
}
