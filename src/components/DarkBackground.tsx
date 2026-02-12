import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";

export const DarkBackground: React.FC = () => {
  const frame = useCurrentFrame();

  const drift = interpolate(frame, [0, 600], [0, 12], {
    extrapolateRight: "extend",
  });

  return (
    <AbsoluteFill
      style={{
        background: "#f0f2f7",
      }}
    >
      {/* Blue - top left, large and bold */}
      <div
        style={{
          position: "absolute",
          top: `${-15 + drift * 0.2}%`,
          left: "-10%",
          width: 1300,
          height: 1300,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(34,56,143,0.55) 0%, rgba(34,56,143,0.30) 30%, rgba(34,56,143,0.08) 55%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* Orange - bottom right, large and bold */}
      <div
        style={{
          position: "absolute",
          bottom: `${-18 + drift * 0.15}%`,
          right: "-8%",
          width: 1200,
          height: 1200,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(240,124,44,0.50) 0%, rgba(240,124,44,0.25) 30%, rgba(240,124,44,0.06) 55%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* Blue secondary - center right */}
      <div
        style={{
          position: "absolute",
          top: "30%",
          right: "5%",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(34,56,143,0.20) 0%, rgba(34,56,143,0.06) 40%, transparent 65%)",
          filter: "blur(50px)",
        }}
      />

      {/* Orange secondary - top center */}
      <div
        style={{
          position: "absolute",
          top: "-5%",
          right: "25%",
          width: 550,
          height: 550,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(240,124,44,0.18) 0%, rgba(240,124,44,0.05) 40%, transparent 60%)",
          filter: "blur(50px)",
        }}
      />
    </AbsoluteFill>
  );
};
