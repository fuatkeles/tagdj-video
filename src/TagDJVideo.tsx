import { AbsoluteFill, Sequence, useCurrentFrame, interpolate, Audio, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";

import { DarkBackground } from "./components/DarkBackground";
import { BrowserMockup } from "./components/BrowserMockup";
import { CameraZoom } from "./components/CameraZoom";
import { AnimatedCursor } from "./components/AnimatedCursor";
import { LogoWatermark } from "./components/LogoWatermark";
import { HookScene } from "./scenes/HookScene";
import { ProblemScene } from "./components/ProblemScene";
import { MeetScene } from "./scenes/MeetScene";
import { DashboardScene } from "./scenes/DashboardScene";
import { DescriptionScene } from "./scenes/DescriptionScene";
import { MetafieldsSelectScene } from "./scenes/MetafieldsSelectScene";
import { MetafieldsProcessScene } from "./scenes/MetafieldsProcessScene";
import { MetafieldsCompleteScene } from "./scenes/MetafieldsCompleteScene";
import { CategoryScene } from "./scenes/CategoryScene";
import { CategoryApprovalScene } from "./scenes/CategoryApprovalScene";
import { SeoSelectScene } from "./scenes/SeoSelectScene";
import { SeoApprovalScene } from "./scenes/SeoApprovalScene";
import { ReadinessFinaleScene } from "./scenes/ReadinessFinaleScene";
import { CTAScene } from "./components/CTAScene";
import { fontFamily } from "./styles";

const T = 20; // transition overlap frames

// ============================================
// WRAPPED SCENES
// Flow: show graphic → slide graphic up → text appears below → next scene
// ============================================

// 4. Dashboard - show UI → slide UP → text at BOTTOM
const DashboardDemo: React.FC = () => {
  const frame = useCurrentFrame();

  const mockupY = interpolate(frame, [155, 183], [0, -130], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const mockupScale = interpolate(frame, [155, 183], [1, 0.80], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const textOpacity = interpolate(frame, [188, 210], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const textSlide = interpolate(frame, [188, 210], [50, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <DarkBackground />
      <LogoWatermark />
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `translateY(${mockupY}px) scale(${mockupScale})`,
          transformOrigin: "center center",
        }}
      >
        <BrowserMockup url="app.tagdj.com/dashboard">
          <DashboardScene />
        </BrowserMockup>
      </AbsoluteFill>
      <div
        style={{
          position: "absolute",
          bottom: 120,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          opacity: textOpacity,
          transform: `translateY(${textSlide}px)`,
          fontFamily,
        }}
      >
        <div style={{ fontSize: 36, fontWeight: 500, color: "#202223", lineHeight: 1.3, letterSpacing: -0.5 }}>
          5,702 products managed from
        </div>
        <div style={{ fontSize: 44, fontWeight: 800, color: "#22388f", lineHeight: 1.3, letterSpacing: -0.5 }}>
          one dashboard
        </div>
      </div>
    </AbsoluteFill>
  );
};

// 5. AI Descriptions - overview → zoom to Approve → click → slide LEFT → text on RIGHT
const DescriptionDemo: React.FC = () => {
  const frame = useCurrentFrame();

  // Mockup slides LEFT after zoom-out
  const mockupX = interpolate(frame, [265, 290], [0, -200], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const mockupScale = interpolate(frame, [265, 290], [1, 0.75], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Text appears on RIGHT side
  const textOpacity = interpolate(frame, [295, 315], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const textSlide = interpolate(frame, [295, 315], [80, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <DarkBackground />
      <LogoWatermark />
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `translateX(${mockupX}px) scale(${mockupScale})`,
          transformOrigin: "center center",
        }}
      >
        <CameraZoom
          keyframes={[
            { frame: 0, scale: 1, x: 0, y: 0 },
            { frame: 50, scale: 1, x: 0, y: 0 },
            { frame: 90, scale: 1.8, x: -250, y: -50 },
            { frame: 140, scale: 1.8, x: -250, y: -50 },
            { frame: 180, scale: 1.9, x: 300, y: -180 },
            { frame: 225, scale: 1.9, x: 300, y: -180 },
            { frame: 260, scale: 1, x: 0, y: 0 },
            { frame: 480, scale: 1, x: 0, y: 0 },
          ]}
        >
          <BrowserMockup url="app.tagdj.com/descriptions">
            <DescriptionScene />
          </BrowserMockup>
        </CameraZoom>
        <AnimatedCursor
          startX={600}
          startY={400}
          targetX={530}
          targetY={570}
          moveStartFrame={170}
          clickFrame={200}
        />
      </AbsoluteFill>
      <div
        style={{
          position: "absolute",
          right: 60,
          top: "50%",
          width: 380,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          opacity: textOpacity,
          transform: `translateY(-50%) translateX(${textSlide}px)`,
          fontFamily,
        }}
      >
        <div style={{ fontSize: 36, fontWeight: 500, color: "#202223", lineHeight: 1.3, letterSpacing: -0.5 }}>
          Compare side by side,
        </div>
        <div style={{ fontSize: 44, fontWeight: 800, color: "#22388f", lineHeight: 1.3, letterSpacing: -0.5 }}>
          then approve
        </div>
      </div>
    </AbsoluteFill>
  );
};

// 6. Metafields - 3 sub-scenes with cross-dissolve → slide up → text
const MetafieldsFlow: React.FC = () => {
  const frame = useCurrentFrame();

  // Cross-dissolve opacity between sub-scenes
  const opacity1 = interpolate(frame, [175, 200], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity2 =
    frame >= 180 && frame < 360
      ? interpolate(frame, [180, 200, 325, 350], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;
  const opacity3 =
    frame >= 330
      ? interpolate(frame, [330, 350], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  // Slide LEFT after last sub-scene
  const mockupX = interpolate(frame, [385, 410], [0, -180], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const mockupScale = interpolate(frame, [385, 410], [1, 0.85], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Text slides in from RIGHT
  const textOpacity = interpolate(frame, [413, 431], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const textSlide = interpolate(frame, [413, 431], [80, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <DarkBackground />
      <LogoWatermark />

      {/* Mockup container - slides LEFT at end */}
      <AbsoluteFill
        style={{
          transform: `translateX(${mockupX}px) scale(${mockupScale})`,
          transformOrigin: "center center",
        }}
      >
        {/* Sub-scene 1: Select products → zoom to Extract Metafields → click */}
        {frame < 210 && (
          <AbsoluteFill
            style={{
              opacity: opacity1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Sequence from={0} durationInFrames={210}>
              <CameraZoom
                keyframes={[
                  { frame: 0, scale: 1, x: 0, y: 0 },
                  { frame: 110, scale: 1, x: 0, y: 0 },
                  { frame: 140, scale: 2.5, x: -380, y: -50 },
                  { frame: 210, scale: 2.5, x: -380, y: -50 },
                ]}
              >
                <BrowserMockup url="app.tagdj.com/metafields">
                  <MetafieldsSelectScene />
                </BrowserMockup>
              </CameraZoom>
              <AnimatedCursor startX={900} startY={400} targetX={1385} targetY={485} moveStartFrame={130} clickFrame={160} />
            </Sequence>
          </AbsoluteFill>
        )}

        {/* Sub-scene 2: Processing */}
        {frame >= 180 && frame < 360 && (
          <AbsoluteFill
            style={{
              opacity: opacity2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Sequence from={180} durationInFrames={180}>
              <BrowserMockup url="app.tagdj.com/metafields">
                <MetafieldsProcessScene />
              </BrowserMockup>
            </Sequence>
          </AbsoluteFill>
        )}

        {/* Sub-scene 3: Complete - NO BrowserMockup */}
        {frame >= 330 && (
          <AbsoluteFill
            style={{
              opacity: opacity3,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Sequence from={330} durationInFrames={255}>
              <MetafieldsCompleteScene />
            </Sequence>
          </AbsoluteFill>
        )}
      </AbsoluteFill>

      {/* Text on RIGHT side */}
      <div
        style={{
          position: "absolute",
          right: 380,
          top: "50%",
          width: 380,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          opacity: textOpacity,
          transform: `translateY(-50%) translateX(${textSlide}px)`,
          fontFamily,
        }}
      >
        <div style={{ fontSize: 36, fontWeight: 500, color: "#202223", lineHeight: 1.3, letterSpacing: -0.5 }}>
          All metafields filled —
        </div>
        <div style={{ fontSize: 44, fontWeight: 800, color: "#22388f", lineHeight: 1.3, letterSpacing: -0.5 }}>
          zero manual work
        </div>
      </div>
    </AbsoluteFill>
  );
};

// 7. Categories - overview → approval zoom+click → slide up → text
const CategoryFlow: React.FC = () => {
  const frame = useCurrentFrame();

  const opacity1 = interpolate(frame, [250, 275], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity2 =
    frame >= 255
      ? interpolate(frame, [255, 275], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  // Slide RIGHT after zoom-out
  const mockupX = interpolate(frame, [410, 435], [0, 220], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const mockupScale = interpolate(frame, [410, 435], [1, 0.85], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Text appears on LEFT side
  const textOpacity = interpolate(frame, [438, 456], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const textSlide = interpolate(frame, [438, 456], [-80, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <DarkBackground />
      <LogoWatermark />

      {/* Mockup container */}
      <AbsoluteFill
        style={{
          transform: `translateX(${mockupX}px) scale(${mockupScale})`,
          transformOrigin: "center center",
        }}
      >
        {/* Sub-scene 1: Category overview → zoom to checkbox → click */}
        {frame < 285 && (
          <AbsoluteFill
            style={{
              opacity: opacity1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Sequence from={0} durationInFrames={285}>
              <CameraZoom
                keyframes={[
                  { frame: 0, scale: 1, x: 0, y: 0 },
                  { frame: 160, scale: 1, x: 0, y: 0 },
                  { frame: 210, scale: 2.8, x: 350, y: -300 },
                  { frame: 285, scale: 2.8, x: 350, y: -300 },
                ]}
              >
                <BrowserMockup url="app.tagdj.com/categories">
                  <CategoryScene />
                </BrowserMockup>
              </CameraZoom>
              <AnimatedCursor startX={700} startY={300} targetX={380} targetY={530} moveStartFrame={200} clickFrame={228} />
            </Sequence>
          </AbsoluteFill>
        )}

        {/* Sub-scene 2: Approval with zoom+click */}
        {frame >= 255 && (
          <AbsoluteFill
            style={{
              opacity: opacity2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Sequence from={255} durationInFrames={330}>
              <CameraZoom
                keyframes={[
                  { frame: 0, scale: 1, x: 0, y: 0 },
                  { frame: 50, scale: 1, x: 0, y: 0 },
                  { frame: 100, scale: 1.85, x: -30, y: -120 },
                  { frame: 118, scale: 1.85, x: -30, y: -120 },
                  { frame: 150, scale: 1, x: 0, y: 0 },
                  { frame: 225, scale: 1, x: 0, y: 0 },
                ]}
              >
                <BrowserMockup url="app.tagdj.com/categories">
                  <CategoryApprovalScene />
                </BrowserMockup>
              </CameraZoom>
              <AnimatedCursor startX={600} startY={400} targetX={340} targetY={510} moveStartFrame={95} clickFrame={115} />
            </Sequence>
          </AbsoluteFill>
        )}
      </AbsoluteFill>

      {/* Text on LEFT side */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: "50%",
          width: 380,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          opacity: textOpacity,
          transform: `translateY(-50%) translateX(${textSlide}px)`,
          fontFamily,
        }}
      >
        <div style={{ fontSize: 36, fontWeight: 500, color: "#202223", lineHeight: 1.3, letterSpacing: -0.5 }}>
          AI-matched categories,
        </div>
        <div style={{ fontSize: 44, fontWeight: 800, color: "#22388f", lineHeight: 1.3, letterSpacing: -0.5 }}>
          approved in one click
        </div>
      </div>
    </AbsoluteFill>
  );
};

// 8. SEO - overview → approval → slide up → text
const SeoFlow: React.FC = () => {
  const frame = useCurrentFrame();

  const opacity1 = interpolate(frame, [245, 270], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity2 =
    frame >= 250
      ? interpolate(frame, [250, 270], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  // Slide RIGHT
  const mockupX = interpolate(frame, [370, 395], [0, 220], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const mockupScale = interpolate(frame, [370, 395], [1, 0.80], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Text appears on LEFT side
  const textOpacity = interpolate(frame, [398, 416], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const textSlide = interpolate(frame, [398, 416], [-80, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <DarkBackground />
      <LogoWatermark />

      {/* Mockup container */}
      <AbsoluteFill
        style={{
          transform: `translateX(${mockupX}px) scale(${mockupScale})`,
          transformOrigin: "center center",
        }}
      >
        {/* Sub-scene 1: SEO overview → zoom to Soho Luxe → click checkbox */}
        {frame < 280 && (
          <AbsoluteFill
            style={{
              opacity: opacity1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Sequence from={0} durationInFrames={280}>
              <CameraZoom
                keyframes={[
                  { frame: 0, scale: 1, x: 0, y: 0 },
                  { frame: 170, scale: 1, x: 0, y: 0 },
                  { frame: 205, scale: 2.8, x: 250, y: -250 },
                  { frame: 280, scale: 2.8, x: 250, y: -250 },
                ]}
              >
                <BrowserMockup url="app.tagdj.com/seo">
                  <SeoSelectScene />
                </BrowserMockup>
              </CameraZoom>
              <AnimatedCursor startX={400} startY={300} targetX={380} targetY={540} moveStartFrame={195} clickFrame={225} />
            </Sequence>
          </AbsoluteFill>
        )}

        {frame >= 250 && (
          <AbsoluteFill
            style={{
              opacity: opacity2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Sequence from={250} durationInFrames={330}>
              <BrowserMockup url="app.tagdj.com/seo">
                <SeoApprovalScene />
              </BrowserMockup>
            </Sequence>
          </AbsoluteFill>
        )}
      </AbsoluteFill>

      {/* Text on LEFT side */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: "50%",
          width: 400,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          opacity: textOpacity,
          transform: `translateY(-50%) translateX(${textSlide}px)`,
          fontFamily,
        }}
      >
        <div style={{ fontSize: 36, fontWeight: 500, color: "#202223", lineHeight: 1.3, letterSpacing: -0.5 }}>
          SEO-perfect meta tags,
        </div>
        <div style={{ fontSize: 44, fontWeight: 800, color: "#f07c2c", lineHeight: 1.3, letterSpacing: -0.5 }}>
          rank higher on Google
        </div>
      </div>
    </AbsoluteFill>
  );
};

// 9. Finale - Readiness Score 23 → 100 → slide up → text
const FinaleScene: React.FC = () => {
  const frame = useCurrentFrame();

  // Content slides up
  const contentY = interpolate(frame, [275, 300], [0, -100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const contentScale = interpolate(frame, [275, 300], [1, 0.87], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Text slides up from below
  const textOpacity = interpolate(frame, [305, 325], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const textSlide = interpolate(frame, [305, 325], [50, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <DarkBackground />
      <LogoWatermark />
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `translateY(${contentY}px) scale(${contentScale})`,
          transformOrigin: "center center",
        }}
      >
        <ReadinessFinaleScene />
      </AbsoluteFill>
      <div
        style={{
          position: "absolute",
          bottom: 140,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          opacity: textOpacity,
          transform: `translateY(${textSlide}px)`,
          fontFamily,
        }}
      >
        <div style={{ fontSize: 36, fontWeight: 500, color: "#202223", lineHeight: 1.3, letterSpacing: -0.5 }}>
          Every product optimized.
        </div>
        <div style={{ fontSize: 44, fontWeight: 800, color: "#22388f", lineHeight: 1.3, letterSpacing: -0.5 }}>
          Every detail filled.
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================
// MAIN COMPOSITION
// ============================================

const D = {
  hook: 135,
  problem: 180,
  meet: 135,
  dashboard: 340,
  description: 480,
  metafields: 585,
  categories: 585,
  seo: 580,
  finale: 490,
  cta: 210,
};

export const TOTAL_FRAMES =
  D.hook + D.problem + D.meet + D.dashboard + D.description +
  D.metafields + D.categories + D.seo + D.finale + D.cta -
  T * 9;

export const TagDJVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ fontFamily, color: "#202223" }}>
      {/* Background music */}
      <Audio src={staticFile("bgm.mp3")} volume={0.18} loop />

      <TransitionSeries>
        {/* 1. Hook - "Still editing products manually?" */}
        <TransitionSeries.Sequence durationInFrames={D.hook}>
          <AbsoluteFill>
            <DarkBackground />
            <LogoWatermark />
            <HookScene />
          </AbsoluteFill>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* 2. Problem - Stats showing the scale */}
        <TransitionSeries.Sequence durationInFrames={D.problem}>
          <AbsoluteFill>
            <DarkBackground />
            <LogoWatermark />
            <ProblemScene />
          </AbsoluteFill>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* 3. Meet TagDJ */}
        <TransitionSeries.Sequence durationInFrames={D.meet}>
          <AbsoluteFill>
            <DarkBackground />
            <LogoWatermark />
            <MeetScene />
          </AbsoluteFill>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* 4. Dashboard */}
        <TransitionSeries.Sequence durationInFrames={D.dashboard}>
          <DashboardDemo />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* 5. AI Descriptions */}
        <TransitionSeries.Sequence durationInFrames={D.description}>
          <DescriptionDemo />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* 6. AI Metafields (select → process → complete) */}
        <TransitionSeries.Sequence durationInFrames={D.metafields}>
          <MetafieldsFlow />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* 7. Categories (select → approval) */}
        <TransitionSeries.Sequence durationInFrames={D.categories}>
          <CategoryFlow />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* 8. AI SEO (select → approval) */}
        <TransitionSeries.Sequence durationInFrames={D.seo}>
          <SeoFlow />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* 9. Finale - Readiness Score 23→100 */}
        <TransitionSeries.Sequence durationInFrames={D.finale}>
          <FinaleScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        {/* 10. CTA - Try TagDJ Today */}
        <TransitionSeries.Sequence durationInFrames={D.cta}>
          <AbsoluteFill>
            <LogoWatermark />
            <CTAScene />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
