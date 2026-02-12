import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { fontFamily, card as cardStyle, colors } from "../styles";

// Helper function to format numbers with commas
const formatNumber = (n: number): string => {
  return Math.round(n).toLocaleString("en-US");
};

// Color interpolation function for score
const getScoreColor = (score: number): string => {
  if (score <= 50) {
    // Red to yellow (ef4444 -> f59e0b)
    const t = score / 50;
    const r = Math.round(239 + (245 - 239) * t);
    const g = Math.round(68 + (158 - 68) * t);
    const b = Math.round(68 + (11 - 68) * t);
    return `rgb(${r},${g},${b})`;
  } else {
    // Yellow to green (f59e0b -> 22c55e)
    const t = (score - 50) / 50;
    const r = Math.round(245 + (34 - 245) * t);
    const g = Math.round(158 + (197 - 158) * t);
    const b = Math.round(11 + (94 - 11) * t);
    return `rgb(${r},${g},${b})`;
  }
};

// Checkmark SVG component
const CheckIcon: React.FC<{ visible: boolean }> = ({ visible }) => {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      style={{
        display: "inline-flex",
        marginLeft: 8,
        opacity: visible ? 1 : 0,
        transform: visible ? "scale(1)" : "scale(0)",
        transition: "opacity 0.3s, transform 0.3s ease",
      }}
    >
      <circle cx="9" cy="9" r="9" fill={colors.greenBg} />
      <path
        d="M5.5 9.5L7.5 11.5L12.5 6.5"
        stroke={colors.green}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

// Metric row component
const MetricRow: React.FC<{
  label: string;
  value: string;
  showCheck: boolean;
}> = ({ label, value, showCheck }) => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "8px 0",
        fontSize: 14,
      }}
    >
      <span style={{ color: colors.subdued }}>{label}</span>
      <span
        style={{
          fontWeight: 600,
          color: colors.text,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {value} / 5,702
        <CheckIcon visible={showCheck} />
      </span>
    </div>
  );
};

export const ReadinessFinaleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Animation timeline (270 frames = 9s at 30fps)
  // Frame 0-30: Card fades in, scale 0.95→1.0
  // Frame 30-60: Hold at initial values (23/100)
  // Frame 60-180: Score counts up 23→100, metrics animate, colors shift
  // Frame 180-210: Checkmarks appear, "Perfect Score!" badge pops in
  // Frame 210-240: Card gets a green glow/shadow pulse
  // Frame 240-270: Hold at 100/100

  // Card entrance animation (frames 0-30)
  const cardOpacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cardScale = interpolate(frame, [0, 30], [0.95, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Hold at initial values until frame 60
  // Then animate from frame 60 to 180 (120 frames of animation)
  const animationProgress = interpolate(frame, [60, 180], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Apply easing (cubic ease-out)
  const easedProgress = 1 - Math.pow(1 - animationProgress, 3);

  // Initial and target values
  const startScore = 35;
  const endScore = 100;
  const startDesc = 812;
  const endDesc = 5702;
  const startMeta = 228;
  const endMeta = 5702;
  const startSeo = 342;
  const endSeo = 5702;
  const startCat = 171;
  const endCat = 5702;

  // Interpolate values
  const currentScore = Math.round(
    startScore + (endScore - startScore) * easedProgress
  );
  const currentDesc = startDesc + (endDesc - startDesc) * easedProgress;
  const currentMeta = startMeta + (endMeta - startMeta) * easedProgress;
  const currentSeo = startSeo + (endSeo - startSeo) * easedProgress;
  const currentCat = startCat + (endCat - startCat) * easedProgress;

  // Calculate color based on current score
  const scoreColor = getScoreColor(currentScore);

  // Progress bar percentage
  const progressPercent = startScore + (endScore - startScore) * easedProgress;

  // Show checkmarks progressively (frames 180-210)
  const showCheckDesc = frame >= 180;
  const showCheckMeta = frame >= 190;
  const showCheckSeo = frame >= 200;
  const showCheckCat = frame >= 205;

  // Perfect badge animation (frames 180-210)
  const badgeProgress = spring({
    frame: frame - 180,
    fps,
    config: {
      damping: 10,
      stiffness: 200,
      mass: 0.5,
    },
  });

  const badgeVisible = frame >= 180;
  const badgeOpacity = badgeVisible ? badgeProgress : 0;
  const badgeScale = badgeVisible ? badgeProgress : 0;

  // Card glow effect (frames 210-240)
  const glowProgress = interpolate(frame, [210, 230, 240], [0, 1, 0.3], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const hasGlow = frame >= 210;
  const cardShadow = hasGlow
    ? `0 0 0 2px ${colors.green}, 0 0 ${20 * glowProgress}px rgba(34,197,94,${
        0.3 * glowProgress
      }), 0 1px 3px 0 rgba(63,63,68,0.15)`
    : cardStyle.boxShadow;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "transparent",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily,
      }}
    >
      <div
        style={{
          ...cardStyle,
          width: 720,
          padding: "28px 32px",
          opacity: cardOpacity,
          transform: `scale(${cardScale})`,
          boxShadow: cardShadow,
          transition: hasGlow ? "box-shadow 1s ease" : "none",
        }}
      >
        {/* Title */}
        <div
          style={{
            fontSize: 15,
            fontWeight: 600,
            color: colors.text,
            marginBottom: 12,
          }}
        >
          AI Readiness Score
        </div>

        {/* Score */}
        <div style={{ marginBottom: 14 }}>
          <span
            style={{
              fontSize: 42,
              fontWeight: 800,
              color: scoreColor,
              transition: "color 0.3s ease",
            }}
          >
            {currentScore}
          </span>
          <span
            style={{
              fontSize: 36,
              fontWeight: 600,
              color: "#b0b0b0",
            }}
          >
            /100
          </span>
          <span
            style={{
              display: "inline-block",
              background: colors.greenBg,
              color: colors.greenText,
              fontSize: 13,
              fontWeight: 600,
              padding: "4px 12px",
              borderRadius: 20,
              marginLeft: 12,
              opacity: badgeOpacity,
              transform: `scale(${badgeScale})`,
            }}
          >
            Perfect Score!
          </span>
        </div>

        {/* Progress bar */}
        <div
          style={{
            width: "100%",
            height: 10,
            background: "#e5e7eb",
            borderRadius: 5,
            overflow: "hidden",
            marginBottom: 20,
          }}
        >
          <div
            style={{
              height: "100%",
              borderRadius: 5,
              width: `${progressPercent}%`,
              background: scoreColor,
              transition: "width 0.05s linear, background-color 0.3s ease",
            }}
          />
        </div>

        {/* Separator */}
        <div
          style={{
            height: 1,
            background: "#e5e7eb",
            marginBottom: 16,
          }}
        />

        {/* Metric rows */}
        <MetricRow
          label="AI Descriptions"
          value={formatNumber(currentDesc)}
          showCheck={showCheckDesc}
        />
        <MetricRow
          label="AI Metafields"
          value={formatNumber(currentMeta)}
          showCheck={showCheckMeta}
        />
        <MetricRow
          label="AI SEO"
          value={formatNumber(currentSeo)}
          showCheck={showCheckSeo}
        />
        <MetricRow
          label="AI Categories"
          value={formatNumber(currentCat)}
          showCheck={showCheckCat}
        />
      </div>
    </AbsoluteFill>
  );
};
