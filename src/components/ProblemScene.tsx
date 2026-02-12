import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { fontFamily, card as cardStyle } from "../styles";

export const ProblemScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stats = [
    { number: "5,702", label: "Products in your store", color: "#202223", delay: 8 },
    { number: "0%", label: "Descriptions filled", color: "#ef4444", delay: 20 },
    { number: "0%", label: "Metafields filled", color: "#ef4444", delay: 32 },
    { number: "0%", label: "SEO optimized", color: "#ef4444", delay: 44 },
  ];

  const qOpacity = interpolate(frame, [60, 75], [0, 1], { extrapolateRight: "clamp" });
  const qY = interpolate(frame, [60, 75], [15, 0], { extrapolateRight: "clamp" });

  const answerOpacity = interpolate(frame, [75, 90], [0, 1], { extrapolateRight: "clamp" });
  const answerY = interpolate(frame, [75, 90], [15, 0], { extrapolateRight: "clamp" });

  const fadeOut = interpolate(frame, [160, 175], [1, 0], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily,
        opacity: fadeOut,
      }}
    >
      {/* Stats in cards */}
      <div style={{ display: "flex", gap: 20, marginBottom: 40 }}>
        {stats.map((stat, i) => {
          const scale = spring({
            frame,
            fps,
            config: { damping: 14, stiffness: 200 },
            delay: stat.delay,
          });

          return (
            <div
              key={i}
              style={{
                ...cardStyle,
                padding: "20px 28px",
                textAlign: "center",
                transform: `scale(${scale})`,
                minWidth: 160,
              }}
            >
              <div
                style={{
                  fontSize: 44,
                  fontWeight: 800,
                  color: stat.color,
                  letterSpacing: -1,
                }}
              >
                {stat.number}
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: "#637381",
                  marginTop: 6,
                  fontWeight: 500,
                }}
              >
                {stat.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* Question */}
      <div
        style={{
          fontSize: 24,
          fontWeight: 500,
          color: "#637381",
          opacity: qOpacity,
          transform: `translateY(${qY}px)`,
          letterSpacing: -0.3,
        }}
      >
        How long would this take manually?
      </div>

      {/* Answer - gradient text for impact */}
      <div
        style={{
          fontSize: 40,
          fontWeight: 800,
          background: "linear-gradient(135deg, #ef4444, #f07c2c)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          opacity: answerOpacity,
          transform: `translateY(${answerY}px)`,
          marginTop: 8,
          letterSpacing: -0.5,
        }}
      >
        Hundreds of hours.
      </div>
    </AbsoluteFill>
  );
};
