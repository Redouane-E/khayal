import React from "react";
import { AbsoluteFill, Img } from "remotion";
import type { Background as BackgroundType } from "@my-video/core";
import { useTheme } from "../lib/theme";

interface BackgroundProps {
  background?: BackgroundType;
}

export const Background: React.FC<BackgroundProps> = ({ background }) => {
  const theme = useTheme();

  if (!background) {
    return (
      <AbsoluteFill style={{ backgroundColor: theme.bg }} />
    );
  }

  switch (background.type) {
    case "solid":
      return (
        <AbsoluteFill style={{ backgroundColor: background.color }} />
      );

    case "gradient": {
      const angle = background.angle ?? 135;
      const stops = background.colors.join(", ");
      return (
        <AbsoluteFill
          style={{
            background: `linear-gradient(${angle}deg, ${stops})`,
          }}
        />
      );
    }

    case "image": {
      const opacity = background.opacity ?? 0.3;
      return (
        <AbsoluteFill>
          <AbsoluteFill style={{ backgroundColor: theme.bg }} />
          <AbsoluteFill style={{ opacity }}>
            <Img
              src={background.imageUrl}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </AbsoluteFill>
        </AbsoluteFill>
      );
    }

    default:
      return <AbsoluteFill style={{ backgroundColor: theme.bg }} />;
  }
};
