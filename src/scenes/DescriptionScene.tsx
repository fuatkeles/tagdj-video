import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { fontFamily, colors } from "../styles";

export const DescriptionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Animation timings (in frames at 30fps)
  const topBarStart = 10;
  const actionRowStart = 20;
  const saveButtonStart = 30;
  const cardStart = 40;
  const currentDescStart = 70;
  const aiDescStart = 90;
  const shimmerStart = 100;
  const visualAnalysisStart = 110;
  const actionButtonsStart = 120;
  const badgePulseStart = 115;

  // Top bar animation
  const topBarOpacity = interpolate(frame, [topBarStart, topBarStart + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Action row animation
  const actionRowOpacity = interpolate(frame, [actionRowStart, actionRowStart + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Save button animation
  const saveButtonOpacity = interpolate(frame, [saveButtonStart, saveButtonStart + 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Card slide up animation
  const cardTranslateY = interpolate(frame, [cardStart, cardStart + 25], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cardOpacity = interpolate(frame, [cardStart, cardStart + 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Description columns
  const currentDescOpacity = interpolate(frame, [currentDescStart, currentDescStart + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const aiDescOpacity = interpolate(frame, [aiDescStart, aiDescStart + 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Shimmer effect on AI column
  const shimmerProgress = interpolate(frame, [shimmerStart, shimmerStart + 35], [-100, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Visual analysis link
  const visualAnalysisOpacity = interpolate(frame, [visualAnalysisStart, visualAnalysisStart + 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Action buttons slide up
  const actionButtonsTranslateY = interpolate(frame, [actionButtonsStart, actionButtonsStart + 15], [15, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const actionButtonsOpacity = interpolate(frame, [actionButtonsStart, actionButtonsStart + 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Badge pulse animation
  const badgePulse = spring({
    frame: frame - badgePulseStart,
    fps,
    config: {
      damping: 10,
      stiffness: 100,
    },
  });
  const badgeScale = frame >= badgePulseStart && frame < badgePulseStart + 20
    ? 1 + badgePulse * 0.08
    : 1;

  // Typing cursor blink
  const cursorVisible = frame >= aiDescStart + 25 && frame < aiDescStart + 70
    ? Math.floor((frame - aiDescStart - 25) / 15) % 2 === 0
    : false;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "transparent",
        fontFamily,
      }}
    >
      <div
        style={{
          width: 1920,
          height: 1080,
          padding: "48px 80px",
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        {/* TOP BAR */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            opacity: topBarOpacity,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontSize: 14,
              color: colors.subdued,
            }}
          >
            <div style={{ display: "flex", gap: 4 }}>
              {/* Nav arrows */}
              <div
                style={{
                  width: 32,
                  height: 32,
                  border: "1px solid #c9cccf",
                  borderRadius: 8,
                  background: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke={colors.subdued}
                  strokeWidth="2"
                  strokeLinecap="round"
                  style={{ width: 16, height: 16 }}
                >
                  <polyline points="12,4 6,10 12,16" />
                </svg>
              </div>
              <div
                style={{
                  width: 32,
                  height: 32,
                  border: "1px solid #c9cccf",
                  borderRadius: 8,
                  background: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke={colors.subdued}
                  strokeWidth="2"
                  strokeLinecap="round"
                  style={{ width: 16, height: 16 }}
                >
                  <polyline points="8,4 14,10 8,16" />
                </svg>
              </div>
            </div>
            <span>
              Showing <strong style={{ color: colors.text }}>1–19</strong> of{" "}
              <strong style={{ color: colors.text }}>19 products</strong> • more
              available from Shopify
            </span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "8px 14px",
              border: "1px solid #c9cccf",
              borderRadius: 8,
              background: "#fff",
              fontSize: 14,
              color: colors.text,
            }}
          >
            All (19)
            <svg
              viewBox="0 0 20 20"
              fill="none"
              stroke={colors.subdued}
              strokeWidth="2"
              strokeLinecap="round"
              style={{ width: 16, height: 16 }}
            >
              <polyline points="5,8 10,13 15,8" />
            </svg>
          </div>
        </div>

        {/* ACTION ROW */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            opacity: actionRowOpacity,
          }}
        >
          <div style={{ display: "flex", gap: 10 }}>
            <button
              style={{
                padding: "8px 16px",
                border: "1px solid #c9cccf",
                borderRadius: 8,
                background: "#fff",
                fontSize: 13,
                fontWeight: 500,
                color: colors.text,
                fontFamily,
                display: "flex",
                alignItems: "center",
                gap: 4,
              }}
            >
              <svg
                style={{ width: 14, height: 14 }}
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <rect x="3" y="3" width="14" height="14" rx="3" />
                <polyline
                  points="7,10 9,12.5 13.5,7.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Select Page (19)
            </button>
            <button
              style={{
                padding: "8px 16px",
                border: "1px solid #c9cccf",
                borderRadius: 8,
                background: "#fff",
                fontSize: 13,
                fontWeight: 500,
                color: colors.text,
                fontFamily,
                display: "flex",
                alignItems: "center",
                gap: 4,
              }}
            >
              <svg
                style={{ width: 14, height: 14 }}
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <rect x="3" y="3" width="14" height="14" rx="3" />
                <polyline
                  points="7,10 9,12.5 13.5,7.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Select All (19)
            </button>
          </div>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            {/* Pending badge */}
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "5px 12px",
                borderRadius: 20,
                fontSize: 13,
                fontWeight: 500,
                background: "#f1f1f1",
                color: colors.subdued,
              }}
            >
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: "#9ca3af",
                }}
              />
              18 pending
            </span>
            {/* Approved badge */}
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "5px 12px",
                borderRadius: 20,
                fontSize: 13,
                fontWeight: 500,
                background: colors.greenBg,
                color: colors.greenText,
              }}
            >
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: colors.green,
                }}
              />
              1 approved
            </span>
            {/* Rejected badge */}
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "5px 12px",
                borderRadius: 20,
                fontSize: 13,
                fontWeight: 500,
                background: "#fee2e2",
                color: "#dc2626",
              }}
            >
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: colors.red,
                }}
              />
              0 rejected
            </span>
          </div>
        </div>

        {/* SAVE BUTTON */}
        <div style={{ opacity: saveButtonOpacity }}>
          <button
            style={{
              padding: "10px 22px",
              background: colors.green,
              color: "#fff",
              border: "none",
              borderRadius: 8,
              fontSize: 14,
              fontWeight: 600,
              fontFamily,
              boxShadow: "0 1px 2px rgba(0,0,0,0.08)",
              display: "flex",
              alignItems: "center",
              gap: 5,
            }}
          >
            <svg
              style={{ width: 15, height: 15 }}
              viewBox="0 0 20 20"
              fill="none"
              stroke="#fff"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M10 3v10M6 9l4 4 4-4" />
              <path d="M3 15v2h14v-2" />
            </svg>
            Save 1 to Shopify
          </button>
        </div>

        {/* PRODUCT CARD */}
        <div
          style={{
            background: "#fff",
            borderRadius: 12,
            boxShadow:
              "0 1px 3px rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.04)",
            border: "1px solid #e3e5e7",
            overflow: "hidden",
            opacity: cardOpacity,
            transform: `translateY(${cardTranslateY}px)`,
          }}
        >
          {/* Card Header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "18px 24px",
              gap: 14,
              borderBottom: "1px solid #ebebeb",
            }}
          >
            {/* Checkbox */}
            <div
              style={{
                width: 20,
                height: 20,
                border: `2px solid ${colors.green}`,
                borderRadius: 5,
                background: colors.green,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="#fff"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ width: 13, height: 13 }}
              >
                <polyline points="5,10 8.5,13.5 15,6.5" />
              </svg>
            </div>
            {/* Expand arrow */}
            <div
              style={{
                width: 28,
                height: 28,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: colors.subdued,
                flexShrink: 0,
              }}
            >
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                style={{ width: 18, height: 18 }}
              >
                <polyline points="5,8 10,13 15,8" />
              </svg>
            </div>
            {/* Product thumbnail */}
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 8,
                background:
                  "linear-gradient(135deg, #e8e0d6 0%, #d4ccc2 40%, #c8bfb4 100%)",
                flexShrink: 0,
                border: "1px solid #e3e5e7",
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  width: 30,
                  height: 20,
                  background: "#f5f0eb",
                  borderRadius: 3,
                  top: 10,
                  left: 9,
                  boxShadow: "0 2px 4px rgba(0,0,0,0.08)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  width: 14,
                  height: 6,
                  background: "#ddd5cb",
                  borderRadius: 2,
                  bottom: 10,
                  left: 17,
                }}
              />
            </div>
            {/* Product name */}
            <div
              style={{
                fontSize: 15,
                fontWeight: 600,
                color: colors.text,
                flex: 1,
              }}
            >
              Atlantic Crest Collection White Sectional
            </div>
            {/* Approved badge */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "5px 14px",
                borderRadius: 20,
                background: colors.greenBg,
                color: colors.greenText,
                fontSize: 13,
                fontWeight: 600,
                flexShrink: 0,
                transform: `scale(${badgeScale})`,
              }}
            >
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ width: 14, height: 14 }}
              >
                <circle cx="10" cy="10" r="7" />
                <polyline points="7,10 9,12.5 13.5,7.5" />
              </svg>
              Approved
            </div>
          </div>

          {/* Card Body */}
          <div style={{ padding: 24 }}>
            {/* Description columns */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 24,
                marginBottom: 20,
              }}
            >
              {/* Current Description */}
              <div
                style={{
                  padding: 20,
                  borderRadius: 10,
                  background: "#fafafa",
                  border: "1px solid #ebebeb",
                  opacity: currentDescOpacity,
                }}
              >
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 700,
                    marginBottom: 14,
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    color: colors.yellowText,
                  }}
                >
                  <span style={{ fontSize: 18 }}>📖</span>
                  Current Description
                </div>
                <div
                  style={{
                    fontSize: 13.5,
                    lineHeight: 1.7,
                    color: "#374151",
                  }}
                >
                  <p style={{ marginBottom: 12 }}>
                    Discover the pinnacle of relaxation and style with the
                    Atlantic Crest Collection White Sectional. This elegantly
                    designed sectional sofa is perfect for spacious living rooms,
                    offering ample seating for family and guests alike.
                  </p>
                  <p style={{ marginBottom: 12 }}>
                    Crafted with premium soft-touch upholstery in a crisp white
                    finish, it blends effortlessly into modern and contemporary
                    interiors. The deep cushioned seats and plush backrest ensure
                    hours of unmatched comfort, while the clean-line silhouette
                    adds a sophisticated touch to any space.
                  </p>
                </div>
              </div>

              {/* AI Generated Description */}
              <div
                style={{
                  padding: 20,
                  borderRadius: 10,
                  background: "linear-gradient(135deg, #f0fdf4 0%, #ecfdf5 100%)",
                  border: "1px solid #bbf7d0",
                  opacity: aiDescOpacity,
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* Shimmer effect */}
                {frame >= shimmerStart && frame < shimmerStart + 35 && (
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: `${shimmerProgress}%`,
                      width: "100%",
                      height: "100%",
                      background:
                        "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)",
                      pointerEvents: "none",
                      borderRadius: 10,
                    }}
                  />
                )}
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 700,
                    marginBottom: 14,
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    color: colors.greenText,
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 20 20" fill="none"><path d="M10 2l1.5 4.5L16 8l-4.5 1.5L10 14l-1.5-4.5L4 8l4.5-1.5L10 2z" fill="#22c55e"/></svg>
                  AI Generated Description
                </div>
                <div
                  style={{
                    fontSize: 13.5,
                    lineHeight: 1.7,
                    color: "#374151",
                    position: "relative",
                  }}
                >
                  <p style={{ marginBottom: 12 }}>
                    Elevate your living space with the{" "}
                    <span style={{ fontWeight: 700, color: colors.text }}>
                      Atlantic Crest Collection White Sectional
                    </span>{" "}
                    — a stunning centrepiece designed for those who value both
                    luxury and comfort. This generously proportioned sectional
                    combines clean modern lines with sumptuous deep-fill
                    cushioning, creating the perfect environment for relaxation
                    and entertaining.
                  </p>
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: 13,
                      marginTop: 16,
                      marginBottom: 8,
                      color: colors.text,
                      textTransform: "uppercase",
                      letterSpacing: 0.5,
                    }}
                  >
                    KEY FEATURES:
                  </div>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                    <li
                      style={{
                        position: "relative",
                        paddingLeft: 18,
                        marginBottom: 7,
                        fontSize: 13,
                        lineHeight: 1.6,
                        color: "#374151",
                      }}
                    >
                      <span
                        style={{
                          position: "absolute",
                          left: 0,
                          top: 9,
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          background: colors.green,
                          display: "inline-block",
                        }}
                      />
                      <strong style={{ color: colors.text, fontWeight: 600 }}>
                        Deep Comfort:
                      </strong>{" "}
                      Sink into high-density foam cushions topped with a soft
                      fibre layer for cloud-like seating that retains its shape
                      over time.
                    </li>
                    <li
                      style={{
                        position: "relative",
                        paddingLeft: 18,
                        marginBottom: 7,
                        fontSize: 13,
                        lineHeight: 1.6,
                        color: "#374151",
                      }}
                    >
                      <span
                        style={{
                          position: "absolute",
                          left: 0,
                          top: 9,
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          background: colors.green,
                          display: "inline-block",
                        }}
                      />
                      <strong style={{ color: colors.text, fontWeight: 600 }}>
                        Generous Dimensions:
                      </strong>{" "}
                      Seats up to 6 people comfortably, making it ideal for large
                      living rooms and open-plan spaces.
                    </li>
                    <li
                      style={{
                        position: "relative",
                        paddingLeft: 18,
                        marginBottom: 7,
                        fontSize: 13,
                        lineHeight: 1.6,
                        color: "#374151",
                      }}
                    >
                      <span
                        style={{
                          position: "absolute",
                          left: 0,
                          top: 9,
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          background: colors.green,
                          display: "inline-block",
                        }}
                      />
                      <strong style={{ color: colors.text, fontWeight: 600 }}>
                        Soft Upholstery:
                      </strong>{" "}
                      Premium woven polyester fabric in bright white offers a
                      luxurious feel while being easy to clean and maintain.
                    </li>
                    <li
                      style={{
                        position: "relative",
                        paddingLeft: 18,
                        marginBottom: 7,
                        fontSize: 13,
                        lineHeight: 1.6,
                        color: "#374151",
                      }}
                    >
                      <span
                        style={{
                          position: "absolute",
                          left: 0,
                          top: 9,
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          background: colors.green,
                          display: "inline-block",
                        }}
                      />
                      <strong style={{ color: colors.text, fontWeight: 600 }}>
                        Stylish Design:
                      </strong>{" "}
                      Minimalist track arms and low-profile legs deliver a sleek
                      contemporary aesthetic that complements any modern decor.
                    </li>
                  </ul>
                  {/* Typing cursor */}
                  {cursorVisible && (
                    <span
                      style={{
                        display: "inline-block",
                        width: 2,
                        height: 16,
                        background: colors.green,
                        marginLeft: 2,
                        verticalAlign: "text-bottom",
                      }}
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Visual Analysis Row */}
            <div
              style={{
                padding: "12px 0",
                marginBottom: 16,
                opacity: visualAnalysisOpacity,
              }}
            >
              <div
                style={{
                  fontSize: 13,
                  color: colors.blue,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontWeight: 500,
                }}
              >
                <svg width="16" height="16" viewBox="0 0 20 20" fill="none"><path d="M10 4C5 4 1.7 8.7 1 10c.7 1.3 4 6 9 6s8.3-4.7 9-6c-.7-1.3-4-6-9-6z" stroke="#3b82f6" strokeWidth="1.5" fill="none"/><circle cx="10" cy="10" r="3" stroke="#3b82f6" strokeWidth="1.5" fill="none"/></svg>
                Visual Analysis (Show)
                <svg
                  style={{ width: 14, height: 14 }}
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <polyline points="5,8 10,13 15,8" />
                </svg>
              </div>
            </div>

            {/* Action Buttons */}
            <div
              style={{
                display: "flex",
                gap: 10,
                paddingTop: 16,
                borderTop: "1px solid #ebebeb",
                opacity: actionButtonsOpacity,
                transform: `translateY(${actionButtonsTranslateY}px)`,
              }}
            >
              {/* Edit button */}
              <button
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 7,
                  padding: "9px 18px",
                  borderRadius: 8,
                  fontSize: 13,
                  fontWeight: 500,
                  fontFamily,
                  background: "#fff",
                  border: "1px solid #c9cccf",
                  color: colors.text,
                }}
              >
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ width: 15, height: 15 }}
                >
                  <path d="M13.5 3.5l3 3L7 16H4v-3L13.5 3.5z" />
                </svg>
                Edit
              </button>
              {/* Approve button - changes on click at frame 170 */}
              <button
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 7,
                  padding: "9px 18px",
                  borderRadius: 8,
                  fontSize: 13,
                  fontWeight: 500,
                  fontFamily,
                  background: frame >= 200 ? colors.green : "#fff",
                  border: `1px solid ${colors.green}`,
                  color: frame >= 200 ? "#fff" : colors.greenText,
                  transition: "all 0.15s ease",
                  transform: frame >= 200 && frame < 208 ? "scale(0.95)" : "scale(1)",
                }}
              >
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ width: 15, height: 15 }}
                >
                  <polyline points="5,10 8.5,13.5 15,6.5" />
                </svg>
                Approve
              </button>
              {/* Reject button */}
              <button
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 7,
                  padding: "9px 18px",
                  borderRadius: 8,
                  fontSize: 13,
                  fontWeight: 500,
                  fontFamily,
                  background: "#fff",
                  border: `1px solid ${colors.red}`,
                  color: "#dc2626",
                }}
              >
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ width: 15, height: 15 }}
                >
                  <line x1="6" y1="6" x2="14" y2="14" />
                  <line x1="14" y1="6" x2="6" y2="14" />
                </svg>
                Reject
              </button>
              {/* Regenerate button */}
              <button
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 7,
                  padding: "9px 18px",
                  borderRadius: 8,
                  fontSize: 13,
                  fontWeight: 500,
                  fontFamily,
                  background: "#fff",
                  border: `1px solid ${colors.blue}`,
                  color: "#2563eb",
                }}
              >
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ width: 15, height: 15 }}
                >
                  <path d="M3 10a7 7 0 0 1 12.9-3.8" />
                  <polyline points="16,2 16,7 11,7" />
                  <path d="M17 10a7 7 0 0 1-12.9 3.8" />
                  <polyline points="4,18 4,13 9,13" />
                </svg>
                Regenerate
              </button>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
