import { AbsoluteFill, useCurrentFrame, interpolate, useVideoConfig } from "remotion";
import { fontFamily, card as cardStyle, colors, badge } from "../styles";

export const MetafieldsSelectScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Staggered animations for different elements
  const headerOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const headerY = interpolate(frame, [0, 15], [-30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const tabBarOpacity = interpolate(frame, [10, 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const loadCardY = interpolate(frame, [20, 35], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const loadCardOpacity = interpolate(frame, [20, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const statsOpacity = interpolate(frame, [30, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const selectionBarOpacity = interpolate(frame, [40, 55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const tableOpacity = interpolate(frame, [50, 65], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Count-up animations for stats
  const totalCount = Math.min(Math.round(interpolate(frame, [50, 80], [0, 252], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })), 252);

  const filledCount = 0;
  const partialCount = Math.min(Math.round(interpolate(frame, [50, 80], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })), 1);

  const emptyCount = Math.min(Math.round(interpolate(frame, [50, 80], [0, 251], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })), 251);

  // Product row animations
  const getRowAnimation = (index: number) => {
    const startFrame = 70 + index * 5;
    const endFrame = startFrame + 15;

    const opacity = interpolate(frame, [startFrame, endFrame], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    const x = interpolate(frame, [startFrame, endFrame], [-20, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    return { opacity, x };
  };

  const products = [
    { name: "Amber Waves Collection Blac...", vendor: "Universal Furni...", collection: "—", thumbClass: "thumb-1", icon: "▣" },
    { name: "Amber Waves Collection Brow...", vendor: "Universal Furni...", collection: "Living Room", thumbClass: "thumb-2", icon: "▥" },
    { name: "Amber Waves Collection Grey...", vendor: "Universal Furni...", collection: "—", thumbClass: "thumb-3", icon: "▤" },
    { name: "Amber Waves Collection Ivor...", vendor: "Universal Furni...", collection: "Bedroom", thumbClass: "thumb-4", icon: "▢" },
    { name: "Amber Waves Collection Maho...", vendor: "Universal Furni...", collection: "—", thumbClass: "thumb-5", icon: "▦" },
    { name: "Amber Waves Collection Slat...", vendor: "Universal Furni...", collection: "Dining", thumbClass: "thumb-6", icon: "▣" },
  ];

  const thumbGradients: { [key: string]: string } = {
    "thumb-1": "linear-gradient(135deg, #2d2d2d 0%, #4a4a4a 100%)",
    "thumb-2": "linear-gradient(135deg, #8B7355 0%, #C4A97D 100%)",
    "thumb-3": "linear-gradient(135deg, #6B7B8D 0%, #9AABB8 100%)",
    "thumb-4": "linear-gradient(135deg, #D4C5A9 0%, #E8DCC8 100%)",
    "thumb-5": "linear-gradient(135deg, #5C4033 0%, #8B6914 100%)",
    "thumb-6": "linear-gradient(135deg, #708090 0%, #A9B7C0 100%)",
  };

  return (
    <AbsoluteFill style={{ backgroundColor: "#f9fafb", fontFamily, padding: "40px 80px", display: "flex", flexDirection: "column", gap: 16 }}>

      {/* Header */}
      <div style={{ opacity: headerOpacity, transform: `translateY(${headerY}px)` }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, color: colors.text, marginBottom: 4 }}>
          AI Metafields
        </h1>
        <p style={{ fontSize: 14, color: colors.subdued, fontWeight: 400 }}>
          Optimize product metadata with AI • 635 credits remaining
        </p>
      </div>

      {/* Tab Bar */}
      <div style={{ ...cardStyle, opacity: tabBarOpacity, padding: 6, display: "flex", gap: 4 }}>
        <button style={{ padding: "10px 20px", fontSize: 14, fontWeight: 500, color: colors.subdued, borderRadius: 8, border: "none", background: "transparent", fontFamily }}>
          AI Optimization
        </button>
        <button style={{ padding: "10px 20px", fontSize: 14, fontWeight: 600, color: colors.text, borderRadius: 8, border: "none", background: "#f1f2f4", fontFamily }}>
          All Products 5510
        </button>
      </div>

      {/* Load Products Card */}
      <div style={{ ...cardStyle, opacity: loadCardOpacity, transform: `translateY(${loadCardY}px)` }}>
        <h3 style={{ fontSize: 16, fontWeight: 700, color: colors.text, marginBottom: 14 }}>
          Load Products from Shopify
        </h3>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <label style={{ fontSize: 12, fontWeight: 500, color: colors.subdued }}>Select Vendor</label>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", minWidth: 220, padding: "9px 14px", border: "1px solid #c9cccf", borderRadius: 8, fontSize: 14, color: colors.text, background: "#fff" }}>
              <span>Universal Furniture</span>
              <div style={{ width: 0, height: 0, borderLeft: "4px solid transparent", borderRight: "4px solid transparent", borderTop: "5px solid #637381", marginLeft: 12 }} />
            </div>
            <span style={{ fontSize: 12, color: "#8c9196", marginTop: 2 }}>Filter products by vendor</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <label style={{ fontSize: 12, fontWeight: 500, color: colors.subdued }}>Select Collection</label>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", minWidth: 220, padding: "9px 14px", border: "1px solid #c9cccf", borderRadius: 8, fontSize: 14, color: colors.text, background: "#fff" }}>
              <span>All Collections</span>
              <div style={{ width: 0, height: 0, borderLeft: "4px solid transparent", borderRight: "4px solid transparent", borderTop: "5px solid #637381", marginLeft: 12 }} />
            </div>
            <span style={{ fontSize: 12, color: "#8c9196", marginTop: 2 }}>Filter products by collection</span>
          </div>
          <button style={{ padding: "9px 22px", background: colors.text, color: "#fff", border: "none", borderRadius: 8, fontSize: 14, fontWeight: 600, fontFamily, marginTop: 18, whiteSpace: "nowrap" }}>
            Load Products
          </button>
        </div>
      </div>

      {/* Stats Row */}
      <div style={{ display: "flex", gap: 16, opacity: statsOpacity }}>
        {[
          { label: "Total", value: totalCount, dot: null },
          { label: "Filled", value: filledCount, dot: colors.green },
          { label: "Partial", value: partialCount, dot: colors.yellow },
          { label: "Empty", value: emptyCount, dot: colors.red },
        ].map((stat, idx) => (
          <div key={idx} style={{ flex: 1, ...cardStyle, padding: "18px 20px", border: "1px solid #e3e5e7" }}>
            <div style={{ fontSize: 13, color: colors.subdued, fontWeight: 500, display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
              {stat.dot && <div style={{ width: 8, height: 8, borderRadius: "50%", background: stat.dot }} />}
              {stat.label}
            </div>
            <div style={{ fontSize: 32, fontWeight: 700, color: colors.text }}>
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      {/* Selection Bar */}
      <div style={{ ...cardStyle, display: "flex", alignItems: "center", justifyContent: "space-between", opacity: selectionBarOpacity }}>
        <span style={{ fontSize: 14, fontWeight: 500, color: colors.text }}>4 products selected</span>
        <button style={{ padding: "9px 22px", background: frame >= 160 ? "#22388f" : colors.text, color: "#fff", border: "none", borderRadius: 8, fontSize: 14, fontWeight: 600, fontFamily, transform: frame >= 160 && frame < 168 ? "scale(0.95)" : "scale(1)" }}>
          Extract Metafields
        </button>
      </div>

      {/* Product Table */}
      <div style={{ ...cardStyle, flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", opacity: tableOpacity }}>

        {/* Toolbar */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 14px", border: "1px solid #c9cccf", borderRadius: 8, minWidth: 280, background: "#fff" }}>
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
              <path d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z" fill="#8c9196"/>
            </svg>
            <span style={{ fontSize: 14, color: "#8c9196" }}>Search products...</span>
          </div>
          <button style={{ padding: "8px 14px", border: "1px solid #c9cccf", borderRadius: 8, background: "#fff", fontSize: 13, fontWeight: 500, color: colors.text, fontFamily }}>
            Add filter <span style={{ fontSize: 15 }}>+</span>
          </button>
          <div style={{ fontSize: 13, color: colors.subdued, fontWeight: 500, marginLeft: "auto", display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 18, height: 18, border: "2px solid #202223", borderRadius: 4, background: "#202223", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: 10, height: 2, background: "#fff", borderRadius: 1 }} />
            </div>
            4 selected
          </div>
        </div>

        {/* Table */}
        <div style={{ flex: 1, overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid #e3e5e7" }}>
                <th style={{ textAlign: "left", fontSize: 12, fontWeight: 600, color: colors.subdued, textTransform: "uppercase", letterSpacing: 0.5, padding: "10px 12px", width: 40 }}>
                  <div style={{ width: 18, height: 18, border: "2px solid #8c9196", borderRadius: 4 }} />
                </th>
                <th style={{ textAlign: "left", fontSize: 12, fontWeight: 600, color: colors.subdued, textTransform: "uppercase", letterSpacing: 0.5, padding: "10px 12px" }}>Product</th>
                <th style={{ textAlign: "left", fontSize: 12, fontWeight: 600, color: colors.subdued, textTransform: "uppercase", letterSpacing: 0.5, padding: "10px 12px" }}>Vendor</th>
                <th style={{ textAlign: "left", fontSize: 12, fontWeight: 600, color: colors.subdued, textTransform: "uppercase", letterSpacing: 0.5, padding: "10px 12px" }}>Collection</th>
                <th style={{ textAlign: "left", fontSize: 12, fontWeight: 600, color: colors.subdued, textTransform: "uppercase", letterSpacing: 0.5, padding: "10px 12px" }}>Status</th>
                <th style={{ textAlign: "left", fontSize: 12, fontWeight: 600, color: colors.subdued, textTransform: "uppercase", letterSpacing: 0.5, padding: "10px 12px" }}>Active</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product, idx) => {
                const rowAnim = getRowAnimation(idx);
                const isSelected = idx < 4;
                const iconColor = ["thumb-2", "thumb-4"].includes(product.thumbClass) ? "#555" : "#fff";

                return (
                  <tr
                    key={idx}
                    style={{
                      borderBottom: "1px solid #f1f2f4",
                      background: isSelected ? "#f0f5ff" : "transparent",
                      opacity: rowAnim.opacity,
                      transform: `translateX(${rowAnim.x}px)`
                    }}
                  >
                    <td style={{ padding: "10px 12px", fontSize: 14, color: colors.text }}>
                      <div style={{
                        width: 18,
                        height: 18,
                        border: isSelected ? "2px solid #202223" : "2px solid #c9cccf",
                        borderRadius: 4,
                        background: isSelected ? "#202223" : "transparent",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                      }}>
                        {isSelected && (
                          <div style={{ width: 10, height: 6, borderLeft: "2px solid #fff", borderBottom: "2px solid #fff", transform: "rotate(-45deg) translateY(-1px)" }} />
                        )}
                      </div>
                    </td>
                    <td style={{ padding: "10px 12px", fontSize: 14, color: colors.text }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{
                          width: 40,
                          height: 40,
                          borderRadius: 8,
                          background: thumbGradients[product.thumbClass],
                          flexShrink: 0,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 18,
                          opacity: 0.8,
                          color: iconColor
                        }}>
                          {product.icon}
                        </div>
                        <span style={{ fontWeight: 500, maxWidth: 280, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                          {product.name}
                        </span>
                      </div>
                    </td>
                    <td style={{ padding: "10px 12px", fontSize: 14, color: colors.subdued, maxWidth: 160, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {product.vendor}
                    </td>
                    <td style={{ padding: "10px 12px", fontSize: 14, color: "#8c9196", whiteSpace: "nowrap" }}>
                      {product.collection}
                    </td>
                    <td style={{ padding: "10px 12px", fontSize: 14, color: colors.text, whiteSpace: "nowrap" }}>
                      <span style={{ ...badge(colors.redBg, colors.red) }}>Empty</span>
                    </td>
                    <td style={{ padding: "10px 12px", fontSize: 14, color: colors.text, whiteSpace: "nowrap" }}>
                      <span style={{ ...badge(colors.greenBg, colors.green) }}>Active</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </AbsoluteFill>
  );
};
