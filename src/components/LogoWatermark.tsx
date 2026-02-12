import React from "react";
import { Img, staticFile, useCurrentFrame, interpolate } from "remotion";

export const LogoWatermark: React.FC<{
  position?: "top-right" | "top-left" | "bottom-right";
}> = ({ position = "top-right" }) => {
  const frame = useCurrentFrame();

  const fadeIn = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  const posStyles: React.CSSProperties =
    position === "top-right"
      ? { top: 24, right: 32 }
      : position === "top-left"
      ? { top: 24, left: 32 }
      : { bottom: 24, right: 32 };

  return (
    <div
      style={{
        position: "absolute",
        ...posStyles,
        zIndex: 100,
        opacity: fadeIn,
        width: 64,
        height: 64,
        borderRadius: 14,
        background: "#22388f",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 2px 12px rgba(34,56,143,0.35)",
      }}
    >
      <Img
        src={staticFile("logo.png")}
        style={{
          height: 48,
          width: "auto",
          objectFit: "contain",
        }}
      />
    </div>
  );
};
