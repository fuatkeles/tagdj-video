import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  useVideoConfig,
} from "remotion";
import { fontFamily, card as cardStyle, colors, badge } from "../styles";

export const CategoryApprovalScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Preview header card fade in (0-20)
  const headerOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Product card slide up (15-35)
  const cardOpacity = interpolate(frame, [15, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cardY = interpolate(frame, [15, 35], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Thumbnail fade in (20-30)
  const thumbOpacity = interpolate(frame, [20, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Product name fade in (25-35)
  const nameOpacity = interpolate(frame, [25, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Category breadcrumb slide from left (35-50)
  const breadcrumbOpacity = interpolate(frame, [35, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const breadcrumbX = interpolate(frame, [35, 50], [-20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Attributes matched text (45-55)
  const attrsTextOpacity = interpolate(frame, [45, 55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Pending badge (45-55)
  const badgeOpacity = interpolate(frame, [45, 55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Attribute rows staggered (55-95)
  const attr1Opacity = interpolate(frame, [55, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const attr1Y = interpolate(frame, [55, 70], [8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const attr2Opacity = interpolate(frame, [70, 85], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const attr2Y = interpolate(frame, [70, 85], [8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const attr3Opacity = interpolate(frame, [85, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const attr3Y = interpolate(frame, [85, 100], [8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Action buttons (105-125)
  const buttonsOpacity = interpolate(frame, [105, 125], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const buttonsY = interpolate(frame, [105, 125], [12, 0], {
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
        justifyContent: "center",
        padding: "60px 200px",
        gap: 16,
      }}
    >
      {/* Preview Results Header */}
      <div
        style={{
          width: "100%",
          maxWidth: 1100,
          ...cardStyle,
          padding: "16px 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          opacity: headerOpacity,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 16, fontWeight: 700, color: "#1a1a1a" }}>
            Preview Results
          </span>
          <span style={badge("#f1f1f1", "#616161")}>1 product</span>
          <span style={badge(colors.yellowBg, colors.yellowText)}>1 pending</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <button
            style={{
              border: "1.5px solid #8c9196",
              background: "transparent",
              color: "#1a1a1a",
              fontFamily,
              fontSize: 13,
              fontWeight: 600,
              padding: "7px 16px",
              borderRadius: 8,
              cursor: "pointer",
            }}
          >
            Approve All
          </button>
          <a
            style={{
              fontSize: 13,
              color: "#8c9196",
              textDecoration: "none",
              cursor: "pointer",
              fontWeight: 500,
            }}
          >
            Clear Preview
          </a>
        </div>
      </div>

      {/* Product Result Card */}
      <div
        style={{
          width: "100%",
          maxWidth: 1100,
          ...cardStyle,
          opacity: cardOpacity,
          transform: `translateY(${cardY}px)`,
        }}
      >
        {/* Card Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginBottom: 20,
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              minWidth: 48,
              borderRadius: 6,
              background: "linear-gradient(135deg, #c0c0c0 0%, #a8a8a8 100%)",
              overflow: "hidden",
              opacity: thumbOpacity,
            }}
          />
          <span
            style={{
              fontSize: 15,
              fontWeight: 700,
              color: "#1a1a1a",
              whiteSpace: "nowrap",
              opacity: nameOpacity,
            }}
          >
            Soho Luxe Collection Silver Bedroom Set
          </span>
          <span
            style={{
              ...badge(colors.blueBg, colors.blueText),
              fontSize: 12,
              padding: "4px 10px",
              borderRadius: 6,
              whiteSpace: "nowrap",
              opacity: breadcrumbOpacity,
              transform: `translateX(${breadcrumbX}px)`,
            }}
          >
            Furniture &gt; Furniture Sets &gt; Bedroom Furniture Sets
          </span>
          <span
            style={{
              fontSize: 12,
              color: "#8c9196",
              whiteSpace: "nowrap",
              opacity: attrsTextOpacity,
            }}
          >
            3/3 attributes matched
          </span>
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 12 }}>
            <span
              style={{
                ...badge(colors.yellowBg, colors.yellowText),
                whiteSpace: "nowrap",
                opacity: badgeOpacity,
              }}
            >
              Pending Review
            </span>
            <span style={{ fontSize: 16, color: "#8c9196", cursor: "pointer" }}>
              &#8963;
            </span>
          </div>
        </div>

        {/* Matched Attributes */}
        <div
          style={{
            paddingLeft: 62,
            display: "flex",
            flexDirection: "column",
            gap: 12,
            marginBottom: 22,
          }}
        >
          {/* Attribute 1 */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              opacity: attr1Opacity,
              transform: `translateY(${attr1Y}px)`,
            }}
          >
            <span
              style={{
                background: colors.greenBg,
                color: colors.greenText,
                fontSize: 12,
                fontWeight: 700,
                padding: "3px 8px",
                borderRadius: 6,
                whiteSpace: "nowrap",
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.5"
                style={{ width: 12, height: 12 }}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 12.75l6 6 9-13.5"
                />
              </svg>
              Matched
            </span>
            <span style={{ fontSize: 14, fontWeight: 600, color: "#1a1a1a" }}>
              Color
            </span>
            <span style={{ fontSize: 14, fontWeight: 400, color: "#616161" }}>
              Silver
            </span>
          </div>

          {/* Attribute 2 */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              opacity: attr2Opacity,
              transform: `translateY(${attr2Y}px)`,
            }}
          >
            <span
              style={{
                background: colors.greenBg,
                color: colors.greenText,
                fontSize: 12,
                fontWeight: 700,
                padding: "3px 8px",
                borderRadius: 6,
                whiteSpace: "nowrap",
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.5"
                style={{ width: 12, height: 12 }}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 12.75l6 6 9-13.5"
                />
              </svg>
              Matched
            </span>
            <span style={{ fontSize: 14, fontWeight: 600, color: "#1a1a1a" }}>
              Mounting type
            </span>
            <span style={{ fontSize: 14, fontWeight: 400, color: "#616161" }}>
              Free-standing, Floor
            </span>
          </div>

          {/* Attribute 3 */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              opacity: attr3Opacity,
              transform: `translateY(${attr3Y}px)`,
            }}
          >
            <span
              style={{
                background: colors.greenBg,
                color: colors.greenText,
                fontSize: 12,
                fontWeight: 700,
                padding: "3px 8px",
                borderRadius: 6,
                whiteSpace: "nowrap",
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.5"
                style={{ width: 12, height: 12 }}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 12.75l6 6 9-13.5"
                />
              </svg>
              Matched
            </span>
            <span style={{ fontSize: 14, fontWeight: 600, color: "#1a1a1a" }}>
              Furniture/Fixture material
            </span>
            <span style={{ fontSize: 14, fontWeight: 400, color: "#616161" }}>
              Synthetic, Fabric
            </span>
          </div>
        </div>

        {/* Separator */}
        <div
          style={{
            height: 1,
            background: "#e4e5e7",
            margin: "0 0 16px 0",
          }}
        />

        {/* Action Buttons */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            paddingLeft: 62,
            opacity: buttonsOpacity,
            transform: `translateY(${buttonsY}px)`,
          }}
        >
          <button
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              background: colors.greenText,
              color: "#ffffff",
              fontFamily,
              fontSize: 13,
              fontWeight: 600,
              padding: "8px 16px",
              border: "none",
              borderRadius: 6,
              cursor: "pointer",
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.5"
              style={{ width: 14, height: 14 }}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.5 12.75l6 6 9-13.5"
              />
            </svg>
            Approve
          </button>
          <button
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              background: "transparent",
              color: colors.red,
              fontFamily,
              fontSize: 13,
              fontWeight: 600,
              padding: "8px 16px",
              border: `1.5px solid ${colors.red}`,
              borderRadius: 6,
              cursor: "pointer",
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.5"
              style={{ width: 14, height: 14 }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
            Reject
          </button>
        </div>
      </div>
    </AbsoluteFill>
  );
};
