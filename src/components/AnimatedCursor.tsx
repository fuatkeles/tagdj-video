import React from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";

/**
 * Animated cursor that moves to a target and clicks.
 * Shows a ripple effect on click.
 */
export const AnimatedCursor: React.FC<{
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
  moveStartFrame?: number;
  moveDuration?: number;
  clickFrame?: number;
}> = ({
  startX,
  startY,
  targetX,
  targetY,
  moveStartFrame = 20,
  moveDuration = 25,
  clickFrame = 50,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Cursor movement with spring
  const moveProgress = interpolate(
    frame,
    [moveStartFrame, moveStartFrame + moveDuration],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Ease out cubic for natural movement
  const eased = 1 - Math.pow(1 - moveProgress, 3);

  const cursorX = startX + (targetX - startX) * eased;
  const cursorY = startY + (targetY - startY) * eased;

  // Click animation
  const isClicking =
    frame >= clickFrame && frame <= clickFrame + 6;
  const clickScale = isClicking
    ? interpolate(frame, [clickFrame, clickFrame + 3, clickFrame + 6], [1, 0.85, 1], {
        extrapolateRight: "clamp",
      })
    : 1;

  // Ripple
  const rippleFrame = frame - clickFrame;
  const showRipple = rippleFrame >= 0 && rippleFrame <= 20;
  const rippleSize = showRipple
    ? interpolate(rippleFrame, [0, 20], [0, 50])
    : 0;
  const rippleOpacity = showRipple
    ? interpolate(rippleFrame, [0, 20], [0.5, 0])
    : 0;

  // Only show after a few frames
  const cursorOpacity = interpolate(frame, [5, 12], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: cursorX,
        top: cursorY,
        zIndex: 999,
        pointerEvents: "none",
        opacity: cursorOpacity,
      }}
    >
      {/* Ripple */}
      {showRipple && (
        <div
          style={{
            position: "absolute",
            left: -rippleSize / 2 + 4,
            top: -rippleSize / 2 + 4,
            width: rippleSize,
            height: rippleSize,
            borderRadius: "50%",
            border: "2px solid rgba(92,106,196,0.6)",
            background: `rgba(92,106,196,${rippleOpacity * 0.3})`,
            opacity: rippleOpacity,
          }}
        />
      )}

      {/* Cursor SVG */}
      <svg
        width="24"
        height="28"
        viewBox="0 0 24 28"
        fill="none"
        style={{ transform: `scale(${clickScale})`, transformOrigin: "top left" }}
      >
        <path
          d="M5.5 1L5.5 19.5L9.5 15.5L13.5 23L16.5 21.5L12.5 13.5L18 12.5L5.5 1Z"
          fill="white"
          stroke="black"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
