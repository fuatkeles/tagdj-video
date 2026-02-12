import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  useVideoConfig,
} from "remotion";
import { fontFamily, card as cardStyle, colors, badge } from "../styles";

export const SeoSelectScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Header (0-20)
  const headerOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Info banner (15-35)
  const infoBannerOpacity = interpolate(frame, [15, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const infoBannerY = interpolate(frame, [15, 35], [15, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Daily banner (30-50)
  const dailyBannerOpacity = interpolate(frame, [30, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dailyBannerY = interpolate(frame, [30, 50], [15, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Load Products card (45-65)
  const loadCardOpacity = interpolate(frame, [45, 65], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const loadCardY = interpolate(frame, [45, 65], [15, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Stats staggered (65-105)
  const stat1Opacity = interpolate(frame, [65, 80], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const stat1Y = interpolate(frame, [65, 80], [15, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const stat2Opacity = interpolate(frame, [75, 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const stat2Y = interpolate(frame, [75, 90], [15, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const stat3Opacity = interpolate(frame, [85, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const stat3Y = interpolate(frame, [85, 100], [15, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Product table card (100-120)
  const tableOpacity = interpolate(frame, [100, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tableY = interpolate(frame, [100, 120], [15, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Table rows staggered (125-165)
  const row1Opacity = interpolate(frame, [125, 140], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const row1X = interpolate(frame, [125, 140], [-20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const row2Opacity = interpolate(frame, [135, 150], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const row2X = interpolate(frame, [135, 150], [-20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const row3Opacity = interpolate(frame, [145, 160], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const row3X = interpolate(frame, [145, 160], [-20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const row4Opacity = interpolate(frame, [155, 170], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const row4X = interpolate(frame, [155, 170], [-20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#f9fafb",
        fontFamily,
        padding: "40px 120px",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: 24, opacity: headerOpacity }}>
        <h1
          style={{
            fontSize: 26,
            fontWeight: 700,
            color: colors.text,
            marginBottom: 4,
          }}
        >
          AI SEO
        </h1>
        <p style={{ fontSize: 14, color: colors.subdued, fontWeight: 400 }}>
          Generate optimized meta titles and descriptions for your products
        </p>
      </div>

      {/* Info banner */}
      <div
        style={{
          background: colors.blueBg,
          borderRadius: 12,
          padding: "16px 20px",
          marginBottom: 16,
          display: "flex",
          gap: 12,
          alignItems: "flex-start",
          opacity: infoBannerOpacity,
          transform: `translateY(${infoBannerY}px)`,
        }}
      >
        <div style={{ flexShrink: 0, width: 22, height: 22, marginTop: 1 }}>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke={colors.blueText}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ width: 22, height: 22 }}
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="16" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12.01" y2="8" />
          </svg>
        </div>
        <div style={{ fontSize: 13.5, lineHeight: 1.55, color: "#1e3a5f" }}>
          <div>
            <strong>AI SEO</strong> analyzes your product descriptions and
            generates optimized meta titles (max 60 chars) and meta descriptions
            (max 155 chars) for better search engine rankings.
          </div>
          <div style={{ marginTop: 4 }}>
            Preview results before saving.{" "}
            <strong>1 credit per product (charged on save only).</strong>
          </div>
        </div>
      </div>

      {/* Daily previews banner */}
      <div
        style={{
          background: "#ffffff",
          borderRadius: 12,
          boxShadow: "0px 1px 3px rgba(0, 0, 0, 0.08), 0px 2px 8px rgba(0, 0, 0, 0.04)",
          padding: "14px 20px",
          marginBottom: 16,
          display: "flex",
          alignItems: "center",
          gap: 10,
          fontSize: 13.5,
          color: "#374151",
          opacity: dailyBannerOpacity,
          transform: `translateY(${dailyBannerY}px)`,
        }}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="#6b7280"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ flexShrink: 0, width: 18, height: 18 }}
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="16" x2="12" y2="12" />
          <line x1="12" y1="8" x2="12.01" y2="8" />
        </svg>
        <span>
          <strong>Daily SEO Previews:</strong> 0/25 used today (25 remaining) — Pro
          plan
        </span>
      </div>

      {/* Load Products card */}
      <div
        style={{
          ...cardStyle,
          marginBottom: 16,
          opacity: loadCardOpacity,
          transform: `translateY(${loadCardY}px)`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 16,
          }}
        >
          <h2 style={{ fontSize: 16, fontWeight: 700, color: colors.text }}>
            Load Products
          </h2>
          <span style={badge(colors.greenBg, colors.greenText)}>626 credits</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              background: "#ffffff",
              border: "1px solid #c9cccf",
              borderRadius: 8,
              height: 36,
              overflow: "hidden",
            }}
          >
            <span
              style={{
                padding: "0 10px 0 12px",
                fontSize: 12.5,
                color: colors.subdued,
                fontWeight: 500,
              }}
            >
              Vendor
            </span>
            <span
              style={{
                padding: "0 10px 0 0",
                fontSize: 13.5,
                color: colors.text,
                fontWeight: 500,
              }}
            >
              Klaussner
            </span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              background: "#ffffff",
              border: "1px solid #c9cccf",
              borderRadius: 8,
              height: 36,
              overflow: "hidden",
            }}
          >
            <span
              style={{
                padding: "0 10px 0 12px",
                fontSize: 12.5,
                color: colors.subdued,
                fontWeight: 500,
              }}
            >
              Collection
            </span>
            <span
              style={{
                padding: "0 10px 0 0",
                fontSize: 13.5,
                color: colors.text,
                fontWeight: 500,
              }}
            >
              All Collections
            </span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              background: "#ffffff",
              border: "1px solid #c9cccf",
              borderRadius: 8,
              height: 36,
              overflow: "hidden",
            }}
          >
            <span
              style={{
                padding: "0 10px 0 12px",
                fontSize: 12.5,
                color: colors.subdued,
                fontWeight: 500,
              }}
            >
              AI Status
            </span>
            <span
              style={{
                padding: "0 10px 0 0",
                fontSize: 13.5,
                color: colors.text,
                fontWeight: 500,
              }}
            >
              All Products
            </span>
          </div>
          <button
            style={{
              background: colors.text,
              color: "#ffffff",
              border: "none",
              borderRadius: 8,
              padding: "0 20px",
              height: 36,
              fontSize: 13.5,
              fontWeight: 600,
              cursor: "pointer",
              fontFamily,
            }}
          >
            Load Products
          </button>
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display: "flex", gap: 16, marginBottom: 16 }}>
        <div
          style={{
            ...cardStyle,
            flex: 1,
            textAlign: "center",
            opacity: stat1Opacity,
            transform: `translateY(${stat1Y}px)`,
          }}
        >
          <div
            style={{
              fontSize: 13,
              color: colors.subdued,
              fontWeight: 500,
              marginBottom: 6,
            }}
          >
            Total Products
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, color: colors.text }}>
            274
          </div>
        </div>
        <div
          style={{
            ...cardStyle,
            flex: 1,
            textAlign: "center",
            opacity: stat2Opacity,
            transform: `translateY(${stat2Y}px)`,
          }}
        >
          <div
            style={{
              fontSize: 13,
              color: colors.subdued,
              fontWeight: 500,
              marginBottom: 6,
            }}
          >
            AI SEO
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, color: colors.text }}>4</div>
        </div>
        <div
          style={{
            ...cardStyle,
            flex: 1,
            textAlign: "center",
            opacity: stat3Opacity,
            transform: `translateY(${stat3Y}px)`,
          }}
        >
          <div
            style={{
              fontSize: 13,
              color: colors.subdued,
              fontWeight: 500,
              marginBottom: 6,
            }}
          >
            No AI SEO
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, color: colors.text }}>
            270
          </div>
        </div>
      </div>

      {/* Product table card */}
      <div
        style={{
          ...cardStyle,
          opacity: tableOpacity,
          transform: `translateY(${tableY}px)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
          <div style={{ position: "relative", flex: 1, maxWidth: 320 }}>
            <svg
              viewBox="0 0 20 20"
              fill="none"
              stroke="#8c9196"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                position: "absolute",
                left: 10,
                top: "50%",
                transform: "translateY(-50%)",
                width: 16,
                height: 16,
                pointerEvents: "none",
              }}
            >
              <circle cx="9" cy="9" r="6" />
              <line x1="13.5" y1="13.5" x2="17" y2="17" />
            </svg>
            <input
              type="text"
              placeholder="Search products..."
              style={{
                width: "100%",
                height: 36,
                border: "1px solid #c9cccf",
                borderRadius: 8,
                padding: "0 12px 0 34px",
                fontSize: 13.5,
                fontFamily,
                color: colors.text,
                background: "#ffffff",
                outline: "none",
              }}
            />
          </div>
          <button
            style={{
              fontSize: 13,
              color: "#2c6ecb",
              fontWeight: 500,
              cursor: "pointer",
              background: "none",
              border: "none",
              fontFamily,
            }}
          >
            Add filter +
          </button>
          <button
            style={{
              marginLeft: "auto",
              fontSize: 13,
              color: "#2c6ecb",
              fontWeight: 500,
              cursor: "pointer",
              background: "none",
              border: "none",
              fontFamily,
            }}
          >
            Select All (274)
          </button>
        </div>

        {/* Table */}
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th
                style={{
                  textAlign: "left",
                  fontSize: 12.5,
                  fontWeight: 600,
                  color: colors.subdued,
                  padding: "10px 12px",
                  borderBottom: `1px solid ${colors.border}`,
                  width: 40,
                  paddingLeft: 4,
                }}
              >
                <div
                  style={{
                    width: 18,
                    height: 18,
                    border: "2px solid #8c9196",
                    borderRadius: 4,
                    display: "inline-block",
                  }}
                />
              </th>
              <th
                style={{
                  textAlign: "left",
                  fontSize: 12.5,
                  fontWeight: 600,
                  color: colors.subdued,
                  padding: "10px 12px",
                  borderBottom: `1px solid ${colors.border}`,
                }}
              >
                Product
              </th>
              <th
                style={{
                  textAlign: "left",
                  fontSize: 12.5,
                  fontWeight: 600,
                  color: colors.subdued,
                  padding: "10px 12px",
                  borderBottom: `1px solid ${colors.border}`,
                }}
              >
                Vendor
              </th>
              <th
                style={{
                  textAlign: "left",
                  fontSize: 12.5,
                  fontWeight: 600,
                  color: colors.subdued,
                  padding: "10px 12px",
                  borderBottom: `1px solid ${colors.border}`,
                }}
              >
                SEO Status
              </th>
              <th
                style={{
                  textAlign: "left",
                  fontSize: 12.5,
                  fontWeight: 600,
                  color: colors.subdued,
                  padding: "10px 12px",
                  borderBottom: `1px solid ${colors.border}`,
                }}
              >
                Session
              </th>
            </tr>
          </thead>
          <tbody>
            {/* Row 1 */}
            <tr
              style={{
                borderBottom: "1px solid #f1f2f3",
                opacity: row1Opacity,
                transform: `translateX(${row1X}px)`,
              }}
            >
              <td style={{ padding: 12, paddingLeft: 4 }}>
                <div
                  style={{
                    width: 18,
                    height: 18,
                    border: "2px solid #8c9196",
                    borderRadius: 4,
                    display: "inline-block",
                  }}
                />
              </td>
              <td style={{ padding: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 8,
                      background: "linear-gradient(135deg, #f6d365 0%, #e8a44a 100%)",
                      flexShrink: 0,
                    }}
                  />
                  <span style={{ fontSize: 13.5, fontWeight: 500, color: colors.text }}>
                    Coral Reef Collection Gold Bookcase
                  </span>
                </div>
              </td>
              <td style={{ padding: 12 }}>
                <span style={{ fontSize: 13.5, color: colors.subdued }}>
                  Klaussner
                </span>
              </td>
              <td style={{ padding: 12 }}>
                <span style={badge(colors.blueBg, colors.blueText)}>AI SEO</span>
              </td>
              <td style={{ padding: 12 }}>
                <a
                  style={{
                    fontSize: 13,
                    color: "#2c6ecb",
                    fontWeight: 500,
                    textDecoration: "none",
                    cursor: "pointer",
                  }}
                >
                  Preview
                </a>
              </td>
            </tr>

            {/* Row 2 */}
            <tr
              style={{
                borderBottom: "1px solid #f1f2f3",
                opacity: row2Opacity,
                transform: `translateX(${row2X}px)`,
              }}
            >
              <td style={{ padding: 12, paddingLeft: 4 }}>
                <div
                  style={{
                    width: 18,
                    height: 18,
                    border: "2px solid #8c9196",
                    borderRadius: 4,
                    display: "inline-block",
                  }}
                />
              </td>
              <td style={{ padding: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 8,
                      background: "linear-gradient(135deg, #89b4e0 0%, #5a8abf 100%)",
                      flexShrink: 0,
                    }}
                  />
                  <span style={{ fontSize: 13.5, fontWeight: 500, color: colors.text }}>
                    Granite Peak Collection Blue Bookcase
                  </span>
                </div>
              </td>
              <td style={{ padding: 12 }}>
                <span style={{ fontSize: 13.5, color: colors.subdued }}>
                  Klaussner
                </span>
              </td>
              <td style={{ padding: 12 }}>
                <span style={badge(colors.yellowBg, colors.yellowText)}>
                  No AI SEO
                </span>
              </td>
              <td style={{ padding: 12 }}>
                <a
                  style={{
                    fontSize: 13,
                    color: "#2c6ecb",
                    fontWeight: 500,
                    textDecoration: "none",
                    cursor: "pointer",
                  }}
                >
                  Preview
                </a>
              </td>
            </tr>

            {/* Row 3 - Soho Luxe (checkbox becomes checked on click) */}
            <tr
              style={{
                borderBottom: "1px solid #f1f2f3",
                opacity: row3Opacity,
                transform: `translateX(${row3X}px)`,
              }}
            >
              <td style={{ padding: 12, paddingLeft: 4 }}>
                <div
                  style={{
                    width: 18,
                    height: 18,
                    borderRadius: 4,
                    border: frame >= 225 ? "none" : "2px solid #8c9196",
                    background: frame >= 225 ? "#22388f" : "transparent",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {frame >= 225 && (
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="2,5 4,7 8,3" />
                    </svg>
                  )}
                </div>
              </td>
              <td style={{ padding: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 8,
                      background: "linear-gradient(135deg, #c0c0c0 0%, #a8a8a8 100%)",
                      flexShrink: 0,
                    }}
                  />
                  <span style={{ fontSize: 13.5, fontWeight: 500, color: colors.text }}>
                    Soho Luxe Collection Silver Bedroom Set
                  </span>
                </div>
              </td>
              <td style={{ padding: 12 }}>
                <span style={{ fontSize: 13.5, color: colors.subdued }}>
                  Klaussner
                </span>
              </td>
              <td style={{ padding: 12 }}>
                <span style={badge(colors.blueBg, colors.blueText)}>AI SEO</span>
              </td>
              <td style={{ padding: 12 }}>
                <a
                  style={{
                    fontSize: 13,
                    color: "#2c6ecb",
                    fontWeight: 500,
                    textDecoration: "none",
                    cursor: "pointer",
                  }}
                >
                  Preview
                </a>
              </td>
            </tr>

            {/* Row 4 */}
            <tr
              style={{
                borderBottom: "1px solid #f1f2f3",
                opacity: row4Opacity,
                transform: `translateX(${row4X}px)`,
              }}
            >
              <td style={{ padding: 12, paddingLeft: 4 }}>
                <div
                  style={{
                    width: 18,
                    height: 18,
                    border: "2px solid #8c9196",
                    borderRadius: 4,
                    display: "inline-block",
                  }}
                />
              </td>
              <td style={{ padding: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 8,
                      background: "linear-gradient(135deg, #f0f0f0 0%, #d4d4d4 100%)",
                      flexShrink: 0,
                    }}
                  />
                  <span style={{ fontSize: 13.5, fontWeight: 500, color: colors.text }}>
                    Platinum Plaza Collection White TV Stand
                  </span>
                </div>
              </td>
              <td style={{ padding: 12 }}>
                <span style={{ fontSize: 13.5, color: colors.subdued }}>
                  Klaussner
                </span>
              </td>
              <td style={{ padding: 12 }}>
                <span style={badge(colors.blueBg, colors.blueText)}>AI SEO</span>
              </td>
              <td style={{ padding: 12 }}>
                <a
                  style={{
                    fontSize: 13,
                    color: "#2c6ecb",
                    fontWeight: 500,
                    textDecoration: "none",
                    cursor: "pointer",
                  }}
                >
                  Preview
                </a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </AbsoluteFill>
  );
};
