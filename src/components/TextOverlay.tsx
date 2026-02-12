import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { fontFamily } from "../styles";

/**
 * In-scene text overlay with stylish typography.
 * Appears in empty areas within the scene, not as a bottom bar.
 */
export const TextOverlay: React.FC<{
  text: string;
  position?:
    | "top-left"
    | "top-center"
    | "top-right"
    | "left-center"
    | "right-center"
    | "bottom-center"
    | "center";
  startFrame?: number;
  endFrame?: number;
  color?: string;
  size?: number;
  maxWidth?: number;
}> = ({
  text,
  position = "top-left",
  startFrame = 0,
  endFrame = 999,
  color = "#202223",
  size = 26,
  maxWidth = 480,
}) => {
  const frame = useCurrentFrame();

  if (frame < startFrame || frame > endFrame) return null;

  const relFrame = frame - startFrame;
  const endRelFrame = endFrame - startFrame;

  // Fade in
  const fadeIn = interpolate(relFrame, [0, 18], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Fade out near end
  const fadeOut = interpolate(
    relFrame,
    [endRelFrame - 18, endRelFrame],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const opacity = Math.min(fadeIn, fadeOut);

  const slideY = interpolate(relFrame, [0, 18], [12, 0], {
    extrapolateRight: "clamp",
  });

  const posStyles: React.CSSProperties = (() => {
    switch (position) {
      case "top-left":
        return {
          top: 40,
          left: 56,
          transform: `translateY(${slideY}px)`,
        };
      case "top-center":
        return {
          top: 40,
          left: "50%",
          transform: `translateX(-50%) translateY(${slideY}px)`,
        };
      case "top-right":
        return {
          top: 40,
          right: 56,
          transform: `translateY(${slideY}px)`,
          textAlign: "right" as const,
        };
      case "left-center":
        return {
          top: "50%",
          left: 56,
          transform: `translateY(calc(-50% + ${slideY}px))`,
        };
      case "right-center":
        return {
          top: "50%",
          right: 56,
          transform: `translateY(calc(-50% + ${slideY}px))`,
          textAlign: "right" as const,
        };
      case "bottom-center":
        return {
          bottom: 48,
          left: "50%",
          transform: `translateX(-50%) translateY(${slideY}px)`,
        };
      case "center":
        return {
          top: "50%",
          left: "50%",
          transform: `translate(-50%, -50%) translateY(${slideY}px)`,
          textAlign: "center" as const,
        };
      default:
        return {
          top: 40,
          left: 56,
          transform: `translateY(${slideY}px)`,
        };
    }
  })();

  return (
    <div
      style={{
        position: "absolute",
        ...posStyles,
        opacity,
        zIndex: 50,
        fontFamily,
        fontSize: size,
        fontWeight: 500,
        color,
        maxWidth,
        lineHeight: 1.4,
        letterSpacing: -0.3,
      }}
    >
      {text}
    </div>
  );
};
