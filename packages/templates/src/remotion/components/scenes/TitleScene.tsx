import React from "react";
import { AbsoluteFill } from "remotion";
import type { TitleScene as TitleSceneType } from "@my-video/core";
import { useTheme } from "../../lib/theme";
import { AnimatedElement } from "../AnimatedElement";
import { Background } from "../Background";
import { SceneTransition } from "../SceneTransition";

interface Props {
  scene: TitleSceneType;
}

export const TitleScene: React.FC<Props> = ({ scene }) => {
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
            alignItems: "center",
            padding: "80px",
          }}
        >
          <AnimatedElement animation={scene.animation} delay={0}>
            <h1
              style={{
                color: theme.text,
                fontSize: 72,
                fontWeight: 800,
                fontFamily: theme.fontFamily,
                textAlign: "center",
                margin: 0,
                lineHeight: 1.1,
              }}
            >
              {scene.title}
            </h1>
          </AnimatedElement>

          {scene.subtitle && (
            <AnimatedElement animation={scene.animation} delay={stagger}>
              <p
                style={{
                  color: theme.primary,
                  fontSize: 36,
                  fontWeight: 400,
                  fontFamily: theme.fontFamily,
                  textAlign: "center",
                  marginTop: 24,
                }}
              >
                {scene.subtitle}
              </p>
            </AnimatedElement>
          )}
        </AbsoluteFill>
      </AbsoluteFill>
    </SceneTransition>
  );
};
