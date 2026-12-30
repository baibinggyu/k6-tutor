import type {ReactNode} from "react";
import {AbsoluteFill, Img, staticFile} from "remotion";
import {COLORS, MONO} from "../theme";

export type Tone = "blue" | "green" | "red" | "amber" | "violet";
export type StageState = "done" | "active" | "idle" | "error";

export const palette: Record<Tone, {fg: string; bg: string; border: string}> = {
  blue: {fg: COLORS.blue, bg: COLORS.blueSoft, border: "#bfdbfe"},
  green: {fg: COLORS.green, bg: COLORS.greenSoft, border: "#a7f3d0"},
  red: {fg: COLORS.red, bg: COLORS.redSoft, border: "#fecaca"},
  amber: {fg: COLORS.amber, bg: COLORS.amberSoft, border: "#fde68a"},
  violet: {fg: COLORS.violet, bg: COLORS.violetSoft, border: "#ddd6fe"},
};

export const SmallLabel = ({children, color = COLORS.muted}: {readonly children: ReactNode; readonly color?: string}) => (
  <div style={{fontFamily: MONO, fontSize: 16, fontWeight: 800, letterSpacing: 0.5, color}}>{children}</div>
);

export const Arrow = ({color = COLORS.blue}: {readonly color?: string}) => (
  <div style={{fontSize: 34, fontWeight: 850, color, lineHeight: 1}}>→</div>
);

