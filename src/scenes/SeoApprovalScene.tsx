import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  useVideoConfig,
} from "remotion";
import { fontFamily, card as cardStyle, colors, badge } from "../styles";

export const SeoApprovalScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Product header card slide down (0-25)
  const headerOpacity = interpolate(frame, [0, 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const headerY = interpolate(frame, [0, 25], [-30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Focus keyword section fade in (20-35)
  const keywordOpacity = interpolate(frame, [20, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Left column (Current SEO) slide from left (20-40)
  const leftColOpacity = interpolate(frame, [20, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const leftColX = interpolate(frame, [20, 40], [-40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Right column (AI SEO) slide from right (35-55)
  const rightColOpacity = interpolate(frame, [35, 55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rightColX = interpolate(frame, [35, 55], [40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Progress bars animate (60-90)
  const progressTitleWidth = interpolate(frame, [60, 90], [0, 88], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const progressDescWidth = interpolate(frame, [60, 90], [0, 95], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // OK badges pop in (100-110)
  const badgeOpacity = interpolate(frame, [100, 110], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const badgeScale = interpolate(frame, [100, 105, 110], [0.5, 1.15, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Action buttons slide up (95-115)
  const buttonsOpacity = interpolate(frame, [95, 115], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const buttonsY = interpolate(frame, [95, 115], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#f9fafb",
        fontFamily,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "60px 200px",
        gap: 20,
      }}
    >
      {/* Product Header Card */}
      <div
        style={{
          ...cardStyle,
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          opacity: headerOpacity,
          transform: `translateY(${headerY}px)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 8,
              background:
                "linear-gradient(135deg, #c0c0c0 0%, #e8e8e8 40%, #a8a8a8 70%, #d4d4d4 100%)",
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
            }}
          >
            <div
              style={{
                width: 28,
                height: 22,
                border: "2px solid rgba(255,255,255,0.6)",
                borderRadius: 3,
              }}
            />
          </div>
          <span
            style={{
              fontSize: 17,
              fontWeight: 650,
              color: "#1a1a1a",
              letterSpacing: -0.2,
            }}
          >
            Soho Luxe Collection Silver Bedroom Set
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={badge(colors.yellowBg, colors.yellowText)}>
            Pending Review
          </span>
          <div
            style={{
              width: 32,
              height: 32,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 6,
              cursor: "pointer",
              color: "#6d7175",
            }}
          >
            <svg
              viewBox="0 0 24 24"
              style={{
                width: 18,
                height: 18,
                stroke: "#6d7175",
                fill: "none",
                strokeWidth: 2,
                strokeLinecap: "round",
                strokeLinejoin: "round",
              }}
            >
              <polyline points="6 15 12 9 18 15" />
            </svg>
          </div>
        </div>
      </div>

      {/* Focus Keyword Section */}
      <div style={{ ...cardStyle, width: "100%", opacity: keywordOpacity }}>
        <div
          style={{
            fontSize: 14,
            fontWeight: 600,
            color: "#1a1a1a",
            marginBottom: 8,
          }}
        >
          Focus Keyword
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <input
            type="text"
            value="Silver Bedroom Set"
            readOnly
            style={{
              flex: 1,
              border: "1px solid #8c9196",
              borderRadius: 8,
              padding: "10px 14px",
              fontSize: 14,
              fontFamily,
              color: "#1a1a1a",
              outline: "none",
              background: "#fff",
            }}
          />
          <button
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "9px 16px",
              border: "1px solid #8c9196",
              borderRadius: 8,
              background: "#fff",
              fontSize: 13,
              fontWeight: 600,
              color: "#1a1a1a",
              cursor: "pointer",
              fontFamily,
            }}
          >
            <svg
              viewBox="0 0 24 24"
              style={{
                width: 16,
                height: 16,
                stroke: "#1a1a1a",
                fill: "none",
                strokeWidth: 2,
                strokeLinecap: "round",
                strokeLinejoin: "round",
              }}
            >
              <path d="M23 4v6h-6" />
              <path d="M1 20v-6h6" />
              <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10" />
              <path d="M20.49 15a9 9 0 0 1-14.85 3.36L1 14" />
            </svg>
            Regenerate
          </button>
        </div>
        <div style={{ fontSize: 12.5, color: colors.subdued, marginTop: 6 }}>
          Edit keyword and click Regenerate for better results
        </div>
      </div>

      {/* Comparison Columns */}
      <div style={{ display: "flex", gap: 20, width: "100%" }}>
        {/* Left Column: Current SEO */}
        <div
          style={{
            flex: 1,
            minWidth: 0,
            opacity: leftColOpacity,
            transform: `translateX(${leftColX}px)`,
          }}
        >
          <div
            style={{
              background: "#ffffff",
              borderRadius: 12,
              border: "1px solid #e3e5e7",
              boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
              padding: 20,
              height: "100%",
            }}
          >
            <div
              style={{
                fontSize: 16,
                fontWeight: 700,
                color: "#1a1a1a",
                marginBottom: 18,
                letterSpacing: -0.15,
              }}
            >
              Current SEO
            </div>

            <div style={{ fontSize: 13, fontWeight: 700, color: "#1a1a1a", marginBottom: 4 }}>
              Meta Title
            </div>
            <div
              style={{
                fontSize: 14,
                color: "#303030",
                lineHeight: 1.5,
                marginBottom: 4,
              }}
            >
              Silver Bedroom Set | Soho Luxe Minimalist | Klaussner
            </div>
            <div style={{ fontSize: 12, color: "#8c9196", marginBottom: 16 }}>
              53 chars
            </div>

            <div style={{ height: 8 }} />

            <div style={{ fontSize: 13, fontWeight: 700, color: "#1a1a1a", marginBottom: 4 }}>
              Meta Description
            </div>
            <div
              style={{
                fontSize: 14,
                color: "#303030",
                lineHeight: 1.5,
                marginBottom: 4,
              }}
            >
              Discover the Klaussner Soho Luxe Silver Bedroom Set. Create an
              ultimate minimalist retreat with its beautiful silver finish &
              microfiber construction. Shop now!
            </div>
            <div style={{ fontSize: 12, color: "#8c9196", marginBottom: 16 }}>
              160 chars
            </div>
          </div>
        </div>

        {/* Right Column: AI SEO */}
        <div
          style={{
            flex: 1,
            minWidth: 0,
            opacity: rightColOpacity,
            transform: `translateX(${rightColX}px)`,
          }}
        >
          <div
            style={{
              background: "#ffffff",
              borderRadius: 12,
              border: "1px solid #e3e5e7",
              boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
              padding: 20,
              height: "100%",
            }}
          >
            <div
              style={{
                fontSize: 16,
                fontWeight: 700,
                color: "#1a1a1a",
                marginBottom: 18,
                letterSpacing: -0.15,
              }}
            >
              AI SEO
            </div>

            <div
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: "#1a1a1a",
                marginBottom: 4,
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              Meta Title
              <span style={{ display: "flex", gap: 4 }}>
                <svg
                  viewBox="0 0 24 24"
                  style={{
                    width: 14,
                    height: 14,
                    stroke: "#8c9196",
                    fill: "none",
                    strokeWidth: 2,
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    cursor: "pointer",
                  }}
                >
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                <svg
                  viewBox="0 0 24 24"
                  style={{
                    width: 14,
                    height: 14,
                    stroke: "#8c9196",
                    fill: "none",
                    strokeWidth: 2,
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    cursor: "pointer",
                  }}
                >
                  <path d="M23 4v6h-6" />
                  <path d="M1 20v-6h6" />
                  <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10" />
                  <path d="M20.49 15a9 9 0 0 1-14.85 3.36L1 14" />
                </svg>
              </span>
            </div>
            <div
              style={{
                fontSize: 14,
                color: "#303030",
                lineHeight: 1.5,
                marginBottom: 4,
              }}
            >
              Silver Bedroom Set | Soho Luxe Minimalist | Klaussner
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 16,
                marginTop: 6,
              }}
            >
              <div
                style={{
                  flex: 1,
                  height: 8,
                  background: "#e5e7eb",
                  borderRadius: 4,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    background: colors.green,
                    borderRadius: 4,
                    width: `${progressTitleWidth}%`,
                  }}
                />
              </div>
              <span
                style={{
                  fontSize: 12.5,
                  color: colors.subdued,
                  fontWeight: 500,
                  whiteSpace: "nowrap",
                }}
              >
                53/60
              </span>
              <span
                style={{
                  background: colors.greenBg,
                  color: colors.greenText,
                  fontSize: 12,
                  fontWeight: 700,
                  borderRadius: 4,
                  padding: "2px 6px",
                  whiteSpace: "nowrap",
                  opacity: badgeOpacity,
                  transform: `scale(${badgeScale})`,
                }}
              >
                OK
              </span>
            </div>

            <div style={{ height: 8 }} />

            <div
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: "#1a1a1a",
                marginBottom: 4,
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              Meta Description
              <span style={{ display: "flex", gap: 4 }}>
                <svg
                  viewBox="0 0 24 24"
                  style={{
                    width: 14,
                    height: 14,
                    stroke: "#8c9196",
                    fill: "none",
                    strokeWidth: 2,
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    cursor: "pointer",
                  }}
                >
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                <svg
                  viewBox="0 0 24 24"
                  style={{
                    width: 14,
                    height: 14,
                    stroke: "#8c9196",
                    fill: "none",
                    strokeWidth: 2,
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    cursor: "pointer",
                  }}
                >
                  <path d="M23 4v6h-6" />
                  <path d="M1 20v-6h6" />
                  <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10" />
                  <path d="M20.49 15a9 9 0 0 1-14.85 3.36L1 14" />
                </svg>
              </span>
            </div>
            <div
              style={{
                fontSize: 14,
                color: "#303030",
                lineHeight: 1.5,
                marginBottom: 4,
              }}
            >
              Create an ultimate minimalist retreat with the Soho Luxe Silver
              Bedroom Set. Features a beautiful silver finish & microfiber
              construction. Shop now!
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 16,
                marginTop: 6,
              }}
            >
              <div
                style={{
                  flex: 1,
                  height: 8,
                  background: "#e5e7eb",
                  borderRadius: 4,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    background: colors.green,
                    borderRadius: 4,
                    width: `${progressDescWidth}%`,
                  }}
                />
              </div>
              <span
                style={{
                  fontSize: 12.5,
                  color: colors.subdued,
                  fontWeight: 500,
                  whiteSpace: "nowrap",
                }}
              >
                148/155
              </span>
              <span
                style={{
                  background: colors.greenBg,
                  color: colors.greenText,
                  fontSize: 12,
                  fontWeight: 700,
                  borderRadius: 4,
                  padding: "2px 6px",
                  whiteSpace: "nowrap",
                  opacity: badgeOpacity,
                  transform: `scale(${badgeScale})`,
                }}
              >
                OK
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div
        style={{
          display: "flex",
          gap: 12,
          width: "100%",
          justifyContent: "flex-start",
          opacity: buttonsOpacity,
          transform: `translateY(${buttonsY}px)`,
        }}
      >
        <button
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 7,
            padding: "10px 20px",
            borderRadius: 8,
            fontSize: 14,
            fontWeight: 600,
            cursor: "pointer",
            fontFamily,
            border: `2px solid ${colors.green}`,
            background: colors.green,
            color: "#fff",
          }}
        >
          <svg
            viewBox="0 0 24 24"
            style={{
              width: 16,
              height: 16,
              strokeWidth: 2.5,
              strokeLinecap: "round",
              strokeLinejoin: "round",
              fill: "none",
              stroke: "#fff",
            }}
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
          Approve
        </button>
        <button
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 7,
            padding: "10px 20px",
            borderRadius: 8,
            fontSize: 14,
            fontWeight: 600,
            cursor: "pointer",
            fontFamily,
            background: "#fff",
            color: "#dc2626",
            border: "2px solid #dc2626",
          }}
        >
          <svg
            viewBox="0 0 24 24"
            style={{
              width: 16,
              height: 16,
              strokeWidth: 2.5,
              strokeLinecap: "round",
              strokeLinejoin: "round",
              fill: "none",
              stroke: "#dc2626",
            }}
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
          Reject
        </button>
        <button
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 7,
            padding: "10px 20px",
            borderRadius: 8,
            fontSize: 14,
            fontWeight: 600,
            cursor: "pointer",
            fontFamily,
            background: "#fff",
            color: "#6d7175",
            border: "2px solid #8c9196",
          }}
        >
          <svg
            viewBox="0 0 24 24"
            style={{
              width: 16,
              height: 16,
              strokeWidth: 2.5,
              strokeLinecap: "round",
              strokeLinejoin: "round",
              fill: "none",
              stroke: "#6d7175",
            }}
          >
            <path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
          </svg>
          Edit
        </button>
      </div>
    </AbsoluteFill>
  );
};
