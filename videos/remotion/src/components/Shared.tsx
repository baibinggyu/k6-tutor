import type {Caption} from "@remotion/captions";
import {parseSrt} from "@remotion/captions";
import type {CSSProperties, ReactNode} from "react";
import {useEffect, useState} from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
  useDelayRender,
  useVideoConfig,
} from "remotion";
import {COLORS, MONO, SANS} from "../theme";

export const TOTAL_FRAMES = 3210;

export const LessonBackground = ({lessonNumber = "01"}: {readonly lessonNumber?: string}) => (
  <AbsoluteFill
    style={{
      backgroundColor: COLORS.bg,
      backgroundImage:
        "radial-gradient(circle at 12% 14%, rgba(37,99,235,0.07) 0, rgba(37,99,235,0) 34%), radial-gradient(circle at 89% 76%, rgba(5,150,105,0.06) 0, rgba(5,150,105,0) 32%), linear-gradient(135deg, #ffffff 0%, #fbfdff 50%, #f5f8fc 100%)",
      fontFamily: SANS,
      color: COLORS.ink,
      overflow: "hidden",
    }}
  >
    <AbsoluteFill
      style={{
        backgroundImage:
          "radial-gradient(circle, rgba(100,116,139,0.15) 1.35px, transparent 1.45px)",
        backgroundSize: "34px 34px",
        maskImage:
          "linear-gradient(to bottom, rgba(0,0,0,0.62), rgba(0,0,0,0.12) 72%, rgba(0,0,0,0.24))",
      }}
    />
    <div
      style={{
        position: "absolute",
        right: 42,
        top: 56,
        fontSize: 620,
        lineHeight: 1,
        fontFamily: MONO,
        fontWeight: 800,
        letterSpacing: -54,
        color: "rgba(15,23,42,0.032)",
        userSelect: "none",
      }}
    >
      {lessonNumber}
    </div>
  </AbsoluteFill>
);

export const VideoChrome = ({lessonNumber = "01"}: {readonly lessonNumber?: string}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  return (
    <>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 6,
          backgroundColor: "rgba(226,232,240,0.75)",
        }}
      >
        <div
          style={{
            height: "100%",
            width: interpolate(
              frame,
              [0, durationInFrames],
              ["0%", "100%"],
              {extrapolateLeft: "clamp", extrapolateRight: "clamp"},
            ),
            backgroundColor: COLORS.blue,
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          top: 40,
          left: 82,
          display: "flex",
          alignItems: "center",
          gap: 16,
          fontFamily: MONO,
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: 1.4,
          color: COLORS.ink,
        }}
      >
        <span>K6 TUTOR</span>
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: 99,
            backgroundColor: COLORS.blue,
          }}
        />
        <span style={{fontFamily: SANS, fontWeight: 600, color: COLORS.muted}}>
          企业接口与性能测试
        </span>
      </div>
      <div
        style={{
          position: "absolute",
          top: 40,
          right: 82,
          fontFamily: MONO,
          fontSize: 21,
          fontWeight: 700,
          letterSpacing: 1.1,
          color: COLORS.muted,
        }}
      >
        TRACE <span style={{color: COLORS.blue}}>{lessonNumber}</span> / 14
      </div>
    </>
  );
};

export const SceneFrame = ({
  children,
  durationInFrames,
}: {
  readonly children: ReactNode;
  readonly durationInFrames: number;
}) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        opacity: interpolate(
          frame,
          [0, 12, durationInFrames - 12, durationInFrames],
          [0, 1, 1, 0],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          },
        ),
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const Reveal = ({
  children,
  delay = 0,
  duration = 22,
  distance = 34,
  style,
}: {
  readonly children: ReactNode;
  readonly delay?: number;
  readonly duration?: number;
  readonly distance?: number;
  readonly style?: CSSProperties;
}) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        ...style,
        opacity: interpolate(
          frame,
          [delay, delay + duration],
          [0, 1],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          },
        ),
        translate: interpolate(
          frame,
          [delay, delay + duration],
          [`0px ${distance}px`, "0px 0px"],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          },
        ),
      }}
    >
      {children}
    </div>
  );
};

