import React from "react";
import { useCurrentFrame, interpolate, Easing } from "remotion";

/**
 * Camera zoom/pan wrapper. Smoothly zooms into a specific area of the content.
 *
 * Usage:
 * <CameraZoom
 *   keyframes={[
 *     { frame: 0, scale: 1, x: 0, y: 0 },
 *     { frame: 60, scale: 1.5, x: -200, y: -100 },
 *     { frame: 120, scale: 1, x: 0, y: 0 },
 *   ]}
 * >
 *   <YourUIScene />
 * </CameraZoom>
 */
type CameraKeyframe = {
  frame: number;
  scale: number;
  x: number;
  y: number;
};

export const CameraZoom: React.FC<{
  keyframes: CameraKeyframe[];
  children: React.ReactNode;
}> = ({ keyframes, children }) => {
  const frame = useCurrentFrame();

  const frames = keyframes.map((k) => k.frame);
  const scales = keyframes.map((k) => k.scale);
  const xs = keyframes.map((k) => k.x);
  const ys = keyframes.map((k) => k.y);

  const scale = interpolate(frame, frames, scales, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });

  const translateX = interpolate(frame, frames, xs, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });

  const translateY = interpolate(frame, frames, ys, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        transform: `scale(${scale}) translate(${translateX}px, ${translateY}px)`,
        transformOrigin: "center center",
      }}
    >
      {children}
    </div>
  );
};
