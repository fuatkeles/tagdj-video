import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { fontFamily } from "../styles";

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();

  // Delayed start + slower fade for dramatic entrance
  const fadeIn = interpolate(frame, [15, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scale = interpolate(frame, [15, 45], [0.85, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const slideY = interpolate(frame, [15, 45], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const fadeOut = interpolate(frame, [115, 130], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const opacity = fadeIn * fadeOut;

  // "manually?" word slides in with bigger delay
  const manuallyOpacity = interpolate(frame, [35, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const manuallyY = interpolate(frame, [35, 60], [25, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          fontFamily,
          textAlign: "center",
          opacity,
          transform: `scale(${scale}) translateY(${slideY}px)`,
          maxWidth: "80%",
        }}
      >
        <div
          style={{
            fontSize: 48,
            fontWeight: 600,
            color: "#202223",
            letterSpacing: -0.5,
            lineHeight: 1.3,
          }}
        >
          Still editing products
        </div>
        <div
          style={{
            fontSize: 54,
            fontWeight: 800,
            color: "#f07c2c",
            letterSpacing: -0.5,
            marginTop: 4,
            opacity: manuallyOpacity,
            transform: `translateY(${manuallyY}px)`,
          }}
        >
          manually?
        </div>
      </div>
    </AbsoluteFill>
  );
};
