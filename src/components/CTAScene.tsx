import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig, Img, staticFile } from "remotion";
import { fontFamily, colors } from "../styles";
import { DarkBackground } from "./DarkBackground";

/**
 * Final CTA scene - "Try TagDJ Today"
 */
export const CTAScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = spring({ frame, fps, config: { damping: 12, stiffness: 180 }, delay: 5 });
  const titleOpacity = interpolate(frame, [15, 30], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [15, 30], [30, 0], { extrapolateRight: "clamp" });
  const subOpacity = interpolate(frame, [30, 45], [0, 1], { extrapolateRight: "clamp" });
  const btnScale = spring({ frame, fps, config: { damping: 14, stiffness: 200 }, delay: 40 });
  const urlOpacity = interpolate(frame, [55, 70], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily,
      }}
    >
      <DarkBackground />

      {/* Logo with blue background */}
      <div
        style={{
          background: "#22388f",
          borderRadius: 20,
          padding: "10px 14px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${logoScale})`,
          marginBottom: 24,
          zIndex: 1,
        }}
      >
        <Img
          src={staticFile("logo.png")}
          style={{
            height: 80,
            width: "auto",
            objectFit: "contain",
          }}
        />
      </div>

      {/* Main CTA */}
      <div
        style={{
          fontSize: 56,
          fontWeight: 700,
          color: "#202223",
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          textAlign: "center",
          zIndex: 1,
          letterSpacing: -1,
        }}
      >
        Try TagDJ Today
      </div>

      {/* Subtitle */}
      <div
        style={{
          fontSize: 20,
          color: "#637381",
          opacity: subOpacity,
          marginTop: 14,
          textAlign: "center",
          zIndex: 1,
        }}
      >
        AI-powered product optimization for your Shopify store
      </div>

      {/* Button */}
      <div
        style={{
          marginTop: 36,
          background: "linear-gradient(135deg, #22388f, #f07c2c)",
          color: "#fff",
          padding: "16px 48px",
          borderRadius: 10,
          fontSize: 20,
          fontWeight: 600,
          transform: `scale(${btnScale})`,
          boxShadow: "0 6px 24px rgba(34,56,143,0.35)",
          zIndex: 1,
        }}
      >
        Get Started Free
      </div>

      {/* URL */}
      <div
        style={{
          marginTop: 22,
          fontSize: 16,
          color: "#637381",
          opacity: urlOpacity,
          letterSpacing: 0.5,
          zIndex: 1,
        }}
      >
        apps.shopify.com/tagdj
      </div>
    </AbsoluteFill>
  );
};
