import type {ReactNode} from "react";
import {useCurrentFrame} from "remotion";
import {Audio} from "@remotion/media";
import {AbsoluteFill, Sequence, staticFile, Track} from "remotion";
import {CaptionsOverlay, LessonBackground, Reveal, SceneFrame, VideoChrome} from "./Shared";
import {
  Arrow, ChapterTraceLayout, CompareCard, ConceptNote, InfoCard, RealShot, SmallLabel, palette,
  type StageState, type Tone,
} from "./TraceShell";
import {COLORS, MONO} from "../theme";

export type DeckCard = {
  readonly label: string;
  readonly title: string;
  readonly body?: string;
  readonly tone?: Tone;
};

export type DeckBlock =
  | {readonly type: "heading"; readonly kicker: string; readonly title: string}
  | {readonly type: "cards"; readonly items: readonly DeckCard[]; readonly columns?: number}
  | {readonly type: "flow"; readonly items: readonly DeckCard[]}
  | {readonly type: "note"; readonly term: string; readonly text: string; readonly tone?: Tone}
  | {readonly type: "screenshot"; readonly src: string; readonly height: number; readonly footer?: string; readonly footerTone?: Tone}
  | {readonly type: "metrics"; readonly items: readonly {readonly label: string; readonly value: string; readonly detail?: string; readonly tone?: Tone}[]}
  | {readonly type: "diff"; readonly title?: string; readonly lines: readonly {readonly sign?: string; readonly text: string; readonly tone?: Tone}[]; readonly footnote?: string}
  | {readonly type: "formula"; readonly leftLabel: string; readonly leftValue: string; readonly rightLabel: string; readonly rightValue: string; readonly op?: string; readonly result: string; readonly pass: boolean; readonly title: string; readonly detail: string}
  | {readonly type: "bar"; readonly text: string; readonly tone?: Tone};

export type DeckScene = {
  readonly name: string;
  readonly durationInFrames: number;
  readonly step: number;
  readonly totalSteps: number;
  readonly runLabel: string;
  readonly runTone?: Tone;
  readonly codeFiles: Record<string, string>;
  readonly activeFile: string;
  readonly activeLine?: number;
  readonly activePattern?: string;
  readonly activeTone?: Tone;
  readonly stages: readonly string[];
  readonly stageStates: readonly StageState[];
  readonly blocks: readonly DeckBlock[];
  readonly alternate?: {readonly delay: number; readonly blocks: readonly DeckBlock[]};
};

const Card = ({item}: {readonly item: DeckCard}) => {
  const tone = item.tone ?? "blue";
  return <InfoCard label={item.label} title={item.title} tone={tone}>{item.body}</InfoCard>;
};

const Block = ({block}: {readonly block: DeckBlock}) => {
  if (block.type === "heading") {
    return (
      <div style={{marginBottom: 11}}>
        <SmallLabel color={COLORS.blue}>{block.kicker}</SmallLabel>
        <div style={{marginTop: 5, fontSize: 33, fontWeight: 820, lineHeight: 1.18, color: COLORS.ink}}>{block.title}</div>
      </div>
    );
  }
  if (block.type === "cards") {
    const cols = block.columns ?? block.items.length;
    return <div style={{display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 12, marginBottom: 12}}>{block.items.map((item, i) => <Card key={`${item.label}-${i}`} item={item} />)}</div>;
  }
  if (block.type === "flow") {
    return (
      <div style={{display: "flex", alignItems: "center", gap: 8, marginBottom: 12}}>
        {block.items.map((item, i) => (
          <div key={`${item.label}-${i}`} style={{display: "flex", alignItems: "center", gap: 8, flex: 1}}>
            <div style={{flex: 1}}><Card item={item} /></div>
            {i < block.items.length - 1 ? <Arrow /> : null}
          </div>
        ))}
      </div>
    );
  }
  if (block.type === "note") {
    return <div style={{marginBottom: 10}}><ConceptNote term={block.term} tone={block.tone}>{block.text}</ConceptNote></div>;
  }
  if (block.type === "screenshot") {
    const p = palette[block.footerTone ?? "blue"];
    return (
      <div style={{marginBottom: 4}}>
        <RealShot src={block.src} height={block.height} />
        {block.footer ? <div style={{marginTop: 10, padding: "10px 14px", borderRadius: 14, backgroundColor: p.bg, border: `1.5px solid ${p.border}`, color: p.fg, fontSize: 18, fontWeight: 750}}>{block.footer}</div> : null}
      </div>
    );
  }
  if (block.type === "metrics") {
    return (
      <div style={{display: "grid", gridTemplateColumns: `repeat(${block.items.length}, 1fr)`, gap: 11, marginBottom: 12}}>
        {block.items.map((item, i) => {
          const p = palette[item.tone ?? "blue"];
          return <div key={`${item.label}-${i}`} style={{padding: "14px 15px", borderRadius: 16, backgroundColor: p.bg, border: `1.5px solid ${p.border}`}}>
            <div style={{fontFamily: MONO, fontSize: 14, fontWeight: 800, color: p.fg}}>{item.label}</div>
            <div style={{marginTop: 4, fontFamily: MONO, fontSize: 30, fontWeight: 900, color: p.fg}}>{item.value}</div>
            {item.detail ? <div style={{marginTop: 3, fontSize: 16, color: COLORS.inkSoft, fontWeight: 680}}>{item.detail}</div> : null}
          </div>;
        })}
      </div>
    );
  }
  if (block.type === "diff") {
    return (
      <div style={{marginBottom: 12}}>
        {block.title ? <SmallLabel>{block.title}</SmallLabel> : null}
        <div style={{marginTop: block.title ? 7 : 0, padding: "17px 20px", borderRadius: 18, backgroundColor: "#0f172a", fontFamily: MONO, fontSize: 20, lineHeight: 1.62, color: "#e2e8f0"}}>
          {block.lines.map((line, i) => {
            const p = palette[line.tone ?? "blue"];
            return <div key={`${line.text}-${i}`} style={{color: line.sign === "-" ? "#fca5a5" : line.sign === "+" ? "#86efac" : p.fg}}>{line.sign ? `${line.sign} ` : "  "}{line.text}</div>;
          })}
        </div>
        {block.footnote ? <div style={{marginTop: 7, fontSize: 17, color: COLORS.muted, fontWeight: 680}}>{block.footnote}</div> : null}
      </div>
    );
  }
  if (block.type === "formula") {
    return <div style={{marginBottom: 10}}><CompareCard leftLabel={block.leftLabel} leftValue={block.leftValue} rightLabel={block.rightLabel} rightValue={block.rightValue} op={block.op} result={block.result} pass={block.pass} title={block.title} detail={block.detail} /></div>;
  }
  const p = palette[block.tone ?? "blue"];
  return <div style={{marginBottom: 10, padding: "12px 16px", borderRadius: 15, backgroundColor: p.bg, border: `1.5px solid ${p.border}`, fontFamily: MONO, fontSize: 18, fontWeight: 780, color: p.fg}}>{block.text}</div>;
};

