import { AbsoluteFill, useCurrentFrame, interpolate, useVideoConfig } from "remotion";
import { fontFamily, card as cardStyle, colors } from "../styles";

export const MetafieldsProcessScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Progress bar animation: 0% to 50% over 90 frames (3 seconds at 30fps)
  const progressPercent = Math.min(Math.round(interpolate(frame, [0, 90], [0, 50], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })), 50);

  // Count-up animations
  const productsDone = Math.min(Math.round(interpolate(frame, [0, 90], [0, 2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })), 2);

  const successCount = Math.min(Math.round(interpolate(frame, [0, 90], [0, 3], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })), 3);

  // Checklist item animations (staggered)
  const getChecklistItemOpacity = (index: number) => {
    const startFrame = 12 + index * 9;
    const endFrame = startFrame + 12;

    return interpolate(frame, [startFrame, endFrame], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  };

  const getChecklistItemX = (index: number) => {
    const startFrame = 12 + index * 9;
    const endFrame = startFrame + 12;

    return interpolate(frame, [startFrame, endFrame], [-10, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  };

  const checklistItems = [
    "Extracts ALL information from product description",
    "Fills ALL existing metafield definitions with relevant data",
    "Only saves fields with actual values (no empty fields)",
    "Dimensions, materials, colors, style, and all specifications",
    "Optimized for AI platforms (ChatGPT, Perplexity, Claude, Google AI)",
  ];

  // Spinner rotation
  const spinnerRotation = (frame * 12) % 360;

  return (
    <AbsoluteFill style={{ backgroundColor: "#f9fafb", fontFamily, padding: "32px 80px", display: "flex", flexDirection: "column", gap: 16 }}>

      {/* Header */}
      <div style={{ marginBottom: 4 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, color: colors.text, marginBottom: 4 }}>
          AI Metafields
        </h1>
        <div style={{ fontSize: 14, color: colors.subdued }}>
          Optimize product metadata with AI • 635 credits remaining
        </div>
      </div>

      {/* Progress Card */}
      <div style={cardStyle}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 40, height: 40, background: colors.blue, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
              </svg>
            </div>
            <span style={{ fontSize: 16, fontWeight: 700, color: colors.text }}>
              Processing Products - {progressPercent}% Complete
            </span>
          </div>
          <button style={{ background: colors.red, color: "#fff", border: "none", borderRadius: 6, padding: "8px 18px", fontSize: 14, fontWeight: 600, fontFamily }}>
            Stop Optimization
          </button>
        </div>

        <div style={{ width: "100%", height: 20, background: "#e5e7eb", borderRadius: 10, overflow: "hidden", marginBottom: 12 }}>
          <div style={{ height: "100%", width: `${progressPercent}%`, background: "#93c5fd", borderRadius: 10, transition: "width 0.3s ease-out" }} />
        </div>

        <div style={{ fontSize: 14, fontWeight: 700, color: colors.text, marginBottom: 4 }}>
          Progress: {productsDone} / 4 products
        </div>
        <div style={{ fontSize: 13, color: colors.subdued, marginBottom: 12 }}>
          Currently processing: Portable Bluetooth Speaker - Matte Black
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 24, marginBottom: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: colors.text }}>
            <div style={{ width: 18, height: 18, borderRadius: "50%", background: colors.green, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="white">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
              </svg>
            </div>
            <span>{successCount} successful</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: colors.text }}>
            <div style={{ width: 18, height: 18, borderRadius: "50%", background: colors.red, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="white">
                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z"/>
              </svg>
            </div>
            <span>0 errors</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: colors.text }}>
            <div style={{ width: 18, height: 18, borderRadius: "50%", background: "#9ca3af", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="white">
                <circle cx="12" cy="12" r="5"/>
              </svg>
            </div>
            <span>0 skipped</span>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10, background: "#eff6ff", borderRadius: 8, padding: "10px 14px" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="#3b82f6">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
          </svg>
          <span style={{ fontSize: 13, color: colors.blue, lineHeight: 1.4 }}>
            You can safely refresh or close this page - the optimization will continue in the background!
          </span>
        </div>
      </div>

      {/* Tab Bar */}
      <div style={{ ...cardStyle, padding: 0, display: "flex", alignItems: "stretch", borderRadius: 12, overflow: "hidden" }}>
        <div style={{ padding: "14px 24px", fontSize: 14, fontWeight: 600, color: colors.text, borderBottom: `3px solid ${colors.blue}` }}>
          AI Optimization
        </div>
        <div style={{ padding: "14px 24px", fontSize: 14, fontWeight: 500, color: colors.subdued, borderBottom: "3px solid transparent" }}>
          All Products 5510
        </div>
      </div>

      {/* Main Row */}
      <div style={{ display: "flex", gap: 16, flex: 1, minHeight: 0 }}>

        {/* AI Optimization Card */}
        <div style={{ ...cardStyle, flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: colors.text, marginBottom: 6 }}>
            AI Optimization
          </h2>
          <div style={{ fontSize: 13, color: colors.subdued, marginBottom: 14, lineHeight: 1.4 }}>
            AI analyzes product descriptions and extracts ALL available information:
          </div>

          <ul style={{ listStyle: "none", marginBottom: 16, padding: 0 }}>
            {checklistItems.map((item, idx) => {
              const itemOpacity = getChecklistItemOpacity(idx);
              const itemX = getChecklistItemX(idx);

              return (
                <li
                  key={idx}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    fontSize: 13,
                    color: colors.text,
                    padding: "5px 0",
                    opacity: itemOpacity,
                    transform: `translateX(${itemX}px)`
                  }}
                >
                  <div style={{ width: 20, height: 20, background: colors.green, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
                    </svg>
                  </div>
                  {item}
                </li>
              );
            })}
          </ul>

          <div style={{ marginBottom: 12 }}>
            <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: colors.text, marginBottom: 6 }}>
              Select Vendor (Brand/Manufacturer)
            </label>
            <select style={{ width: "100%", padding: "8px 12px", border: "1px solid #e1e3e5", borderRadius: 8, fontSize: 13, color: colors.text, background: "#fff", fontFamily }}>
              <option>EcoTech</option>
            </select>
          </div>

          <div style={{ marginBottom: 12 }}>
            <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: colors.text, marginBottom: 6 }}>
              Select Collection
            </label>
            <select style={{ width: "100%", padding: "8px 12px", border: "1px solid #e1e3e5", borderRadius: 8, fontSize: 13, color: colors.text, background: "#fff", fontFamily }}>
              <option>All Collections</option>
            </select>
          </div>

          <div style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 12 }}>
            <input type="checkbox" checked style={{ width: 18, height: 18, accentColor: colors.blue, marginTop: 1, flexShrink: 0 }} readOnly />
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: colors.text }}>Save for Review (recommended)</div>
              <div style={{ fontSize: 12, color: colors.subdued, marginTop: 2 }}>
                Products will be saved as drafts so you can review the AI-generated metafields before publishing.
              </div>
            </div>
          </div>

          <button
            disabled
            style={{
              width: "100%",
              padding: 10,
              border: "none",
              borderRadius: 8,
              background: "#d1d5db",
              color: "#9ca3af",
              fontSize: 14,
              fontWeight: 600,
              fontFamily,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8
            }}
          >
            <div style={{
              width: 16,
              height: 16,
              border: "2.5px solid #9ca3af",
              borderTopColor: "transparent",
              borderRadius: "50%",
              flexShrink: 0,
              transform: `rotate(${spinnerRotation}deg)`
            }} />
            Processing...
          </button>
        </div>

        {/* Processing Card */}
        <div style={{ ...cardStyle, width: 420, flexShrink: 0, display: "flex", flexDirection: "column" }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: colors.text, marginBottom: 12 }}>
            Processing Products...
          </h3>

          {/* Indeterminate progress bar */}
          <div style={{ width: "100%", height: 6, background: "#e5e7eb", borderRadius: 3, overflow: "hidden", marginBottom: 14, position: "relative" }}>
            <div style={{
              position: "absolute",
              top: 0,
              left: `${(frame * 2) % 140 - 40}%`,
              width: "40%",
              height: "100%",
              background: colors.blue,
              borderRadius: 3
            }} />
          </div>

          <p style={{ fontSize: 13, color: colors.subdued, lineHeight: 1.5 }}>
            Generating ~10 unique, relevant metafields for each product using CONAIS AI. Each product will get its own tailored set of metafields.
          </p>
        </div>

      </div>

    </AbsoluteFill>
  );
};
