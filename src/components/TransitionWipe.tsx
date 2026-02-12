import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";

/**
 * A smooth wipe transition overlay. Place at the boundary between scenes.
 * First half: wipe covers screen. Second half: wipe reveals next scene.
 */
export const TransitionWipe: React.FC<{
  color?: string;
  direction?: "left" | "right" | "up";
}> = ({ color = "#5c6ac4", direction = "right" }) => {
  const frame = useCurrentFrame();

  // 20 frames total: 10 in, 10 out
  const coverProgress = interpolate(frame, [0, 10], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const revealProgress = interpolate(frame, [10, 20], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  let clipPath: string;
  if (direction === "right") {
    clipPath =
      frame <= 10
        ? `inset(0 ${100 - coverProgress}% 0 0)`
        : `inset(0 0 0 ${revealProgress}%)`;
  } else if (direction === "left") {
    clipPath =
      frame <= 10
        ? `inset(0 0 0 ${100 - coverProgress}%)`
        : `inset(0 ${revealProgress}% 0 0)`;
  } else {
    clipPath =
      frame <= 10
        ? `inset(${100 - coverProgress}% 0 0 0)`
        : `inset(0 0 ${revealProgress}% 0)`;
  }

  return (
    <AbsoluteFill
      style={{
        backgroundColor: color,
        clipPath,
        zIndex: 100,
      }}
    />
  );
};
