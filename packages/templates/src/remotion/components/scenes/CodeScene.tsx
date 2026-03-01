import React from "react";
import { AbsoluteFill } from "remotion";
import type { CodeScene as CodeSceneType } from "@my-video/core";
import { useTheme } from "../../lib/theme";
import { AnimatedElement } from "../AnimatedElement";
import { Background } from "../Background";
import { SceneTransition } from "../SceneTransition";

interface Props {
  scene: CodeSceneType;
}

export const CodeScene: React.FC<Props> = ({ scene }) => {
  const theme = useTheme();
  const lines = scene.code.split("\n");
  const highlightSet = new Set(scene.highlightLines ?? []);
  const showLineNumbers = scene.showLineNumbers ?? true;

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
            padding: "60px 80px",
          }}
        >
          {scene.language && (
            <AnimatedElement animation={scene.animation} delay={0}>
              <div
                style={{
                  alignSelf: "flex-start",
                  color: theme.primary,
                  fontSize: 18,
                  fontFamily: "monospace",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: 2,
                  marginBottom: 12,
                }}
              >
                {scene.language}
              </div>
            </AnimatedElement>
          )}

          <AnimatedElement
            animation={scene.animation}
            delay={3}
            style={{ width: "100%", maxWidth: "100%" }}
          >
            <div
              style={{
                backgroundColor: theme.codeBg,
                borderRadius: 16,
                border: `1px solid ${theme.codeBorder}`,
                padding: "32px 0",
                overflow: "hidden",
                width: "100%",
              }}
            >
              {/* Window dots */}
              <div
                style={{
                  display: "flex",
                  gap: 8,
                  paddingLeft: 24,
                  paddingBottom: 20,
                  borderBottom: `1px solid ${theme.codeBorder}`,
                  marginBottom: 20,
                }}
              >
                <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#ff5f57" }} />
                <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#febc2e" }} />
                <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#28c840" }} />
              </div>

              {/* Code lines */}
              <div style={{ padding: "0 32px" }}>
                {lines.map((line, i) => {
                  const lineNum = i + 1;
                  const isHighlighted = highlightSet.has(lineNum);
                  return (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        backgroundColor: isHighlighted
                          ? `${theme.primary}18`
                          : "transparent",
                        borderLeft: isHighlighted
                          ? `3px solid ${theme.primary}`
                          : "3px solid transparent",
                        marginLeft: -32,
                        paddingLeft: 29,
                        marginRight: -32,
                        paddingRight: 32,
                        minHeight: 32,
                      }}
                    >
                      {showLineNumbers && (
                        <span
                          style={{
                            color: theme.textSecondary,
                            fontSize: 18,
                            fontFamily: "monospace",
                            width: 40,
                            textAlign: "right",
                            marginRight: 20,
                            userSelect: "none",
                            opacity: 0.5,
                          }}
                        >
                          {lineNum}
                        </span>
                      )}
                      <span
                        style={{
                          color: isHighlighted ? theme.text : theme.textSecondary,
                          fontSize: 22,
                          fontFamily: "monospace",
                          whiteSpace: "pre",
                          lineHeight: 1.6,
                        }}
                      >
                        {line || " "}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </AnimatedElement>
        </AbsoluteFill>
      </AbsoluteFill>
    </SceneTransition>
  );
};