const Blocks = ({blocks}: {readonly blocks: readonly DeckBlock[]}) => (
  <>{blocks.map((block, i) => <Block key={`${block.type}-${i}`} block={block} />)}</>
);

const SceneBody = ({scene}: {readonly scene: DeckScene}) => {
  const frame = useCurrentFrame();
  if (scene.alternate && frame >= scene.alternate.delay) {
    return <Reveal delay={scene.alternate.delay} distance={18}><Blocks blocks={scene.alternate.blocks} /></Reveal>;
  }
  return <Blocks blocks={scene.blocks} />;
};

export const LessonDeck = ({
  lessonNumber,
  scenes,
}: {
  readonly lessonNumber: string;
  readonly scenes: readonly DeckScene[];
}) => {
  let cursor = 0;
  const sequences: ReactNode[] = scenes.map((scene) => {
    const from = cursor;
    cursor += scene.durationInFrames;
    const activeLine = scene.activeLine ?? (scene.activePattern ? Math.max(1, (scene.codeFiles[scene.activeFile] ?? "").split("\n").findIndex((line) => line.includes(scene.activePattern ?? "")) + 1) : undefined);
    return (
      <Sequence key={scene.name} name={scene.name} from={from} durationInFrames={scene.durationInFrames}>
        <SceneFrame durationInFrames={scene.durationInFrames}>
          <ChapterTraceLayout
            lessonNumber={lessonNumber}
            title={scenesTitle[lessonNumber] ?? ""}
            step={scene.step}
            totalSteps={scene.totalSteps}
            runLabel={scene.runLabel}
            runTone={scene.runTone}
            codeFiles={scene.codeFiles}
            activeFile={scene.activeFile}
            activeLine={activeLine}
            activeTone={scene.activeTone}
            stages={scene.stages}
            stageStates={scene.stageStates}
          >
            <SceneBody scene={scene} />
          </ChapterTraceLayout>
        </SceneFrame>
      </Sequence>
    );
  });
  return (
    <AbsoluteFill>
      <LessonBackground lessonNumber={lessonNumber} />
      <Track name="Audio"><Audio name={`${lessonNumber} · 温润男声`} src={staticFile(`${lessonNumber}/audio.mp3`)} /></Track>
      <Track name="Debug trace scenes">{sequences}</Track>
      <CaptionsOverlay src={`${lessonNumber}/captions.srt`} />
      <VideoChrome lessonNumber={lessonNumber} />
    </AbsoluteFill>
  );
};

export const scenesTitle: Record<string, string> = {
  "06": "基线与并发负载",
  "07": "到达率与吞吐量",
  "08": "混合业务与分接口指标",
  "09": "阶梯加压与容量",
  "10": "突发流量与恢复",
  "11": "稳定性与趋势分析",
  "12": "故障定位与对照实验",
  "13": "持续集成与质量门禁",
  "14": "大促上线评审",
};
