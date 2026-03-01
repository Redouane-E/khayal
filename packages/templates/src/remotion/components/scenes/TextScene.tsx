import React from "react";
import { AbsoluteFill } from "remotion";
import type { TextScene as TextSceneType } from "@my-video/core";
import { useTheme } from "../../lib/theme";
import { AnimatedElement } from "../AnimatedElement";
import { Background } from "../Background";
import { SceneTransition } from "../SceneTransition";

interface Props {
  scene: TextSceneType;
}

export const TextScene: React.FC<Props> = ({ scene }) => {
  const theme = useTheme();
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
            padding: "80px 120px",
          }}
        >
          <AnimatedElement animation={scene.animation} delay={0}>
            <h2
              style={{
                color: theme.text,
                fontSize: 56,
                fontWeight: 700,
                fontFamily: theme.fontFamily,
                margin: 0,
                lineHeight: 1.2,
                borderLeft: `6px solid ${theme.primary}`,
                paddingLeft: 32,
              }}
            >
              {scene.heading}
            </h2>
          </AnimatedElement>

          <AnimatedElement animation={scene.animation} delay={stagger}>
            <p
              style={{
                color: theme.textSecondary,
                fontSize: 32,
                fontWeight: 400,
                fontFamily: theme.fontFamily,
                lineHeight: 1.6,
                marginTop: 40,
                maxWidth: "85%",
              }}
            >
              {scene.body}
            </p>
          </AnimatedElement>
        </AbsoluteFill>
      </AbsoluteFill>
    </SceneTransition>
  );
};
