import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { fontFamily, card as cardStyle, colors } from "../styles";

interface DonutChartProps {
  percentage: number;
  centerText: string;
  color: string;
  delay: number;
}

const DonutChart: React.FC<DonutChartProps> = ({
  percentage,
  centerText,
  color,
  delay,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: {
      damping: 100,
    },
  });

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress * percentage * circumference) / 100;

  const animatedNumber = interpolate(
    frame,
    [delay, delay + 30],
    [0, percentage],
    {
      extrapolateRight: "clamp",
    }
  );

  return (
    <div style={{ position: "relative", width: 140, height: 140, margin: "0 auto 16px" }}>
      <svg
        viewBox="0 0 140 140"
        style={{ width: 140, height: 140, transform: "rotate(-90deg)" }}
      >
        <circle
          cx="70"
          cy="70"
          r={radius}
          fill="none"
          stroke="#e1e3e5"
          strokeWidth="18"
        />
        <circle
          cx="70"
          cy="70"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="18"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          fontSize: 22,
          fontWeight: 700,
          color: colors.text,
        }}
      >
        {centerText.includes("%")
          ? `${Math.round(animatedNumber)}%`
          : centerText}
      </div>
    </div>
  );
};

interface MultiSegmentDonutProps {
  segments: Array<{ percentage: number; color: string }>;
  centerText: string;
  delay: number;
}

const MultiSegmentDonut: React.FC<MultiSegmentDonutProps> = ({
  segments,
  centerText,
  delay,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: {
      damping: 100,
    },
  });

  const radius = 52;
  const circumference = 2 * Math.PI * radius;

  let currentOffset = 0;
  const circles = segments.map((segment, index) => {
    const segmentLength = (segment.percentage * circumference) / 100;
    const offset = circumference - currentOffset - progress * segmentLength;
    currentOffset += segmentLength;

    return (
      <circle
        key={index}
        cx="70"
        cy="70"
        r={radius}
        fill="none"
        stroke={segment.color}
        strokeWidth="18"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
      />
    );
  });

  const animatedNumber = interpolate(
    frame,
    [delay, delay + 30],
    [0, parseFloat(centerText)],
    {
      extrapolateRight: "clamp",
    }
  );

  return (
    <div style={{ position: "relative", width: 140, height: 140, margin: "0 auto 16px" }}>
      <svg
        viewBox="0 0 140 140"
        style={{ width: 140, height: 140, transform: "rotate(-90deg)" }}
      >
        <circle
          cx="70"
          cy="70"
          r={radius}
          fill="none"
          stroke="#e1e3e5"
          strokeWidth="18"
        />
        {circles}
      </svg>
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          fontSize: 22,
          fontWeight: 700,
          color: colors.text,
        }}
      >
        {centerText.includes("%")
          ? `${Math.round(animatedNumber)}%`
          : centerText}
      </div>
    </div>
  );
};

