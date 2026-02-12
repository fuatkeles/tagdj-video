import React from "react";
import { fontFamily } from "../styles";

/**
 * macOS-style browser window chrome wrapping UI content.
 * No entry animation - appears immediately and stays stable.
 */
export const BrowserMockup: React.FC<{
  url?: string;
  children: React.ReactNode;
  scale?: number;
}> = ({ url = "app.tagdj.com", children, scale = 0.72 }) => {
  return (
    <div
      style={{
        transform: `scale(${scale})`,
        transformOrigin: "center center",
        width: 1920,
        height: 1080,
        position: "relative",
      }}
    >
      {/* Window frame */}
      <div
        style={{
          background: "#ffffff",
          borderRadius: 12,
          overflow: "hidden",
          boxShadow:
            "0 25px 50px rgba(0,0,0,0.25), 0 0 0 1px rgba(0,0,0,0.05)",
        }}
      >
        {/* Title bar */}
        <div
          style={{
            height: 40,
            background: "#f6f6f6",
            borderBottom: "1px solid #e0e0e0",
            display: "flex",
            alignItems: "center",
            padding: "0 16px",
            gap: 8,
          }}
        >
          {/* Traffic lights */}
          <div style={{ display: "flex", gap: 7 }}>
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: "#ff5f57",
              }}
            />
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: "#febc2e",
              }}
            />
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: "#28c840",
              }}
            />
          </div>

          {/* URL bar */}
          <div
            style={{
              flex: 1,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                background: "#ffffff",
                border: "1px solid #ddd",
                borderRadius: 6,
                padding: "4px 16px",
                fontSize: 12,
                color: "#637381",
                fontFamily,
                minWidth: 280,
                textAlign: "center",
              }}
            >
              <svg
                width="10"
                height="12"
                viewBox="0 0 10 12"
                fill="none"
                style={{
                  display: "inline-block",
                  verticalAlign: "middle",
                  marginRight: 4,
                }}
              >
                <rect
                  x="0.5"
                  y="5"
                  width="9"
                  height="6.5"
                  rx="1.5"
                  stroke="#28c840"
                  strokeWidth="1"
                  fill="none"
                />
                <path
                  d="M2.5 5V3.5a2.5 2.5 0 0 1 5 0V5"
                  stroke="#28c840"
                  strokeWidth="1"
                  fill="none"
                />
              </svg>
              {url}
            </div>
          </div>

          {/* Spacer for symmetry */}
          <div style={{ width: 52 }} />
        </div>

        {/* Content */}
        <div
          style={{
            width: 1920,
            height: 1040,
            overflow: "hidden",
            position: "relative",
            background: "#ffffff",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};
