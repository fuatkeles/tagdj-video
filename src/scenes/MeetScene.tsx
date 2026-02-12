import { AbsoluteFill, useCurrentFrame, interpolate, Img, staticFile } from "remotion";
import { fontFamily } from "../styles";

export const MeetScene: React.FC = () => {
  const frame = useCurrentFrame();

  const meetOpacity = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const meetX = interpolate(frame, [0, 18], [-30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const tagdjOpacity = interpolate(frame, [10, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tagdjX = interpolate(frame, [10, 28], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const subtitleOpacity = interpolate(frame, [28, 42], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const subtitleY = interpolate(frame, [28, 42], [12, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const fadeOut = interpolate(frame, [115, 130], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });


  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        gap: 16,
        opacity: fadeOut,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "baseline",
          gap: 32,
          fontFamily,
          alignItems: "center",
        }}
      >
        <span
          style={{
            fontSize: 56,
            fontWeight: 500,
            color: "#202223",
            opacity: meetOpacity,
            transform: `translateX(${meetX}px)`,
            letterSpacing: -1,
          }}
        >
          Meet
        </span>
        <div
          style={{
            background: "#22388f",
            borderRadius: 14,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "4px 6px",
            opacity: tagdjOpacity,
            transform: `translateX(${tagdjX}px)`,
          }}
        >
          <Img
            src={staticFile("logo.png")}
            style={{
              height: 120,
              width: "auto",
              objectFit: "contain",
            }}
          />
        </div>
      </div>


      <div
        style={{
          fontFamily,
          fontSize: 20,
          fontWeight: 400,
          color: "#637381",
          letterSpacing: 2,
          textTransform: "uppercase",
          opacity: subtitleOpacity,
          transform: `translateY(${subtitleY}px)`,
          marginTop: 8,
        }}
      >
        AI-Powered Product Optimization
      </div>
    </AbsoluteFill>
  );
};
