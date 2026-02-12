import { useCurrentFrame, interpolate } from "remotion";
import { fontFamily } from "../styles";

/**
 * Persistent bottom bar showing feature context during UI demos.
 * Shows a label like "AI Descriptions" with accent color strip.
 */
export const BottomBar: React.FC<{
  label: string;
  description: string;
  accentColor: string;
  step?: string;
}> = ({ label, description, accentColor, step }) => {
  const frame = useCurrentFrame();

  const slideUp = interpolate(frame, [0, 15], [80, 0], { extrapolateRight: "clamp" });
  const opacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: "clamp" });

  return (
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: 80,
        background: "rgba(255,255,255,0.95)",
        backdropFilter: "blur(10px)",
        borderTop: "1px solid #e1e3e5",
        display: "flex",
        alignItems: "center",
        padding: "0 48px",
        gap: 20,
        fontFamily,
        opacity,
        transform: `translateY(${slideUp}px)`,
      }}
    >
      {/* Accent strip */}
      <div
        style={{
          width: 4,
          height: 40,
          borderRadius: 2,
          background: accentColor,
        }}
      />

      {/* Label */}
      <div>
        <div style={{ fontSize: 16, fontWeight: 700, color: "#202223" }}>
          {label}
        </div>
        <div style={{ fontSize: 13, color: "#637381", marginTop: 2 }}>
          {description}
        </div>
      </div>

      {/* Step indicator */}
      {step && (
        <div
          style={{
            marginLeft: "auto",
            background: `${accentColor}15`,
            color: accentColor,
            padding: "6px 16px",
            borderRadius: 20,
            fontSize: 13,
            fontWeight: 600,
          }}
        >
          {step}
        </div>
      )}
    </div>
  );
};
