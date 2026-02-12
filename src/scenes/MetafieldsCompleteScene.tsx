import { AbsoluteFill, useCurrentFrame, interpolate, useVideoConfig } from "remotion";
import { fontFamily, colors } from "../styles";

export const MetafieldsCompleteScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Overlay fade in
  const overlayOpacity = interpolate(frame, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Modal scale and fade in
  const modalScale = interpolate(frame, [3, 12], [0.9, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const modalOpacity = interpolate(frame, [3, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Success banner slide in
  const bannerHeight = interpolate(frame, [12, 20], [0, 60], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const bannerOpacity = interpolate(frame, [12, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Summary cards animation
  const getCardAnimation = (index: number) => {
    const startFrame = 18 + index * 6;
    const endFrame = startFrame + 9;

    const opacity = interpolate(frame, [startFrame, endFrame], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    const y = interpolate(frame, [startFrame, endFrame], [8, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    return { opacity, y };
  };

  // Product list items animation
  const getProductAnimation = (index: number) => {
    const startFrame = 36 + index * 6;
    const endFrame = startFrame + 8;

    const opacity = interpolate(frame, [startFrame, endFrame], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    const x = interpolate(frame, [startFrame, endFrame], [-6, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    // Checkmark draw animation
    const checkProgress = interpolate(frame, [startFrame + 3, startFrame + 12], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    return { opacity, x, checkProgress };
  };

  // Footer fade in
  const footerOpacity = interpolate(frame, [63, 72], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const products = [
    "Amber Waves Collection Black Ottoman",
    "Canvas Weekender Duffel Bag",
    "Portable Bluetooth Speaker - Matte Black",
    "Atlantic Crest Collection White Bookcase",
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "transparent", fontFamily, display: "flex", alignItems: "center", justifyContent: "center" }}>


      {/* Modal */}
      <div style={{
        width: 550,
        background: "#ffffff",
        borderRadius: 14,
        boxShadow: "0 4px 24px rgba(0, 0, 0, 0.15)",
        padding: 24,
        position: "relative",
        opacity: modalOpacity,
        transform: `scale(${modalScale})`,
        zIndex: 10
      }}>

        {/* Close button */}
        <button style={{
          position: "absolute",
          top: 16,
          right: 16,
          width: 32,
          height: 32,
          border: "none",
          background: "transparent",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 6,
          color: colors.subdued
        }}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="5" x2="15" y2="15"/>
            <line x1="15" y1="5" x2="5" y2="15"/>
          </svg>
        </button>

        {/* Title */}
        <h2 style={{ fontSize: 20, fontWeight: 700, color: colors.text, marginBottom: 16, paddingRight: 32 }}>
          Optimization Complete!
        </h2>

        {/* Success banner */}
        <div style={{
          background: colors.greenBg,
          border: "1px solid #86efac",
          borderRadius: 10,
          padding: bannerHeight > 0 ? "12px 16px" : 0,
          display: "flex",
          alignItems: "center",
          gap: 10,
          marginBottom: 20,
          overflow: "hidden",
          maxHeight: bannerHeight,
          opacity: bannerOpacity
        }}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke={colors.greenText} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="4,10 8,14 16,6"/>
          </svg>
          <span style={{ fontSize: 14, fontWeight: 600, color: colors.greenText }}>
            Successfully optimized 4 products!
          </span>
        </div>

        {/* Progress Summary heading */}
        <div style={{ fontSize: 16, fontWeight: 700, color: colors.text, marginBottom: 14 }}>
          Progress Summary
        </div>

        {/* Summary cards */}
        <div>

          {/* Card 1: Successful */}
          {(() => {
            const cardAnim = getCardAnimation(0);
            return (
              <div style={{
                border: "1px solid #e1e3e5",
                borderRadius: 10,
                padding: 14,
                marginBottom: 12,
                opacity: cardAnim.opacity,
                transform: `translateY(${cardAnim.y}px)`
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 24, height: 24, borderRadius: "50%", background: "#16a34a", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="3,7 6,10 11,4"/>
                    </svg>
                  </div>
                  <span style={{ fontSize: 14, fontWeight: 600, color: colors.text, flex: 1 }}>Successful</span>
                  <span style={{
                    minWidth: 28,
                    height: 28,
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 13,
                    fontWeight: 600,
                    background: colors.greenBg,
                    color: colors.greenText,
                    flexShrink: 0
                  }}>
                    4
                  </span>
                </div>
                <ul style={{ marginTop: 12, paddingLeft: 34, listStyle: "none" }}>
                  {products.map((product, idx) => {
                    const prodAnim = getProductAnimation(idx);
                    return (
                      <li
                        key={idx}
                        style={{
                          fontSize: 13,
                          color: "#4b5563",
                          padding: "4px 0",
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                          opacity: prodAnim.opacity,
                          transform: `translateX(${prodAnim.x}px)`
                        }}
                      >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                          <polyline
                            points="3,8 6,11 13,4"
                            strokeDasharray="20"
                            strokeDashoffset={20 * (1 - prodAnim.checkProgress)}
                          />
                        </svg>
                        {product}
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })()}

          {/* Card 2: Skipped */}
          {(() => {
            const cardAnim = getCardAnimation(1);
            return (
              <div style={{
                border: "1px solid #e1e3e5",
                borderRadius: 10,
                padding: 14,
                marginBottom: 12,
                opacity: cardAnim.opacity,
                transform: `translateY(${cardAnim.y}px)`
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 24, height: 24, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#9ca3af" }} />
                  </div>
                  <span style={{ fontSize: 14, fontWeight: 600, color: colors.text, flex: 1 }}>Skipped (already filled)</span>
                  <span style={{
                    minWidth: 28,
                    height: 28,
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 13,
                    fontWeight: 600,
                    background: "#f3f4f6",
                    color: colors.subdued,
                    flexShrink: 0
                  }}>
                    0
                  </span>
                </div>
              </div>
            );
          })()}

          {/* Card 3: Errors */}
          {(() => {
            const cardAnim = getCardAnimation(2);
            return (
              <div style={{
                border: "1px solid #e1e3e5",
                borderRadius: 10,
                padding: 14,
                marginBottom: 12,
                opacity: cardAnim.opacity,
                transform: `translateY(${cardAnim.y}px)`
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 24, height: 24, borderRadius: "50%", background: colors.red, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="4" y1="4" x2="10" y2="10"/>
                      <line x1="10" y1="4" x2="4" y2="10"/>
                    </svg>
                  </div>
                  <span style={{ fontSize: 14, fontWeight: 600, color: colors.text, flex: 1 }}>Errors</span>
                  <span style={{
                    minWidth: 28,
                    height: 28,
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 13,
                    fontWeight: 600,
                    background: colors.redBg,
                    color: colors.red,
                    flexShrink: 0
                  }}>
                    0
                  </span>
                </div>
              </div>
            );
          })()}

        </div>

        {/* Footer with Close button */}
        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 20, opacity: footerOpacity }}>
          <button style={{
            background: colors.text,
            color: "#ffffff",
            border: "none",
            borderRadius: 6,
            padding: "8px 20px",
            fontSize: 14,
            fontWeight: 600,
            fontFamily
          }}>
            Close
          </button>
        </div>

      </div>

    </AbsoluteFill>
  );
};
