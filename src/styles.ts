import { CSSProperties } from "react";
import { loadFont } from "@remotion/google-fonts/Inter";

// Load Inter (Shopify Polaris font) with all weights used in the video
const { fontFamily: interFont } = loadFont("normal", [400, 500, 600, 700, 800]);

export const colors = {
  primary: "#5c6ac4",
  text: "#202223",
  subdued: "#637381",
  green: "#22c55e",
  greenBg: "#dcfce7",
  greenText: "#166534",
  red: "#ef4444",
  redBg: "#fef2f2",
  yellow: "#f59e0b",
  yellowBg: "#fef3c7",
  yellowText: "#92400e",
  blue: "#3b82f6",
  blueBg: "#dbeafe",
  blueText: "#1e40af",
  border: "#e1e3e5",
  bg: "#ffffff",
};

export const card: CSSProperties = {
  background: "#ffffff",
  borderRadius: 12,
  boxShadow:
    "0 0 0 1px rgba(63,63,68,0.05), 0 1px 3px 0 rgba(63,63,68,0.15)",
  padding: 20,
};

export const badge = (
  bg: string,
  color: string
): CSSProperties => ({
  display: "inline-flex",
  alignItems: "center",
  padding: "4px 10px",
  borderRadius: 10,
  fontSize: 13,
  fontWeight: 600,
  background: bg,
  color,
});

export const fontFamily = interFont;
