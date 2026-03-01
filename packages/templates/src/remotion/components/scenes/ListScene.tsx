import React from "react";
import { AbsoluteFill } from "remotion";
import type { ListScene as ListSceneType } from "@my-video/core";
import { useTheme } from "../../lib/theme";
import { AnimatedElement } from "../AnimatedElement";
import { Background } from "../Background";
import { SceneTransition } from "../SceneTransition";

interface Props {
  scene: ListSceneType;
}

export const ListScene: React.FC<Props> = ({ scene }) => {
  const theme = useTheme();
  const staggerFrames = scene.animation?.staggerMs
    ? Math.round((scene.animation.staggerMs / 1000) * 30)
    : 4;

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
          {scene.heading && (
            <AnimatedElement animation={scene.animation} delay={0}>
              <h2
                style={{
                  color: theme.text,
                  fontSize: 48,
                  fontWeight: 700,
                  fontFamily: theme.fontFamily,
                  margin: 0,
                  marginBottom: 40,
                }}
              >
                {scene.heading}
              </h2>
            </AnimatedElement>
          )}

          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {scene.items.map((item, i) => (
              <AnimatedElement
                key={i}
                animation={scene.animation}
                delay={(i + 1) * staggerFrames}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 20,
                    backgroundColor: `${theme.surface}cc`,
                    borderRadius: 12,
                    padding: "20px 28px",
                    borderLeft: `4px solid ${theme.primary}`,
                  }}
                >
                  <span style={{ fontSize: 28, flexShrink: 0 }}>
                    {item.icon ??
                      (scene.ordered ? `${i + 1}.` : "•")}
                  </span>
                  <span
                    style={{
                      color: theme.text,
                      fontSize: 28,
                      fontFamily: theme.fontFamily,
                      lineHeight: 1.4,
                    }}
                  >
                    {item.text}
                  </span>
                </div>
              </AnimatedElement>
            ))}
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    </SceneTransition>
  );
};
