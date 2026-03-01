import React from "react";
import { AbsoluteFill } from "remotion";
import type { QuoteScene as QuoteSceneType } from "@my-video/core";
import { useTheme } from "../../lib/theme";
import { AnimatedElement } from "../AnimatedElement";
import { Background } from "../Background";
import { SceneTransition } from "../SceneTransition";

interface Props {
  scene: QuoteSceneType;
}

export const QuoteScene: React.FC<Props> = ({ scene }) => {
  const theme = useTheme();
  const stagger = scene.animation?.staggerMs
    ? Math.round((scene.animation.staggerMs / 1000) * 30)
    : 8;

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
            padding: "80px 120px",
          }}
        >
          <AnimatedElement animation={scene.animation} delay={0}>
            <div
              style={{
                fontSize: 120,
                color: theme.primary,
                opacity: 0.3,
                fontFamily: "Georgia, serif",
                lineHeight: 0.5,
                marginBottom: 20,
              }}
            >
              "
            </div>
          </AnimatedElement>

          <AnimatedElement animation={scene.animation} delay={3}>
            <p
              style={{
                color: theme.text,
                fontSize: 40,
                fontWeight: 500,
                fontFamily: theme.fontFamily,
                textAlign: "center",
                lineHeight: 1.5,
                fontStyle: "italic",
                maxWidth: "90%",
                margin: "0 auto",
              }}
            >
              {scene.quote}
            </p>
          </AnimatedElement>

          {scene.attribution && (
            <AnimatedElement animation={scene.animation} delay={stagger}>
              <p
                style={{
                  color: theme.primary,
                  fontSize: 28,
                  fontWeight: 600,
                  fontFamily: theme.fontFamily,
                  textAlign: "center",
                  marginTop: 32,
                }}
              >
                — {scene.attribution}
              </p>
            </AnimatedElement>
          )}
        </AbsoluteFill>
      </AbsoluteFill>
    </SceneTransition>
  );
};
