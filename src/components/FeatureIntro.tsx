import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { fontFamily } from "../styles";

/**
 * Feature intro overlay - shows a title + subtitle before each feature demo.
 * Appears with spring animation, holds, then slides away.
 */
export const FeatureIntro: React.FC<{
  icon: string;
  title: string;
  subtitle: string;
  accentColor?: string;
  gradient?: [string, string];
}> = ({ icon, title, subtitle, accentColor = "#5c6ac4", gradient }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bg1 = gradient ? gradient[0] : accentColor;
  const bg2 = gradient ? gradient[1] : accentColor;

  // Icon pops in
  const iconScale = spring({ frame, fps, config: { damping: 12, stiffness: 200 }, delay: 5 });

  // Title slides in from bottom
  const titleY = interpolate(frame, [8, 22], [40, 0], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [8, 18], [0, 1], { extrapolateRight: "clamp" });

  // Subtitle fades in
  const subOpacity = interpolate(frame, [20, 32], [0, 1], { extrapolateRight: "clamp" });
  const subY = interpolate(frame, [20, 32], [20, 0], { extrapolateRight: "clamp" });

  // Accent line grows
  const lineWidth = interpolate(frame, [15, 35], [0, 120], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(135deg, ${bg1}08 0%, ${bg2}12 100%)`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily,
      }}
    >
      {/* Icon */}
      <div
        style={{
          fontSize: 56,
          marginBottom: 16,
          transform: `scale(${iconScale})`,
        }}
      >
        {icon}
      </div>

      {/* Title */}
      <div
        style={{
          fontSize: 48,
          fontWeight: 700,
          color: "#202223",
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          textAlign: "center",
          lineHeight: 1.2,
        }}
      >
        {title}
      </div>

      {/* Accent line */}
      <div
        style={{
          width: lineWidth,
          height: 4,
          borderRadius: 2,
          background: `linear-gradient(90deg, ${bg1}, ${bg2})`,
          margin: "16px 0",
        }}
      />

      {/* Subtitle */}
      <div
        style={{
          fontSize: 22,
          fontWeight: 500,
          color: "#637381",
          opacity: subOpacity,
          transform: `translateY(${subY}px)`,
          textAlign: "center",
          maxWidth: 700,
          lineHeight: 1.5,
        }}
      >
        {subtitle}
      </div>
    </AbsoluteFill>
  );
};
