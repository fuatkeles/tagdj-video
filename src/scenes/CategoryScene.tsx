import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  useVideoConfig,
} from "remotion";
import { fontFamily, card as cardStyle, colors, badge } from "../styles";

export const CategoryScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Header animation (0-20)
  const headerOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Info banner slide down (15-30)
  const infoBannerOpacity = interpolate(frame, [15, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const infoBannerY = interpolate(frame, [15, 30], [-16, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Daily banner (25-40)
  const dailyBannerOpacity = interpolate(frame, [25, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dailyBannerY = interpolate(frame, [25, 40], [-16, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Load Products card (35-50)
  const loadCardOpacity = interpolate(frame, [35, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Stats boxes staggered (50-80)
  const stat1Opacity = interpolate(frame, [50, 65], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const stat1Y = interpolate(frame, [50, 65], [15, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const stat2Opacity = interpolate(frame, [60, 75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const stat2Y = interpolate(frame, [60, 75], [15, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const stat3Opacity = interpolate(frame, [70, 85], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const stat3Y = interpolate(frame, [70, 85], [15, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Table card (80-95)
  const tableOpacity = interpolate(frame, [80, 95], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Product rows staggered (95-140)
  const row1Opacity = interpolate(frame, [95, 110], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const row1X = interpolate(frame, [95, 110], [-20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const row2Opacity = interpolate(frame, [105, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const row2X = interpolate(frame, [105, 120], [-20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const row3Opacity = interpolate(frame, [115, 130], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const row3X = interpolate(frame, [115, 130], [-20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const row4Opacity = interpolate(frame, [125, 140], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const row4X = interpolate(frame, [125, 140], [-20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#f9fafb",
        fontFamily,
        padding: "40px 80px",
        display: "flex",
        flexDirection: "column",
        gap: 16,
      }}
    >
      {/* Header */}
      <div style={{ opacity: headerOpacity }}>
        <h1
          style={{
            fontSize: 26,
            fontWeight: 700,
            color: colors.text,
            marginBottom: 4,
          }}
        >
          AI Category Metafields
        </h1>
        <p style={{ fontSize: 14, color: colors.subdued, fontWeight: 400 }}>
          Fill Shopify Standard Product Taxonomy attributes automatically
        </p>
      </div>

      {/* Info Banner */}
      <div
        style={{
          background: colors.blueBg,
          borderLeft: `4px solid ${colors.blue}`,
          borderRadius: 12,
          padding: "18px 20px",
          display: "flex",
          gap: 14,
          alignItems: "flex-start",
          opacity: infoBannerOpacity,
          transform: `translateY(${infoBannerY}px)`,
        }}
      >
        <div
          style={{
            flexShrink: 0,
            width: 22,
            height: 22,
            marginTop: 1,
          }}
        >
          <svg
            viewBox="0 0 22 22"
            xmlns="http://www.w3.org/2000/svg"
            style={{ width: 22, height: 22, fill: colors.blue }}
          >
            <circle cx="11" cy="11" r="11" opacity="0.15" />
            <circle
              cx="11"
              cy="11"
              r="10"
              fill="none"
              stroke={colors.blue}
              strokeWidth="1.5"
            />
            <circle cx="11" cy="7" r="1.2" fill={colors.blue} />
            <rect x="10" y="9.5" width="2" height="6" rx="1" fill={colors.blue} />
          </svg>
        </div>
        <div style={{ fontSize: 13.5, lineHeight: 1.55, color: "#1e3a5f" }}>
          <p style={{ marginBottom: 6 }}>
            <strong>Category Metafields</strong> are Shopify's Standard Product
            Taxonomy attributes. Each product category has predefined attributes
            (color, material, style, etc.) stored as Metaobject references.
          </p>
          <p>
            AI analyzes your product descriptions and selects the correct values
            from Shopify's predefined lists. Preview results before saving.{" "}
            <strong>1 credit per product (charged on save only).</strong>
          </p>
        </div>
      </div>

      {/* Daily Previews Banner */}
      <div
        style={{
          background: "#eff6ff",
          borderRadius: 12,
          padding: "14px 20px",
          display: "flex",
          alignItems: "center",
          gap: 10,
          fontSize: 13.5,
          color: "#1e40af",
          opacity: dailyBannerOpacity,
          transform: `translateY(${dailyBannerY}px)`,
        }}
      >
        <svg
          viewBox="0 0 18 18"
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: 18, height: 18, fill: colors.blue, flexShrink: 0 }}
        >
          <circle
            cx="9"
            cy="9"
            r="8"
            fill="none"
            stroke={colors.blue}
            strokeWidth="1.5"
          />
          <circle cx="9" cy="6" r="1" fill={colors.blue} />
          <rect x="8.2" y="8" width="1.6" height="5" rx="0.8" fill={colors.blue} />
        </svg>
        <span>
          Daily Category Previews: <strong>0/25</strong> used today (25 remaining)
          — <strong>Pro plan</strong>
        </span>
      </div>

      {/* Load Products Card */}
      <div style={{ ...cardStyle, opacity: loadCardOpacity }}>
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
          <span style={badge(colors.greenBg, colors.greenText)}>627 credits</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <label style={{ fontSize: 12, color: colors.subdued, fontWeight: 500 }}>
              Vendor
            </label>
            <select
              style={{
                appearance: "none",
                background: "#ffffff",
                border: "1px solid #c9cccf",
                borderRadius: 8,
                padding: "8px 36px 8px 12px",
                fontSize: 13.5,
                fontFamily,
                color: colors.text,
                minWidth: 170,
              }}
            >
              <option>Klaussner</option>
            </select>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <label style={{ fontSize: 12, color: colors.subdued, fontWeight: 500 }}>
              Collection
            </label>
            <select
              style={{
                appearance: "none",
                background: "#ffffff",
                border: "1px solid #c9cccf",
                borderRadius: 8,
                padding: "8px 36px 8px 12px",
                fontSize: 13.5,
                fontFamily,
                color: colors.text,
                minWidth: 170,
              }}
            >
              <option>All Collections</option>
            </select>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <label style={{ fontSize: 12, color: colors.subdued, fontWeight: 500 }}>
              AI Status
            </label>
            <select
              style={{
                appearance: "none",
                background: "#ffffff",
                border: "1px solid #c9cccf",
                borderRadius: 8,
                padding: "8px 36px 8px 12px",
                fontSize: 13.5,
                fontFamily,
                color: colors.text,
                minWidth: 170,
              }}
            >
              <option>All Products</option>
            </select>
          </div>
          <button
            style={{
              background: colors.text,
              color: "#ffffff",
              border: "none",
              borderRadius: 8,
              padding: "10px 22px",
              fontSize: 14,
              fontWeight: 600,
              fontFamily,
              cursor: "pointer",
              alignSelf: "flex-end",
              marginTop: 18,
            }}
          >
            Load Products
          </button>
        </div>
      </div>

      {/* Stats Row */}
      <div style={{ display: "flex", gap: 16 }}>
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
            AI Done
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, color: colors.greenText }}>
            4
          </div>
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
            Not Done
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, color: colors.text }}>
            270
          </div>
        </div>
      </div>

      {/* Product Table Card */}
      <div style={{ ...cardStyle, flex: 1, minHeight: 0, opacity: tableOpacity }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
          <input
            type="text"
            placeholder="Search products..."
            style={{
              flex: 1,
              maxWidth: 340,
              padding: "9px 14px 9px 36px",
              border: "1px solid #c9cccf",
              borderRadius: 8,
              fontSize: 13.5,
              fontFamily,
              color: colors.text,
            }}
          />
          <button
            style={{
              background: "none",
              border: "1px dashed #c9cccf",
              borderRadius: 8,
              padding: "9px 14px",
              fontSize: 13.5,
              fontFamily,
              color: colors.subdued,
              cursor: "pointer",
            }}
          >
            Add filter +
          </button>
        </div>

        {/* Table */}
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th
                style={{
                  textAlign: "left",
                  fontSize: 12,
                  fontWeight: 600,
                  color: colors.subdued,
                  textTransform: "uppercase",
                  letterSpacing: "0.04em",
                  padding: "10px 12px",
                  borderBottom: `1px solid ${colors.border}`,
                  width: 40,
                }}
              >
                <input type="checkbox" />
              </th>
              <th
                style={{
                  textAlign: "left",
                  fontSize: 12,
                  fontWeight: 600,
                  color: colors.subdued,
                  textTransform: "uppercase",
                  letterSpacing: "0.04em",
                  padding: "10px 12px",
                  borderBottom: `1px solid ${colors.border}`,
                }}
              >
                Product
              </th>
              <th
                style={{
                  textAlign: "left",
                  fontSize: 12,
                  fontWeight: 600,
                  color: colors.subdued,
                  textTransform: "uppercase",
                  letterSpacing: "0.04em",
                  padding: "10px 12px",
                  borderBottom: `1px solid ${colors.border}`,
                  width: 120,
                }}
              >
                Vendor
              </th>
              <th
                style={{
                  textAlign: "left",
                  fontSize: 12,
                  fontWeight: 600,
                  color: colors.subdued,
                  textTransform: "uppercase",
                  letterSpacing: "0.04em",
                  padding: "10px 12px",
                  borderBottom: `1px solid ${colors.border}`,
                  width: 250,
                }}
              >
                Category
              </th>
              <th
                style={{
                  textAlign: "left",
                  fontSize: 12,
                  fontWeight: 600,
                  color: colors.subdued,
                  textTransform: "uppercase",
                  letterSpacing: "0.04em",
                  padding: "10px 12px",
                  borderBottom: `1px solid ${colors.border}`,
                  width: 110,
                }}
              >
                AI Status
              </th>
              <th
                style={{
                  textAlign: "left",
                  fontSize: 12,
                  fontWeight: 600,
                  color: colors.subdued,
                  textTransform: "uppercase",
                  letterSpacing: "0.04em",
                  padding: "10px 12px",
                  borderBottom: `1px solid ${colors.border}`,
                  width: 240,
                }}
              >
                Attributes
              </th>
            </tr>
          </thead>
          <tbody>
            {/* Row 1 */}
            <tr style={{ opacity: row1Opacity, transform: `translateX(${row1X}px)` }}>
              <td style={{ padding: "12px", borderBottom: "1px solid #f1f2f3" }}>
                <input type="checkbox" />
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #f1f2f3" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 8,
                      background: "linear-gradient(135deg, #f6d365 0%, #e8a44a 100%)",
                      flexShrink: 0,
                    }}
                  />
                  <span style={{ fontWeight: 500, color: colors.text }}>
                    Coral Reef Collection Gold Bookcase
                  </span>
                </div>
              </td>
              <td
                style={{
                  padding: "12px",
                  fontSize: 13.5,
                  borderBottom: "1px solid #f1f2f3",
                }}
              >
                Klaussner
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #f1f2f3" }}>
                <span style={badge(colors.yellowBg, colors.yellowText)}>
                  No Category
                </span>
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #f1f2f3" }}></td>
              <td style={{ padding: "12px", borderBottom: "1px solid #f1f2f3" }}>
                <span style={{ fontSize: 13, color: colors.subdued, fontWeight: 500 }}>
                  0 filled
                </span>
              </td>
            </tr>

            {/* Row 2 */}
            <tr style={{ opacity: row2Opacity, transform: `translateX(${row2X}px)` }}>
              <td style={{ padding: "12px", borderBottom: "1px solid #f1f2f3" }}>
                <input type="checkbox" />
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #f1f2f3" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 8,
                      background: "linear-gradient(135deg, #89b4e0 0%, #5a8abf 100%)",
                      flexShrink: 0,
                    }}
                  />
                  <span style={{ fontWeight: 500, color: colors.text }}>
                    Granite Peak Collection Blue Bookcase
                  </span>
                </div>
              </td>
              <td
                style={{
                  padding: "12px",
                  fontSize: 13.5,
                  borderBottom: "1px solid #f1f2f3",
                }}
              >
                Klaussner
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #f1f2f3" }}>
                <span style={badge(colors.yellowBg, colors.yellowText)}>
                  No Category
                </span>
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #f1f2f3" }}></td>
              <td style={{ padding: "12px", borderBottom: "1px solid #f1f2f3" }}>
                <span style={{ fontSize: 13, color: colors.subdued, fontWeight: 500 }}>
                  0 filled
                </span>
              </td>
            </tr>

            {/* Row 3 */}
            <tr style={{ opacity: row3Opacity, transform: `translateX(${row3X}px)` }}>
              <td style={{ padding: "12px", borderBottom: "1px solid #f1f2f3" }}>
                <div style={{
                  width: 16,
                  height: 16,
                  borderRadius: 3,
                  border: frame >= 228 ? "none" : "1.5px solid #c9cccf",
                  background: frame >= 228 ? colors.blue : "#ffffff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}>
                  {frame >= 228 && (
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="2,5 4,7 8,3" />
                    </svg>
                  )}
                </div>
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #f1f2f3" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 8,
                      background: "linear-gradient(135deg, #c0c0c0 0%, #a8a8a8 100%)",
                      flexShrink: 0,
                    }}
                  />
                  <span style={{ fontWeight: 500, color: colors.text }}>
                    Soho Luxe Collection Silver Bedroom Set
                  </span>
                </div>
              </td>
              <td
                style={{
                  padding: "12px",
                  fontSize: 13.5,
                  borderBottom: "1px solid #f1f2f3",
                }}
              >
                Klaussner
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #f1f2f3" }}>
                <span style={badge(colors.blueBg, colors.blueText)}>
                  Bedroom Furniture Sets
                </span>
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #f1f2f3" }}>
                <span style={badge(colors.greenBg, colors.greenText)}>AI Done</span>
              </td>
              <td style={{ padding: "12px", borderBottom: "1px solid #f1f2f3" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 13, color: colors.subdued, fontWeight: 500 }}>
                    3 filled
                  </span>
                  <a
                    style={{
                      fontSize: 12.5,
                      color: colors.blue,
                      textDecoration: "none",
                      fontWeight: 500,
                    }}
                  >
                    Taxonomy
                  </a>
                  <a
                    style={{
                      fontSize: 12.5,
                      color: colors.blue,
                      textDecoration: "none",
                      fontWeight: 500,
                    }}
                  >
                    Preview
                  </a>
                </div>
              </td>
            </tr>

            {/* Row 4 */}
            <tr style={{ opacity: row4Opacity, transform: `translateX(${row4X}px)` }}>
              <td style={{ padding: "12px", borderBottom: "none" }}>
                <input type="checkbox" />
              </td>
              <td style={{ padding: "12px", borderBottom: "none" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 8,
                      background: "linear-gradient(135deg, #f0f0f0 0%, #d4d4d4 100%)",
                      flexShrink: 0,
                    }}
                  />
                  <span style={{ fontWeight: 500, color: colors.text }}>
                    Platinum Plaza Collection White TV Stand
                  </span>
                </div>
              </td>
              <td style={{ padding: "12px", fontSize: 13.5, borderBottom: "none" }}>
                Klaussner
              </td>
              <td style={{ padding: "12px", borderBottom: "none" }}>
                <span style={badge(colors.blueBg, colors.blueText)}>
                  Entertainment Centers & TV Stands
                </span>
              </td>
              <td style={{ padding: "12px", borderBottom: "none" }}>
                <span style={badge(colors.greenBg, colors.greenText)}>AI Done</span>
              </td>
              <td style={{ padding: "12px", borderBottom: "none" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 13, color: colors.subdued, fontWeight: 500 }}>
                    6 filled
                  </span>
                  <a
                    style={{
                      fontSize: 12.5,
                      color: colors.blue,
                      textDecoration: "none",
                      fontWeight: 500,
                    }}
                  >
                    Taxonomy
                  </a>
                  <a
                    style={{
                      fontSize: 12.5,
                      color: colors.blue,
                      textDecoration: "none",
                      fontWeight: 500,
                    }}
                  >
                    Preview
                  </a>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </AbsoluteFill>
  );
};
