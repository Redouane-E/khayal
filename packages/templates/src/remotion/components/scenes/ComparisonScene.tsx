import React from "react";
import { AbsoluteFill } from "remotion";
import type { ComparisonScene as ComparisonSceneType } from "@my-video/core";
import { useTheme } from "../../lib/theme";
import { AnimatedElement } from "../AnimatedElement";
import { Background } from "../Background";
import { SceneTransition } from "../SceneTransition";

interface Props {
  scene: ComparisonSceneType;
}

export const ComparisonScene: React.FC<Props> = ({ scene }) => {
  const theme = useTheme();
  const stagger = scene.animation?.staggerMs
    ? Math.round((scene.animation.staggerMs / 1000) * 30)
    : 4;

  const leftColor = scene.left.color ?? theme.primary;
  const rightColor = scene.right.color ?? theme.secondary;

  return (
    <SceneTransition transition={scene.transition}>
      <AbsoluteFill>
        <Background background={scene.background} />
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "stretch",
            padding: "80px 80px",
            gap: 40,
          }}
        >
          {/* Left side */}
          <AnimatedElement
            animation={scene.animation}
            delay={0}
            style={{ flex: 1, display: "flex", flexDirection: "column" }}
          >
            <div
              style={{
                flex: 1,
                backgroundColor: `${theme.surface}cc`,
                borderRadius: 16,
                padding: "40px 36px",
                borderTop: `4px solid ${leftColor}`,
                display: "flex",
                flexDirection: "column",
              }}
            >
              <h3
                style={{
                  color: leftColor,
                  fontSize: 36,
                  fontWeight: 700,
                  fontFamily: theme.fontFamily,
                  margin: 0,
                  marginBottom: 28,
                }}
              >
                {scene.left.label}
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {scene.left.items.map((item, i) => (
                  <AnimatedElement
                    key={i}
                    animation={scene.animation}
                    delay={(i + 1) * stagger}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                      }}
                    >
                      <div
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: "50%",
                          backgroundColor: leftColor,
                          flexShrink: 0,
                        }}
                      />
                      <span
                        style={{
                          color: theme.text,
                          fontSize: 24,
                          fontFamily: theme.fontFamily,
                          lineHeight: 1.4,
                        }}
                      >
                        {item}
                      </span>
                    </div>
                  </AnimatedElement>
                ))}
              </div>
            </div>
          </AnimatedElement>

          {/* Divider */}
          <div
            style={{
              width: 2,
              backgroundColor: theme.codeBorder,
              alignSelf: "center",
              height: "60%",
            }}
          />

          {/* Right side */}
          <AnimatedElement
            animation={scene.animation}
            delay={stagger}
            style={{ flex: 1, display: "flex", flexDirection: "column" }}
          >
            <div
              style={{
                flex: 1,
                backgroundColor: `${theme.surface}cc`,
                borderRadius: 16,
                padding: "40px 36px",
                borderTop: `4px solid ${rightColor}`,
                display: "flex",
                flexDirection: "column",
              }}
            >
              <h3
                style={{
                  color: rightColor,
                  fontSize: 36,
                  fontWeight: 700,
                  fontFamily: theme.fontFamily,
                  margin: 0,
                  marginBottom: 28,
                }}
              >
                {scene.right.label}
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {scene.right.items.map((item, i) => (
                  <AnimatedElement
                    key={i}
                    animation={scene.animation}
                    delay={(i + 2) * stagger}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                      }}
                    >
                      <div
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: "50%",
                          backgroundColor: rightColor,
                          flexShrink: 0,
                        }}
                      />
                      <span
                        style={{
                          color: theme.text,
                          fontSize: 24,
                          fontFamily: theme.fontFamily,
                          lineHeight: 1.4,
                        }}
                      >
                        {item}
                      </span>
                    </div>
                  </AnimatedElement>
                ))}
              </div>
            </div>
          </AnimatedElement>
        </AbsoluteFill>
      </AbsoluteFill>
    </SceneTransition>
  );
};