export const RealShot = ({src, height}: {readonly src: string; readonly height: number}) => (
  <div
    style={{
      height,
      borderRadius: 18,
      overflow: "hidden",
      backgroundColor: "#dbe3ed",
      border: `1.5px solid ${COLORS.lineStrong}`,
      boxShadow: "0 16px 42px rgba(15,23,42,0.12)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <Img src={staticFile(src)} style={{width: "100%", height: "100%", objectFit: "contain"}} />
  </div>
);

export const ConceptNote = ({term, children, tone = "blue"}: {readonly term: string; readonly children: ReactNode; readonly tone?: Tone}) => {
  const p = palette[tone];
  return (
    <div style={{padding: "11px 15px", borderRadius: 15, backgroundColor: p.bg, border: `1.5px solid ${p.border}`, display: "flex", alignItems: "center", gap: 12}}>
      <span style={{flexShrink: 0, padding: "6px 10px", borderRadius: 9, backgroundColor: "#ffffff", border: `1.5px solid ${p.border}`, fontFamily: MONO, fontSize: 15, fontWeight: 850, color: p.fg}}>{term}</span>
      <span style={{fontSize: 19, lineHeight: 1.42, fontWeight: 680, color: COLORS.inkSoft}}>{children}</span>
    </div>
  );
};

export const InfoCard = ({label, title, children, tone = "blue"}: {readonly label: string; readonly title: string; readonly children?: ReactNode; readonly tone?: Tone}) => {
  const p = palette[tone];
  return (
    <div style={{padding: "18px 20px", borderRadius: 18, backgroundColor: p.bg, border: `1.5px solid ${p.border}`}}>
      <SmallLabel color={p.fg}>{label}</SmallLabel>
      <div style={{marginTop: 8, fontSize: 25, lineHeight: 1.35, fontWeight: 820, color: COLORS.ink}}>{title}</div>
      {children ? <div style={{marginTop: 7, fontSize: 18, lineHeight: 1.42, color: COLORS.inkSoft}}>{children}</div> : null}
    </div>
  );
};

export const CompareCard = ({
  leftLabel, leftValue, rightLabel, rightValue, op = "===", result, pass, title, detail,
}: {
  readonly leftLabel: string; readonly leftValue: string; readonly rightLabel: string; readonly rightValue: string;
  readonly op?: string; readonly result: string; readonly pass: boolean; readonly title: string; readonly detail: string;
}) => {
  const p = palette[pass ? "green" : "red"];
  return (
    <>
      <div style={{padding: "19px 21px", borderRadius: 20, backgroundColor: "#f8fafc", border: `1.5px solid ${COLORS.line}`}}>
        <SmallLabel color={COLORS.blue}>EVALUATE EXPRESSION</SmallLabel>
        <div style={{marginTop: 15, display: "grid", gridTemplateColumns: "1fr 58px 1fr 58px 130px", gap: 10, alignItems: "center"}}>
          <div style={{padding: "14px 16px", borderRadius: 15, backgroundColor: "#fff", border: `1.5px solid ${COLORS.line}`}}>
            <SmallLabel>{leftLabel}</SmallLabel>
            <div style={{marginTop: 6, fontFamily: MONO, fontSize: 30, fontWeight: 850, color: COLORS.ink}}>{leftValue}</div>
          </div>
          <div style={{textAlign: "center", fontFamily: MONO, fontSize: 26, fontWeight: 900, color: COLORS.blue}}>{op}</div>
          <div style={{padding: "14px 16px", borderRadius: 15, backgroundColor: "#fff", border: `1.5px solid ${COLORS.line}`}}>
            <SmallLabel>{rightLabel}</SmallLabel>
            <div style={{marginTop: 6, fontFamily: MONO, fontSize: 30, fontWeight: 850, color: COLORS.ink}}>{rightValue}</div>
          </div>
          <Arrow color={p.fg} />
          <div style={{padding: "14px 11px", borderRadius: 16, backgroundColor: p.bg, border: `1.5px solid ${p.border}`, textAlign: "center"}}>
            <SmallLabel color={p.fg}>RESULT</SmallLabel>
            <div style={{marginTop: 5, fontFamily: MONO, fontSize: 32, fontWeight: 900, color: p.fg}}>{result}</div>
          </div>
        </div>
      </div>
      <div style={{marginTop: 12, padding: "14px 18px", borderRadius: 18, backgroundColor: p.bg, border: `1.5px solid ${p.border}`, display: "flex", alignItems: "center", gap: 13}}>
        <div style={{width: 34, height: 34, borderRadius: 99, display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "#fff", color: p.fg, fontSize: 25, fontWeight: 900}}>{pass ? "✓" : "×"}</div>
        <div style={{flex: 1}}>
          <div style={{fontSize: 24, fontWeight: 800, color: COLORS.ink}}>{title}</div>
          <div style={{marginTop: 2, fontSize: 18, color: p.fg, fontWeight: 720}}>{detail}</div>
        </div>
        <div style={{fontFamily: MONO, fontSize: 18, fontWeight: 850, color: p.fg}}>{pass ? "PASS" : "FAIL"}</div>
      </div>
    </>
  );
};

const CodePane = ({codeFiles, activeFile, activeLine, activeTone}: {
  readonly codeFiles: Record<string, string>; readonly activeFile: string; readonly activeLine?: number; readonly activeTone: Tone;
}) => {
  const allLines = (codeFiles[activeFile] ?? "").split("\n");
  const maxVisible = allLines.length > 25 ? 25 : allLines.length;
  let start = 1;
  if (allLines.length > maxVisible) start = Math.max(1, Math.min((activeLine ?? 1) - 9, allLines.length - maxVisible + 1));
  const end = Math.min(allLines.length, start + maxVisible - 1);
  const visible = allLines.slice(start - 1, end);
  const selected = palette[activeTone];
  const fontSize = allLines.length > 22 ? 15.5 : 17;
  const lineHeight = allLines.length > 22 ? 21.5 : 24;
  return (
    <div style={{height: "100%", borderRadius: 26, overflow: "hidden", backgroundColor: "#ffffff", border: `1.5px solid ${COLORS.line}`, boxShadow: "0 24px 80px rgba(15,23,42,0.08)", display: "flex", flexDirection: "column"}}>
      <div style={{height: 48, padding: "0 16px", backgroundColor: "#f8fafc", borderBottom: `1.5px solid ${COLORS.line}`, display: "flex", alignItems: "center", gap: 10, overflow: "hidden", flexShrink: 0}}>
        <div style={{display: "flex", gap: 7, marginRight: 4}}>{["#f87171", "#fbbf24", "#34d399"].map((color) => <span key={color} style={{width: 10, height: 10, borderRadius: 99, backgroundColor: color}} />)}</div>
        {Object.keys(codeFiles).map((name) => {
          const active = name === activeFile;
          return <span key={name} style={{padding: "6px 10px", borderRadius: 9, fontFamily: MONO, fontSize: 14, fontWeight: 800, color: active ? COLORS.blueDark : COLORS.muted, backgroundColor: active ? COLORS.blueSoft : "#ffffff", border: `1.5px solid ${active ? "#bfdbfe" : COLORS.line}`, whiteSpace: "nowrap"}}>{name}</span>;
        })}
        {allLines.length > maxVisible ? <span style={{marginLeft: "auto", fontFamily: MONO, fontSize: 13, fontWeight: 750, color: COLORS.muted}}>L{start}–{end} / {allLines.length}</span> : null}
      </div>
      <div style={{flex: 1, minHeight: 0, padding: "10px 0", overflow: "hidden"}}>
        {visible.map((line, idx) => {
          const lineNo = start + idx;
          const active = activeLine === lineNo;
          return (
            <div key={lineNo} style={{minHeight: lineHeight + 1, display: "flex", alignItems: "flex-start", padding: "1px 11px 1px 0", borderLeft: `4px solid ${active ? selected.fg : "transparent"}`, backgroundColor: active ? selected.bg : "transparent"}}>
              <span style={{width: 42, flexShrink: 0, textAlign: "right", paddingRight: 12, color: active ? selected.fg : "#94a3b8", fontFamily: MONO, fontSize: 14, fontWeight: active ? 800 : 600, lineHeight: `${lineHeight}px`}}>{lineNo}</span>
              <span style={{flex: 1, color: active ? COLORS.ink : COLORS.inkSoft, fontFamily: MONO, fontSize, fontWeight: active ? 700 : 500, lineHeight: `${lineHeight}px`, whiteSpace: "pre-wrap", wordBreak: "break-word"}}>{line || " "}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const StageRail = ({stages, states}: {readonly stages: readonly string[]; readonly states: readonly StageState[]}) => (
  <div style={{height: 58, padding: "0 24px", backgroundColor: "#f8fafc", borderBottom: `1.5px solid ${COLORS.line}`, display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0}}>
    {stages.map((name, index) => {
      const state = states[index] ?? "idle";
      const p = state === "done" ? palette.green : state === "active" ? palette.blue : state === "error" ? palette.red : {fg: COLORS.muted, bg: "#ffffff", border: COLORS.line};
      return (
        <div key={name} style={{display: "flex", alignItems: "center", flex: index < stages.length - 1 ? 1 : 0}}>
          <div style={{padding: "8px 11px", borderRadius: 11, backgroundColor: p.bg, border: `1.5px solid ${p.border}`, display: "flex", alignItems: "center", gap: 7}}>
            <span style={{width: 19, height: 19, borderRadius: 99, backgroundColor: state === "idle" ? "#e2e8f0" : p.fg, color: "#fff", fontFamily: MONO, fontSize: 12, lineHeight: "19px", textAlign: "center", fontWeight: 850}}>{state === "done" ? "✓" : state === "error" ? "×" : index + 1}</span>
            <span style={{fontFamily: MONO, fontSize: 13.5, fontWeight: 800, color: p.fg}}>{name}</span>
          </div>
          {index < stages.length - 1 ? <div style={{height: 2, flex: 1, margin: "0 7px", backgroundColor: state === "done" ? "#a7f3d0" : "#dbe2ea"}} /> : null}
        </div>
      );
    })}
  </div>
);

export const ChapterTraceLayout = ({lessonNumber, title, step, totalSteps, runLabel, runTone = "blue", codeFiles, activeFile, activeLine, activeTone = "blue", stages, stageStates, children}: {
  readonly lessonNumber: string; readonly title: string; readonly step: number; readonly totalSteps: number; readonly runLabel: string; readonly runTone?: Tone;
  readonly codeFiles: Record<string, string>; readonly activeFile: string; readonly activeLine?: number; readonly activeTone?: Tone;
  readonly stages: readonly string[]; readonly stageStates: readonly StageState[]; readonly children: ReactNode;
}) => {
  const p = palette[runTone];
  return (
    <AbsoluteFill style={{padding: "96px 50px 168px", display: "flex", flexDirection: "column"}}>
      <div style={{height: 52, marginBottom: 14, display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0}}>
        <div style={{display: "flex", alignItems: "baseline", gap: 18}}>
          <span style={{fontSize: 38, fontWeight: 830, letterSpacing: -1.3, color: COLORS.ink}}>{title}</span>
          <span style={{fontFamily: MONO, fontSize: 18, fontWeight: 750, color: COLORS.blue}}>DEBUG TRACE / LESSON {lessonNumber}</span>
        </div>
        <div style={{display: "flex", alignItems: "center", gap: 14}}>
          <span style={{fontFamily: MONO, fontSize: 17, fontWeight: 800, color: COLORS.muted}}>STEP {String(step).padStart(2, "0")} / {String(totalSteps).padStart(2, "0")}</span>
          <span style={{padding: "10px 15px", borderRadius: 999, backgroundColor: p.bg, border: `1.5px solid ${p.border}`, color: p.fg, fontFamily: MONO, fontSize: 16, fontWeight: 850}}>{runLabel}</span>
        </div>
      </div>
      <div style={{flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "790px 1fr", gap: 24}}>
        <CodePane codeFiles={codeFiles} activeFile={activeFile} activeLine={activeLine} activeTone={activeTone} />
        <div style={{height: "100%", borderRadius: 26, overflow: "hidden", backgroundColor: "#ffffff", border: `1.5px solid ${COLORS.line}`, boxShadow: "0 24px 80px rgba(15,23,42,0.08)", display: "flex", flexDirection: "column"}}>
          <div style={{height: 66, padding: "0 26px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: `1.5px solid ${COLORS.line}`, flexShrink: 0}}>
            <div>
              <div style={{fontFamily: MONO, fontSize: 17, fontWeight: 850, letterSpacing: 1.1, color: COLORS.blue}}>● LIVE DEBUGGER</div>
              <div style={{marginTop: 3, fontSize: 17, color: COLORS.muted}}>真实运行截图与每一步调试结果</div>
            </div>
            <div style={{display: "flex", alignItems: "center", gap: 10, fontFamily: MONO, fontSize: 16, fontWeight: 750, color: COLORS.muted}}><span style={{width: 10, height: 10, borderRadius: 99, backgroundColor: COLORS.green}} /> OBSERVING</div>
          </div>
          <StageRail stages={stages} states={stageStates} />
          <div style={{flex: 1, minHeight: 0, padding: "24px 28px"}}>{children}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