export const Tag = ({
  children,
  tone = "blue",
}: {
  readonly children: ReactNode;
  readonly tone?: "blue" | "green" | "red" | "amber" | "violet" | "slate";
}) => {
  const palette = {
    blue: [COLORS.blueSoft, COLORS.blueDark, "#bfdbfe"],
    green: [COLORS.greenSoft, COLORS.green, "#a7f3d0"],
    red: [COLORS.redSoft, COLORS.red, "#fecaca"],
    amber: [COLORS.amberSoft, COLORS.amber, "#fde68a"],
    violet: [COLORS.violetSoft, COLORS.violet, "#ddd6fe"],
    slate: ["#f1f5f9", COLORS.inkSoft, "#cbd5e1"],
  }[tone];

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        padding: "10px 18px",
        borderRadius: 999,
        backgroundColor: palette[0],
        border: `1.5px solid ${palette[2]}`,
        color: palette[1],
        fontFamily: MONO,
        fontSize: 20,
        fontWeight: 700,
        letterSpacing: 1.3,
        textTransform: "uppercase",
      }}
    >
      {children}
    </div>
  );
};

export const CheckIcon = ({
  tone = "green",
  size = 34,
}: {
  readonly tone?: "green" | "red" | "blue";
  readonly size?: number;
}) => {
  const palette = {
    green: [COLORS.greenSoft, COLORS.green, "✓"],
    red: [COLORS.redSoft, COLORS.red, "×"],
    blue: [COLORS.blueSoft, COLORS.blue, "✓"],
  }[tone];

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: 999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: palette[0],
        border: `2px solid ${palette[2] === COLORS.blue ? "#bfdbfe" : palette[2] === COLORS.red ? "#fecaca" : "#a7f3d0"}`,
        color: palette[1],
        fontSize: size * 0.58,
        fontWeight: 800,
        lineHeight: 1,
      }}
    >
      {palette[2]}
    </div>
  );
};

export const CaptionsOverlay = ({src}: {readonly src: string}) => {
  const [captions, setCaptions] = useState<Caption[] | null>(null);
  const {delayRender, continueRender, cancelRender} = useDelayRender();
  const [handle] = useState(() => delayRender("Loading lesson captions"));
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  useEffect(() => {
    let mounted = true;
    fetch(staticFile(src))
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Could not load captions: ${response.status}`);
        }
        return response.text();
      })
      .then((text) => {
        const parsed = parseSrt({input: text});
        if (mounted) {
          setCaptions(parsed.captions);
          continueRender(handle);
        }
      })
      .catch((error) => cancelRender(error));

    return () => {
      mounted = false;
    };
  }, [cancelRender, continueRender, handle, src]);

  if (!captions) {
    return null;
  }

  const currentMs = (frame / fps) * 1000;
  const active = captions.find(
    (caption) => currentMs >= caption.startMs && currentMs <= caption.endMs,
  );

  if (!active) {
    return null;
  }

  const compact = active.text.length > 30;

  return (
    <div
      style={{
        position: "absolute",
        left: 190,
        right: 190,
        bottom: 46,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          maxWidth: 1540,
          minHeight: 88,
          padding: "21px 40px 23px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          backgroundColor: "rgba(255,255,255,0.95)",
          border: "1.5px solid rgba(37,99,235,0.22)",
          borderRadius: 24,
          boxShadow:
            "0 20px 70px rgba(15,23,42,0.12), 0 2px 10px rgba(15,23,42,0.05)",
          color: COLORS.ink,
          fontFamily: SANS,
          fontSize: compact ? 34 : 37,
          fontWeight: 650,
          lineHeight: 1.45,
          letterSpacing: 0.2,
        }}
      >
        {active.text}
      </div>
    </div>
  );
};