export const DashboardScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const createRowAnimation = (rowIndex: number) => {
    const delay = rowIndex * 15;
    const progress = spring({
      frame: frame - delay,
      fps,
      config: {
        damping: 100,
      },
    });

    const opacity = interpolate(progress, [0, 1], [0, 1]);
    const translateY = interpolate(progress, [0, 1], [30, 0]);

    return {
      opacity,
      transform: `translateY(${translateY}px)`,
    };
  };

  const countUp = (target: number, delay: number) => {
    return Math.round(
      interpolate(frame, [delay, delay + 30], [0, target], {
        extrapolateRight: "clamp",
      })
    );
  };

  const formatNumber = (num: number) => {
    return num.toLocaleString("en-US");
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "transparent",
        fontFamily,
        color: colors.text,
        padding: "32px 48px",
      }}
    >
      {/* Header Row */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 24,
          ...createRowAnimation(0),
        }}
      >
        <h1 style={{ fontSize: 26, fontWeight: 700, margin: 0 }}>Dashboard</h1>
        <button
          style={{
            border: "1px solid #babec3",
            background: "#ffffff",
            borderRadius: 8,
            padding: "8px 16px",
            fontSize: 14,
            fontWeight: 500,
            color: colors.text,
            fontFamily,
            cursor: "pointer",
          }}
        >
          Take a Tour
        </button>
      </div>

      {/* Row 1: Credits + Readiness */}
      <div
        style={{
          display: "flex",
          gap: 20,
          marginBottom: 20,
          ...createRowAnimation(1),
        }}
      >
        {/* Available Credits Card */}
        <div style={{ ...cardStyle, flex: 1 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              marginBottom: 12,
            }}
          >
            <span
              style={{
                fontSize: 14,
                fontWeight: 600,
                color: colors.subdued,
                textTransform: "uppercase",
                letterSpacing: 0.5,
              }}
            >
              Available Credits
            </span>
            <button
              style={{
                border: "1px solid #babec3",
                background: "#ffffff",
                borderRadius: 8,
                padding: "6px 12px",
                fontSize: 13,
                fontWeight: 500,
                color: colors.text,
                fontFamily,
                cursor: "pointer",
              }}
            >
              Buy Credits
            </button>
          </div>
          <div style={{ fontSize: 40, fontWeight: 700, lineHeight: 1.1 }}>
            {countUp(650, 15)}
          </div>
          <div style={{ fontSize: 14, color: colors.subdued, marginBottom: 4 }}>
            credits
          </div>
          <div style={{ fontSize: 13, color: colors.subdued }}>
            Plan: <strong style={{ color: colors.text }}>Pro</strong>
          </div>
        </div>

        {/* AI Readiness Score Card */}
        <div style={{ ...cardStyle, flex: 1 }}>
          <div style={{ marginBottom: 8 }}>
            <span
              style={{
                fontSize: 14,
                fontWeight: 600,
                color: colors.subdued,
                textTransform: "uppercase",
                letterSpacing: 0.5,
                display: "block",
                marginBottom: 8,
              }}
            >
              AI Readiness Score
            </span>
            <div style={{ fontSize: 40, fontWeight: 700, color: colors.red, lineHeight: 1.1 }}>
              {countUp(35, 15)}/100
            </div>
          </div>
          <div
            style={{
              width: "100%",
              height: 8,
              background: "#e1e3e5",
              borderRadius: 4,
              overflow: "hidden",
              marginBottom: 16,
            }}
          >
            <div
              style={{
                height: "100%",
                background: colors.red,
                borderRadius: 4,
                width: `${interpolate(frame, [30, 50], [0, 35], {
                  extrapolateRight: "clamp",
                })}%`,
              }}
            />
          </div>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            <li
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 13,
                color: colors.subdued,
                padding: "5px 0",
                borderBottom: "1px solid #f1f2f3",
              }}
            >
              AI Descriptions
              <span style={{ fontWeight: 600, color: colors.text }}>
                812 / 5,702
              </span>
            </li>
            <li
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 13,
                color: colors.subdued,
                padding: "5px 0",
                borderBottom: "1px solid #f1f2f3",
              }}
            >
              AI Metafields
              <span style={{ fontWeight: 600, color: colors.text }}>
                228 / 5,702
              </span>
            </li>
            <li
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 13,
                color: colors.subdued,
                padding: "5px 0",
                borderBottom: "1px solid #f1f2f3",
              }}
            >
              AI SEO
              <span style={{ fontWeight: 600, color: colors.text }}>
                342 / 5,702
              </span>
            </li>
            <li
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 13,
                color: colors.subdued,
                padding: "5px 0",
              }}
            >
              AI Categories
              <span style={{ fontWeight: 600, color: colors.text }}>
                171 / 5,702
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Row 2: Stats Cards */}
      <div
        style={{
          display: "flex",
          gap: 20,
          marginBottom: 20,
          ...createRowAnimation(2),
        }}
      >
        {/* Total Products */}
        <div style={{ ...cardStyle, flex: 1 }}>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 8,
              background: "#f3f0ff",
              color: "#5c6ac4",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 12,
            }}
          >
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none"><rect x="3" y="2" width="14" height="16" rx="2" stroke="#5c6ac4" strokeWidth="1.5" fill="none"/><line x1="6" y1="6" x2="14" y2="6" stroke="#5c6ac4" strokeWidth="1.2"/><line x1="6" y1="10" x2="14" y2="10" stroke="#5c6ac4" strokeWidth="1.2"/><line x1="6" y1="14" x2="10" y2="14" stroke="#5c6ac4" strokeWidth="1.2"/></svg>
          </div>
          <div style={{ fontSize: 13, color: colors.subdued, fontWeight: 500, marginBottom: 6 }}>
            Total Products
          </div>
          <div style={{ fontSize: 32, fontWeight: 700, lineHeight: 1.1 }}>
            {formatNumber(countUp(5702, 30))}
          </div>
          <div style={{ fontSize: 12, color: "#8c9196", marginTop: 4 }}>
            In your Shopify store
          </div>
        </div>

        {/* Pending Review */}
        <div style={{ ...cardStyle, flex: 1 }}>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 8,
              background: "#fff3e0",
              color: colors.yellow,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 12,
            }}
          >
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none"><rect x="4" y="3" width="12" height="14" rx="2" stroke="#f59e0b" strokeWidth="1.5" fill="none"/><circle cx="10" cy="3" r="2" fill="#f59e0b"/><line x1="7" y1="8" x2="13" y2="8" stroke="#f59e0b" strokeWidth="1.2"/><line x1="7" y1="11" x2="13" y2="11" stroke="#f59e0b" strokeWidth="1.2"/></svg>
          </div>
          <div style={{ fontSize: 13, color: colors.subdued, fontWeight: 500, marginBottom: 6 }}>
            Pending Review
          </div>
          <div style={{ fontSize: 32, fontWeight: 700, lineHeight: 1.1 }}>0</div>
        </div>

        {/* Approved */}
        <div style={{ ...cardStyle, flex: 1 }}>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 8,
              background: "#e8f5e9",
              color: colors.green,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 12,
            }}
          >
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="7" stroke="#22c55e" strokeWidth="1.5" fill="none"/><path d="M6.5 10.5L9 13L13.5 7.5" stroke="#22c55e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <div style={{ fontSize: 13, color: colors.subdued, fontWeight: 500, marginBottom: 6 }}>
            Approved
          </div>
          <div style={{ fontSize: 32, fontWeight: 700, lineHeight: 1.1 }}>{countUp(3, 30)}</div>
        </div>

        {/* Jobs */}
        <div style={{ ...cardStyle, flex: 1 }}>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 8,
              background: "#e3f2fd",
              color: colors.blue,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 12,
            }}
          >
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="3" stroke="#3b82f6" strokeWidth="1.5" fill="none"/><path d="M10 2v2M10 16v2M18 10h-2M4 10H2M15.66 4.34l-1.42 1.42M5.76 14.24l-1.42 1.42M15.66 15.66l-1.42-1.42M5.76 5.76L4.34 4.34" stroke="#3b82f6" strokeWidth="1.2" strokeLinecap="round"/></svg>
          </div>
          <div style={{ fontSize: 13, color: colors.subdued, fontWeight: 500, marginBottom: 6 }}>
            Jobs
          </div>
          <div style={{ fontSize: 32, fontWeight: 700, lineHeight: 1.1 }}>
            {countUp(16, 30)}
          </div>
          <div style={{ fontSize: 12, color: "#8c9196", marginTop: 4 }}>
            Click for details
          </div>
        </div>
      </div>

      {/* Row 3: Donut Charts - Top Row */}
      <div
        style={{
          display: "flex",
          gap: 20,
          marginBottom: 20,
          ...createRowAnimation(3),
        }}
      >
        {/* AI Description Status */}
        <div style={{ ...cardStyle, flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: colors.text, marginBottom: 16 }}>
            AI Description Status
          </div>
          <DonutChart percentage={14} centerText="14%" color={colors.blue} delay={45} />
          <div style={{ display: "flex", flexDirection: "column", gap: 6, paddingLeft: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: colors.subdued }}>
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: colors.blue }} />
              Completed
              <span style={{ fontWeight: 600, color: colors.text, marginLeft: "auto" }}>812</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: colors.subdued }}>
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#d1d5db" }} />
              Not done
              <span style={{ fontWeight: 600, color: colors.text, marginLeft: "auto" }}>4,890</span>
            </div>
          </div>
        </div>

        {/* AI Metafield Status */}
        <div style={{ ...cardStyle, flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: colors.text, marginBottom: 16 }}>
            AI Metafield Status
          </div>
          <DonutChart percentage={4} centerText="4%" color={colors.green} delay={45} />
          <div style={{ display: "flex", flexDirection: "column", gap: 6, paddingLeft: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: colors.subdued }}>
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: colors.green }} />
              Filled
              <span style={{ fontWeight: 600, color: colors.text, marginLeft: "auto" }}>228</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: colors.subdued }}>
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#d1d5db" }} />
              Not done
              <span style={{ fontWeight: 600, color: colors.text, marginLeft: "auto" }}>5,474</span>
            </div>
          </div>
        </div>
      </div>

      {/* Row 4: Donut Charts - Bottom Row */}
      <div
        style={{
          display: "flex",
          gap: 20,
          marginBottom: 20,
          ...createRowAnimation(4),
        }}
      >
        {/* AI SEO Status */}
        <div style={{ ...cardStyle, flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: colors.text, marginBottom: 16 }}>
            AI SEO Status
          </div>
          <DonutChart percentage={6} centerText="6%" color="#f59e0b" delay={55} />
          <div style={{ display: "flex", flexDirection: "column", gap: 6, paddingLeft: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: colors.subdued }}>
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#f59e0b" }} />
              Optimized
              <span style={{ fontWeight: 600, color: colors.text, marginLeft: "auto" }}>342</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: colors.subdued }}>
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#d1d5db" }} />
              Not done
              <span style={{ fontWeight: 600, color: colors.text, marginLeft: "auto" }}>5,360</span>
            </div>
          </div>
        </div>

        {/* AI Category Status */}
        <div style={{ ...cardStyle, flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: colors.text, marginBottom: 16 }}>
            AI Category Status
          </div>
          <DonutChart percentage={3} centerText="3%" color="#8b5cf6" delay={55} />
          <div style={{ display: "flex", flexDirection: "column", gap: 6, paddingLeft: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: colors.subdued }}>
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#8b5cf6" }} />
              Categorized
              <span style={{ fontWeight: 600, color: colors.text, marginLeft: "auto" }}>171</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: colors.subdued }}>
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#d1d5db" }} />
              Not done
              <span style={{ fontWeight: 600, color: colors.text, marginLeft: "auto" }}>5,531</span>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
