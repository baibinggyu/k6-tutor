import type {ReactNode} from "react";
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from "remotion";
import {CheckIcon, Reveal} from "../components/Shared";
import {COLORS, MONO} from "../theme";

type Tone = "blue" | "green" | "red" | "amber" | "violet";
type StageState = "done" | "active" | "idle" | "error";
type RunMode = "run1" | "run2" | "result";
type ActiveLine = {
  readonly file: "data" | "main";
  readonly line: number;
  readonly tone?: Tone;
};

const palette: Record<Tone, {fg: string; bg: string; border: string}> = {
  blue: {fg: COLORS.blue, bg: COLORS.blueSoft, border: "#bfdbfe"},
  green: {fg: COLORS.green, bg: COLORS.greenSoft, border: "#a7f3d0"},
  red: {fg: COLORS.red, bg: COLORS.redSoft, border: "#fecaca"},
  amber: {fg: COLORS.amber, bg: COLORS.amberSoft, border: "#fde68a"},
  violet: {fg: COLORS.violet, bg: COLORS.violetSoft, border: "#ddd6fe"},
};

const CodeLine = ({
  n,
  active = false,
  tone = "blue",
  children,
}: {
  readonly n: number;
  readonly active?: boolean;
  readonly tone?: Tone;
  readonly children: ReactNode;
}) => {
  const selected = palette[tone];
  return (
    <div
      style={{
        minHeight: 25,
        display: "flex",
        alignItems: "flex-start",
        padding: "1px 10px 1px 0",
        borderLeft: `4px solid ${active ? selected.fg : "transparent"}`,
        backgroundColor: active ? selected.bg : "transparent",
      }}
    >
      <span
        style={{
          width: 42,
          flexShrink: 0,
          textAlign: "right",
          paddingRight: 13,
          color: active ? selected.fg : "#94a3b8",
          fontWeight: active ? 800 : 600,
          fontFamily: MONO,
          fontSize: 14,
          lineHeight: "24px",
        }}
      >
        {n}
      </span>
      <span
        style={{
          flex: 1,
          color: "#334155",
          fontFamily: MONO,
          fontSize: 17,
          fontWeight: active ? 650 : 500,
          lineHeight: "24px",
          whiteSpace: "pre-wrap",
          wordBreak: "break-word",
        }}
      >
        {children}
      </span>
    </div>
  );
};

const CodePane = ({
  expectedPrice,
  activeLine,
  run,
}: {
  readonly expectedPrice: number;
  readonly activeLine: ActiveLine | null;
  readonly run: RunMode;
}) => {
  const changed = expectedPrice === 3000;
  const dataTone = activeLine?.file === "data" ? activeLine.tone ?? (changed ? "red" : "blue") : changed ? "red" : "blue";
  const mainTone = activeLine?.file === "main" ? activeLine.tone ?? "blue" : "blue";

  return (
    <div
      style={{
        height: "100%",
        borderRadius: 26,
        overflow: "hidden",
        backgroundColor: "#ffffff",
        border: `1.5px solid ${COLORS.line}`,
        boxShadow: "0 24px 80px rgba(15,23,42,0.08)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          height: 48,
          padding: "0 20px",
          backgroundColor: "#f8fafc",
          borderBottom: `1.5px solid ${COLORS.line}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{display: "flex", alignItems: "center", gap: 11}}>
          <div style={{display: "flex", gap: 7}}>
            {["#f87171", "#fbbf24", "#34d399"].map((color) => (
              <span key={color} style={{width: 10, height: 10, borderRadius: 99, backgroundColor: color}} />
            ))}
          </div>
          <span style={{fontFamily: MONO, fontSize: 17, fontWeight: 800, letterSpacing: 0.8, color: COLORS.ink}}>
            WORKSPACE
          </span>
        </div>
        <div style={{display: "flex", gap: 8}}>
          {[
            ["data.json", activeLine?.file === "data"],
            ["main.js", activeLine?.file === "main"],
          ].map(([name, active]) => (
            <span
              key={String(name)}
              style={{
                padding: "6px 11px",
                borderRadius: 9,
                fontFamily: MONO,
                fontSize: 16,
                fontWeight: 750,
                color: active ? COLORS.blueDark : COLORS.muted,
                backgroundColor: active ? COLORS.blueSoft : "#ffffff",
                border: `1.5px solid ${active ? "#bfdbfe" : COLORS.line}`,
              }}
            >
              {name}
            </span>
          ))}
        </div>
      </div>

      <div style={{height: 176, padding: "8px 0", backgroundColor: "#fbfdff", borderBottom: `1.5px solid ${COLORS.line}`, flexShrink: 0}}>
        <div style={{height: 34, padding: "0 18px", display: "flex", alignItems: "center", justifyContent: "space-between"}}>
          <span style={{fontFamily: MONO, fontSize: 15, fontWeight: 800, color: COLORS.violet}}>data.json</span>
          <div style={{display: "flex", gap: 8, alignItems: "center"}}>
            <span style={{fontFamily: MONO, fontSize: 13, fontWeight: 700, color: COLORS.muted}}>
              {run === "run1" ? "RUN 1 · 2900" : changed ? "RUN 2 · 3000" : "RESTORED · 2900"}
            </span>
            {changed ? (
              <span style={{padding: "2px 8px", borderRadius: 7, backgroundColor: COLORS.redSoft, color: COLORS.red, fontFamily: MONO, fontSize: 12, fontWeight: 850}}>
                CHANGED
              </span>
            ) : null}
          </div>
        </div>
        <CodeLine n={1}>{`{`}</CodeLine>
        <CodeLine n={2}>
          <span style={{color: COLORS.violet}}>"productId"</span>
          <span>:</span> <span style={{color: COLORS.green}}>"book"</span>
          <span>,</span>
        </CodeLine>
        <CodeLine n={3} active={activeLine?.file === "data" && activeLine.line === 3} tone={dataTone}>
          <span style={{color: COLORS.violet}}>"priceCents"</span>
          <span>:</span>{" "}
          <span style={{fontWeight: 850, color: changed ? COLORS.red : COLORS.blueDark}}>{expectedPrice}</span>
          <span>,</span>
        </CodeLine>
        <CodeLine n={4}>{`}`}</CodeLine>
      </div>

      <div style={{minHeight: 0, flex: 1, padding: "8px 0 8px"}}>
        <div style={{height: 32, padding: "0 18px", display: "flex", alignItems: "center", justifyContent: "space-between"}}>
          <span style={{fontFamily: MONO, fontSize: 15, fontWeight: 800, color: COLORS.blueDark}}>main.js</span>
          <span style={{fontFamily: MONO, fontSize: 13, fontWeight: 700, color: COLORS.muted}}>k6 · JavaScript</span>
        </div>
        <CodeLine n={1}>
          <span style={{color: "#2563eb"}}>import</span> http <span style={{color: "#2563eb"}}>from</span>{" "}
          <span style={{color: "#059669"}}>'k6/http'</span>;
        </CodeLine>
        <CodeLine n={2}>
          <span style={{color: "#2563eb"}}>import</span> {"{"} check {"}"} <span style={{color: "#2563eb"}}>from</span>{" "}
          <span style={{color: "#059669"}}>'k6'</span>;
        </CodeLine>
        <CodeLine n={3}>{" "}</CodeLine>
        <CodeLine n={4} active={activeLine?.file === "main" && activeLine.line === 4} tone={mainTone}>
          <span style={{color: "#2563eb"}}>const</span> data = JSON.
          <span style={{color: "#7c3aed"}}>parse</span>(<span style={{color: "#7c3aed"}}>open</span>(
          <span style={{color: "#059669"}}>'./data.json'</span>));
        </CodeLine>
        <CodeLine n={5}>
          <span style={{color: "#2563eb"}}>export const</span> options = {"{"}
        </CodeLine>
        <CodeLine n={6}>  vus: <span style={{color: "#d97706", fontWeight: 750}}>1</span>,</CodeLine>
        <CodeLine n={7}>  iterations: <span style={{color: "#d97706", fontWeight: 750}}>1</span>,</CodeLine>
        <CodeLine n={8} active={activeLine?.file === "main" && activeLine.line === 8} tone={mainTone}>
          {"  "}thresholds: {"{"} checks: [<span style={{color: "#059669"}}>'rate==1'</span>] {"}"},
        </CodeLine>
        <CodeLine n={9}>{"};"}</CodeLine>
        <CodeLine n={10}>{" "}</CodeLine>
        <CodeLine n={11}>export default function () {"{"}</CodeLine>
        <CodeLine n={12} active={activeLine?.file === "main" && activeLine.line === 12} tone={mainTone}>
          {"  "}<span style={{color: "#2563eb"}}>const</span> res = http.
          <span style={{color: "#7c3aed"}}>get</span>((__ENV.BASE_URL || <span style={{color: "#059669"}}>'http://127.0.0.1:8080'</span>)
          {" "}+ <span style={{color: "#059669"}}>'/products/'</span> + data.productId);
        </CodeLine>
        <CodeLine n={13}>{"  "}check(res, {"{"}</CodeLine>
        <CodeLine n={14} active={activeLine?.file === "main" && activeLine.line === 14} tone={mainTone}>
          {"    "}<span style={{color: "#dc2626"}}>'商品接口返回 200'</span>: r =&gt; r.status ==={" "}
          <span style={{color: "#d97706", fontWeight: 750}}>200</span>,
        </CodeLine>
        <CodeLine n={15} active={activeLine?.file === "main" && activeLine.line === 15} tone={mainTone}>
          {"    "}<span style={{color: "#dc2626"}}>'单价符合预期'</span>: r =&gt; r.
          <span style={{color: "#7c3aed"}}>json</span>(<span style={{color: "#059669"}}>'priceCents'</span>) === data.priceCents,
        </CodeLine>
        <CodeLine n={16}>{"  });"}</CodeLine>
        <CodeLine n={17}>{"}"}</CodeLine>
      </div>
    </div>
  );
};

const STAGES = ["SETUP", "REQUEST", "CHECK 1", "CHECK 2", "RESULT"] as const;

const StageRail = ({states}: {readonly states: readonly StageState[]}) => (
  <div
    style={{
      height: 58,
      padding: "0 26px",
      backgroundColor: "#f8fafc",
      borderBottom: `1.5px solid ${COLORS.line}`,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      flexShrink: 0,
    }}
  >
    {STAGES.map((name, index) => {
      const state = states[index] ?? "idle";
      const color =
        state === "done"
          ? COLORS.green
          : state === "active"
            ? COLORS.blue
            : state === "error"
              ? COLORS.red
              : COLORS.muted;
      const bg =
        state === "done"
          ? COLORS.greenSoft
          : state === "active"
            ? COLORS.blueSoft
            : state === "error"
              ? COLORS.redSoft
              : "#ffffff";
      return (
        <div key={name} style={{display: "flex", alignItems: "center", flex: index < STAGES.length - 1 ? 1 : 0}}>
          <div
            style={{
              padding: "8px 12px",
              borderRadius: 11,
              backgroundColor: bg,
              border: `1.5px solid ${state === "done" ? "#a7f3d0" : state === "active" ? "#bfdbfe" : state === "error" ? "#fecaca" : COLORS.line}`,
              display: "flex",
              alignItems: "center",
              gap: 7,
            }}
          >
            <span
              style={{
                width: 19,
                height: 19,
                borderRadius: 99,
                backgroundColor: state === "idle" ? "#e2e8f0" : color,
                color: "#ffffff",
                fontFamily: MONO,
                fontSize: 12,
                lineHeight: "19px",
                textAlign: "center",
                fontWeight: 850,
              }}
            >
              {state === "done" ? "✓" : state === "error" ? "×" : index + 1}
            </span>
            <span style={{fontFamily: MONO, fontSize: 14, fontWeight: 800, color}}>{name}</span>
          </div>
          {index < STAGES.length - 1 ? (
            <div style={{height: 2, flex: 1, margin: "0 8px", backgroundColor: state === "done" ? "#a7f3d0" : "#dbe2ea"}} />
          ) : null}
        </div>
      );
    })}
  </div>
);

const RunBadge = ({run}: {readonly run: RunMode}) => {
  const config =
    run === "run1"
      ? {text: "RUN 1 · EXPECTED 2900", tone: "green" as Tone}
      : run === "run2"
        ? {text: "RUN 2 · EXPECTED 3000", tone: "red" as Tone}
        : {text: "RUN 1 vs RUN 2", tone: "blue" as Tone};
  const p = palette[config.tone];
  return (
    <div
      style={{
        padding: "10px 15px",
        borderRadius: 999,
        backgroundColor: p.bg,
        border: `1.5px solid ${p.border}`,
        color: p.fg,
        fontFamily: MONO,
        fontSize: 16,
        fontWeight: 850,
        letterSpacing: 0.4,
      }}
    >
      {config.text}
    </div>
  );
};

const TraceLayout = ({
  step,
  run,
  expectedPrice,
  activeLine,
  stageStates,
  children,
}: {
  readonly step: number;
  readonly run: RunMode;
  readonly expectedPrice: number;
  readonly activeLine: ActiveLine | null;
  readonly stageStates: readonly StageState[];
  readonly children: ReactNode;
}) => (
  <AbsoluteFill style={{padding: "96px 50px 168px", display: "flex", flexDirection: "column"}}>
    <div
      style={{
        height: 52,
        marginBottom: 14,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexShrink: 0,
      }}
    >
      <div style={{display: "flex", alignItems: "baseline", gap: 18}}>
        <span style={{fontSize: 38, fontWeight: 830, letterSpacing: -1.3, color: COLORS.ink}}>冒烟测试与断言</span>
        <span style={{fontFamily: MONO, fontSize: 18, fontWeight: 750, color: COLORS.blue}}>DEBUG TRACE / LESSON 01</span>
      </div>
      <div style={{display: "flex", alignItems: "center", gap: 14}}>
        <span style={{fontFamily: MONO, fontSize: 17, fontWeight: 800, color: COLORS.muted}}>
          STEP {String(step).padStart(2, "0")} / 12
        </span>
        <RunBadge run={run} />
      </div>
    </div>

    <div style={{flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "790px 1fr", gap: 24}}>
      <CodePane expectedPrice={expectedPrice} activeLine={activeLine} run={run} />
      <div
        style={{
          height: "100%",
          borderRadius: 26,
          overflow: "hidden",
          backgroundColor: "#ffffff",
          border: `1.5px solid ${COLORS.line}`,
          boxShadow: "0 24px 80px rgba(15,23,42,0.08)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            height: 66,
            padding: "0 26px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: `1.5px solid ${COLORS.line}`,
            flexShrink: 0,
          }}
        >
          <div>
            <div style={{fontFamily: MONO, fontSize: 17, fontWeight: 850, letterSpacing: 1.1, color: COLORS.blue}}>
              ● LIVE DEBUGGER
            </div>
            <div style={{marginTop: 3, fontSize: 17, color: COLORS.muted}}>真实运行截图与每一步的调试结果</div>
          </div>
          <div style={{display: "flex", alignItems: "center", gap: 10, fontFamily: MONO, fontSize: 16, fontWeight: 750, color: COLORS.muted}}>
            <span style={{width: 10, height: 10, borderRadius: 99, backgroundColor: COLORS.green}} />
            OBSERVING
          </div>
        </div>
        <StageRail states={stageStates} />
        <div style={{flex: 1, minHeight: 0, padding: "24px 28px"}}>{children}</div>
      </div>
    </div>
  </AbsoluteFill>
);

const SmallLabel = ({children, color = COLORS.muted}: {readonly children: ReactNode; readonly color?: string}) => (
  <div style={{fontFamily: MONO, fontSize: 16, fontWeight: 800, letterSpacing: 0.5, color}}>{children}</div>
);

const ConceptNote = ({
  term,
  children,
  tone = "blue",
}: {
  readonly term: string;
  readonly children: ReactNode;
  readonly tone?: Tone;
}) => {
  const p = palette[tone];
  return (
    <div
      style={{
        padding: "11px 15px",
        borderRadius: 15,
        backgroundColor: p.bg,
        border: `1.5px solid ${p.border}`,
        display: "flex",
        alignItems: "center",
        gap: 12,
      }}
    >
      <span
        style={{
          flexShrink: 0,
          padding: "6px 10px",
          borderRadius: 9,
          backgroundColor: "#ffffff",
          border: `1.5px solid ${p.border}`,
          fontFamily: MONO,
          fontSize: 15,
          fontWeight: 850,
          color: p.fg,
        }}
      >
        {term}
      </span>
      <span style={{fontSize: 19, lineHeight: 1.42, fontWeight: 680, color: COLORS.inkSoft}}>{children}</span>
    </div>
  );
};

const ValueChip = ({
  label,
  value,
  tone = "blue",
}: {
  readonly label: string;
  readonly value: string;
  readonly tone?: Tone;
}) => {
  const p = palette[tone];
  return (
    <div
      style={{
        padding: "19px 21px",
        borderRadius: 18,
        backgroundColor: p.bg,
        border: `1.5px solid ${p.border}`,
      }}
    >
      <div style={{fontFamily: MONO, fontSize: 16, fontWeight: 750, color: p.fg}}>{label}</div>
      <div style={{marginTop: 8, fontFamily: MONO, fontSize: 35, fontWeight: 850, color: COLORS.ink}}>{value}</div>
    </div>
  );
};

const Arrow = ({color = COLORS.blue}: {readonly color?: string}) => (
  <div style={{fontSize: 34, fontWeight: 850, color, lineHeight: 1}}>→</div>
);

const RealShot = ({src, height}: {readonly src: string; readonly height: number}) => (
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

export const SceneTraceIntro = () => (
  <TraceLayout step={0} run="run1" expectedPrice={2900} activeLine={null} stageStates={["active", "idle", "idle", "idle", "idle"]}>
    <div style={{height: "100%", display: "flex", flexDirection: "column", justifyContent: "center"}}>
      <SmallLabel color={COLORS.blue}>START DEBUGGER · K6 函数 + 软件测试概念</SmallLabel>
      <div style={{marginTop: 10, fontSize: 43, lineHeight: 1.2, fontWeight: 820, letterSpacing: -1.4, color: COLORS.ink}}>
        左边执行一行，右边看到一次效果
      </div>
      <div style={{marginTop: 25, display: "flex", alignItems: "center", gap: 18}}>
        <div style={{flex: 1, padding: "23px 24px", borderRadius: 22, backgroundColor: COLORS.blueSoft, border: "1.5px solid #bfdbfe"}}>
          <SmallLabel color={COLORS.blue}>LEFT · CODE</SmallLabel>
          <div style={{marginTop: 11, fontSize: 30, fontWeight: 800, color: COLORS.ink}}>data.json + main.js</div>
          <div style={{marginTop: 7, fontSize: 19, color: COLORS.inkSoft}}>真正运行的代码，蓝线跟随当前行</div>
        </div>
        <Arrow />
        <div style={{flex: 1, padding: "23px 24px", borderRadius: 22, backgroundColor: COLORS.greenSoft, border: "1.5px solid #a7f3d0"}}>
          <SmallLabel color={COLORS.green}>RIGHT · REAL RUN</SmallLabel>
          <div style={{marginTop: 11, fontSize: 30, fontWeight: 800, color: COLORS.ink}}>真实终端与响应</div>
          <div style={{marginTop: 7, fontSize: 19, color: COLORS.inkSoft}}>直接嵌入程序实际运行的截图</div>
        </div>
      </div>
      <div style={{marginTop: 22, padding: "14px 18px", borderRadius: 16, backgroundColor: "#f8fafc", border: `1.5px solid ${COLORS.line}`}}>
        <div style={{display: "flex", alignItems: "center", gap: 9, flexWrap: "wrap"}}>
          <span style={{fontFamily: MONO, fontSize: 15, fontWeight: 850, color: COLORS.muted}}>本片概念</span>
          {["数据驱动", "VU / iterations", "http.get", "check", "thresholds", "http_req_failed", "exit code"].map((item) => (
            <span key={item} style={{padding: "5px 9px", borderRadius: 8, backgroundColor: "#ffffff", border: `1.5px solid ${COLORS.line}`, fontFamily: MONO, fontSize: 15, fontWeight: 750, color: COLORS.blueDark}}>
              {item}
            </span>
          ))}
        </div>
        <div style={{marginTop: 9, fontFamily: MONO, fontSize: 16, fontWeight: 720, color: COLORS.muted}}>
          PATH: setup → request → check 1 → check 2 → threshold → exit code
        </div>
      </div>
    </div>
  </TraceLayout>
);

export const SceneInspectData = () => (
  <TraceLayout step={1} run="run1" expectedPrice={2900} activeLine={{file: "data", line: 3}} stageStates={["active", "idle", "idle", "idle", "idle"]}>
    <SmallLabel color={COLORS.blue}>OPEN · data.json</SmallLabel>
    <div style={{marginTop: 10, fontSize: 36, fontWeight: 820, color: COLORS.ink}}>读取测试输入与期望值</div>
    <div style={{marginTop: 22, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 17}}>
      <ValueChip label="productId" value={'"book"'} tone="blue" />
      <ValueChip label="priceCents · 期望价格" value="2900" tone="green" />
    </div>
    <div style={{marginTop: 18, padding: "14px 18px", borderRadius: 16, backgroundColor: "#f8fafc", border: `1.5px solid ${COLORS.line}`, display: "flex", alignItems: "center", gap: 13}}>
      <CheckIcon tone="blue" size={31} />
      <div style={{fontSize: 21, fontWeight: 720, color: COLORS.inkSoft}}>金额单位为分：2900 分 = 29.00 元</div>
    </div>
    <div style={{marginTop: 15}}>
      <ConceptNote term="数据驱动">
        测试输入和期望结果存放在独立数据文件；断言读取 data，而不是把期望值写死在代码里。
      </ConceptNote>
    </div>
  </TraceLayout>
);

export const SceneParseData = () => (
  <TraceLayout step={2} run="run1" expectedPrice={2900} activeLine={{file: "main", line: 4}} stageStates={["done", "idle", "idle", "idle", "idle"]}>
    <SmallLabel color={COLORS.blue}>EXECUTE · main.js:4</SmallLabel>
    <div style={{marginTop: 10, fontSize: 36, fontWeight: 820, color: COLORS.ink}}>JSON.parse 建立 data 对象</div>
    <div style={{marginTop: 21, display: "flex", alignItems: "center", gap: 13}}>
      <div style={{flex: 1, padding: "16px 18px", borderRadius: 17, backgroundColor: "#f8fafc", border: `1.5px solid ${COLORS.line}`}}>
        <SmallLabel>SOURCE</SmallLabel>
        <div style={{marginTop: 6, fontFamily: MONO, fontSize: 24, fontWeight: 800}}>data.json</div>
      </div>
      <Arrow />
      <div style={{flex: 1, padding: "16px 18px", borderRadius: 17, backgroundColor: COLORS.blueSoft, border: "1.5px solid #bfdbfe"}}>
        <SmallLabel color={COLORS.blue}>JSON.parse()</SmallLabel>
        <div style={{marginTop: 6, fontFamily: MONO, fontSize: 24, fontWeight: 800}}>string → object</div>
      </div>
      <Arrow />
      <div style={{flex: 1, padding: "16px 18px", borderRadius: 17, backgroundColor: COLORS.greenSoft, border: "1.5px solid #a7f3d0"}}>
        <SmallLabel color={COLORS.green}>BOUND VARIABLE</SmallLabel>
        <div style={{marginTop: 6, fontFamily: MONO, fontSize: 24, fontWeight: 800}}>data</div>
      </div>
    </div>
    <div style={{marginTop: 20, padding: "17px 21px", borderRadius: 18, backgroundColor: "#0f172a", color: "#e2e8f0", fontFamily: MONO, fontSize: 24, lineHeight: 1.58}}>
      <span style={{color: "#93c5fd"}}>data</span> = {"{ "}
      productId: <span style={{color: "#86efac"}}>"book"</span>, priceCents:{" "}
      <span style={{color: "#fde68a"}}>2900</span> {" }"}
    </div>
    <div style={{marginTop: 14}}>
      <ConceptNote term="open + JSON.parse">
        open 先读取文件文本；JSON.parse 再把文本解析成对象，所以后面可以使用 data.productId 和 data.priceCents。
      </ConceptNote>
    </div>
  </TraceLayout>
);

export const SceneOptions = () => {
  const frame = useCurrentFrame();
  const activeLine = frame < 170 ? 6 : frame < 355 ? 7 : 8;
  const cards = [
    {key: "vus", value: "1", title: "虚拟用户数", desc: "模拟多少个并发用户", active: frame < 170},
    {key: "iterations", value: "1", title: "迭代次数", desc: "默认函数执行 1 次 = 1 次迭代", active: frame >= 170 && frame < 355},
    {key: "thresholds", value: "rate==1", title: "整轮验收门槛", desc: "checks 通过率必须达到 100%", active: frame >= 355},
  ];
  return (
    <TraceLayout step={3} run="run1" expectedPrice={2900} activeLine={{file: "main", line: activeLine}} stageStates={["active", "idle", "idle", "idle", "idle"]}>
      <SmallLabel color={COLORS.blue}>READ · options</SmallLabel>
      <div style={{marginTop: 9, fontSize: 36, fontWeight: 820, color: COLORS.ink}}>先认识三个测试配置</div>
      <div style={{marginTop: 22, display: "grid", gridTemplateColumns: "1fr 1fr 1.12fr", gap: 13}}>
        {cards.map((card) => (
          <div
            key={card.key}
            style={{
              padding: "18px 17px",
              borderRadius: 19,
              backgroundColor: card.active ? COLORS.blueSoft : "#f8fafc",
              border: `1.5px solid ${card.active ? "#bfdbfe" : COLORS.line}`,
              boxShadow: card.active ? "0 14px 36px rgba(37,99,235,0.10)" : "none",
            }}
          >
            <div style={{display: "flex", alignItems: "center", justifyContent: "space-between"}}>
              <span style={{fontFamily: MONO, fontSize: 19, fontWeight: 850, color: card.active ? COLORS.blue : COLORS.muted}}>{card.key}</span>
              {card.active ? <span style={{padding: "3px 7px", borderRadius: 7, backgroundColor: COLORS.blue, color: "#fff", fontFamily: MONO, fontSize: 12, fontWeight: 850}}>NOW</span> : null}
            </div>
            <div style={{marginTop: 11, fontFamily: MONO, fontSize: card.key === "thresholds" ? 32 : 40, fontWeight: 900, color: card.active ? COLORS.blue : COLORS.ink}}>{card.value}</div>
            <div style={{marginTop: 10, fontSize: 23, fontWeight: 800, color: COLORS.ink}}>{card.title}</div>
            <div style={{marginTop: 6, fontSize: 18, lineHeight: 1.42, color: COLORS.inkSoft}}>{card.desc}</div>
          </div>
        ))}
      </div>
      <div style={{marginTop: 20}}>
        <ConceptNote term="软件测试概念" tone="violet">
          VU 是虚拟用户；一次迭代是默认函数的一次执行；thresholds 是整轮测试的验收规则，单条结果正确还不够。
        </ConceptNote>
      </div>
      <div style={{marginTop: 13, padding: "12px 16px", borderRadius: 15, backgroundColor: "#f8fafc", border: `1.5px solid ${COLORS.line}`, fontFamily: MONO, fontSize: 19, fontWeight: 750, color: COLORS.inkSoft}}>
        本章配置：1 个 VU × 1 次迭代 × 2 条 check；通过率必须 = 1.00
      </div>
    </TraceLayout>
  );
};

export const SceneRequestRun1 = () => (
  <TraceLayout step={4} run="run1" expectedPrice={2900} activeLine={{file: "main", line: 12}} stageStates={["done", "active", "idle", "idle", "idle"]}>
    <SmallLabel color={COLORS.blue}>EXECUTE · http.get(...)</SmallLabel>
    <div style={{marginTop: 8, fontSize: 35, fontWeight: 820, color: COLORS.ink}}>发送请求，拿到真实响应对象 res</div>
    <div style={{marginTop: 12}}>
      <RealShot src="01/screenshots/curl-response.png" height={290} />
    </div>
    <div style={{marginTop: 10, display: "flex", flexDirection: "column", gap: 8}}>
      <ConceptNote term="http.get">
        k6 的 HTTP 请求函数：向指定 URL 发送 GET 请求，并返回包含 status、body 等信息的响应对象 res。
      </ConceptNote>
      <ConceptNote term="冒烟测试" tone="green">
        用最小成本验证关键路径是否可用；先确认“能跑通”，再进入更复杂的性能场景。
      </ConceptNote>
    </div>
  </TraceLayout>
);

const BooleanFormula = ({
  leftLabel,
  leftValue,
  operator,
  rightLabel,
  rightValue,
  result,
  pass,
  checkName,
  progress,
}: {
  readonly leftLabel: string;
  readonly leftValue: string;
  readonly operator: string;
  readonly rightLabel: string;
  readonly rightValue: string;
  readonly result: "true" | "false";
  readonly pass: boolean;
  readonly checkName: string;
  readonly progress: string;
}) => {
  const p = palette[pass ? "green" : "red"];
  return (
    <>
      <div style={{padding: "22px 24px", borderRadius: 21, backgroundColor: "#f8fafc", border: `1.5px solid ${COLORS.line}`}}>
        <SmallLabel color={COLORS.blue}>EVALUATE EXPRESSION</SmallLabel>
        <div style={{marginTop: 18, display: "grid", gridTemplateColumns: "1fr 66px 1fr 66px 148px", gap: 12, alignItems: "center"}}>
          <div style={{padding: "17px 18px", borderRadius: 16, backgroundColor: "#ffffff", border: `1.5px solid ${COLORS.line}`}}>
            <SmallLabel>{leftLabel}</SmallLabel>
            <div style={{marginTop: 8, fontFamily: MONO, fontSize: 33, fontWeight: 850, color: COLORS.ink}}>{leftValue}</div>
          </div>
          <div style={{textAlign: "center", fontFamily: MONO, fontSize: 29, fontWeight: 900, color: COLORS.blue}}>{operator}</div>
          <div style={{padding: "17px 18px", borderRadius: 16, backgroundColor: "#ffffff", border: `1.5px solid ${COLORS.line}`}}>
            <SmallLabel>{rightLabel}</SmallLabel>
            <div style={{marginTop: 8, fontFamily: MONO, fontSize: 33, fontWeight: 850, color: COLORS.ink}}>{rightValue}</div>
          </div>
          <Arrow color={pass ? COLORS.green : COLORS.red} />
          <div style={{padding: "18px 14px", borderRadius: 17, backgroundColor: p.bg, border: `1.5px solid ${p.border}`, textAlign: "center"}}>
            <SmallLabel color={p.fg}>RESULT</SmallLabel>
            <div style={{marginTop: 7, fontFamily: MONO, fontSize: 36, fontWeight: 900, color: p.fg}}>{result}</div>
          </div>
        </div>
      </div>
      <div style={{marginTop: 14, padding: "16px 20px", borderRadius: 19, backgroundColor: p.bg, border: `1.5px solid ${p.border}`, display: "flex", alignItems: "center", gap: 14}}>
        <CheckIcon tone={pass ? "green" : "red"} size={37} />
        <div style={{flex: 1}}>
          <div style={{fontSize: 26, fontWeight: 800, color: COLORS.ink}}>{checkName}</div>
          <div style={{marginTop: 4, fontSize: 19, color: p.fg, fontWeight: 720}}>{pass ? "检查通过" : "检查失败"}</div>
        </div>
        <div style={{fontFamily: MONO, fontSize: 20, fontWeight: 850, color: p.fg}}>
          {pass ? "PASS" : "FAIL"} · {progress}
        </div>
      </div>
    </>
  );
};

export const SceneCheck1 = () => (
  <TraceLayout step={5} run="run1" expectedPrice={2900} activeLine={{file: "main", line: 14}} stageStates={["done", "done", "active", "idle", "idle"]}>
    <SmallLabel color={COLORS.blue}>EXECUTE · CHECK 01</SmallLabel>
    <div style={{marginTop: 9, fontSize: 35, fontWeight: 820, color: COLORS.ink}}>check：判断单次响应是否符合预期</div>
    <div style={{marginTop: 18}}>
      <BooleanFormula
        leftLabel="r.status"
        leftValue="200"
        operator="==="
        rightLabel="EXPECTED"
        rightValue="200"
        result="true"
        pass
        checkName="商品接口返回 200"
        progress="checks 1 / 1"
      />
    </div>
    <div style={{marginTop: 13}}>
      <ConceptNote term="check()">
        k6 的断言函数：对单次响应执行布尔判断，并分别记录 PASS 或 FAIL；一条 check 失败不会立刻终止脚本。
      </ConceptNote>
    </div>
  </TraceLayout>
);

export const SceneCheck2Run1 = () => {
  const frame = useCurrentFrame();
  const settled = frame >= 545;
  return (
    <TraceLayout
      step={6}
      run="run1"
      expectedPrice={2900}
      activeLine={{file: "main", line: settled ? 8 : 15}}
      stageStates={["done", "done", "done", settled ? "done" : "active", settled ? "active" : "idle"]}
    >
      {settled ? (
        <Reveal delay={545} distance={18}>
          <SmallLabel color={COLORS.green}>RUN 1 · REAL TERMINAL SCREENSHOT</SmallLabel>
          <div style={{marginTop: 7, fontSize: 34, fontWeight: 820, color: COLORS.ink}}>两条检查通过，真实 k6 输出如下</div>
          <div style={{marginTop: 11}}>
            <RealShot src="01/screenshots/run1-k6-output.png" height={405} />
          </div>
        </Reveal>
      ) : (
        <>
          <SmallLabel color={COLORS.blue}>EXECUTE · CHECK 02</SmallLabel>
          <div style={{marginTop: 8, fontSize: 35, fontWeight: 820, color: COLORS.ink}}>业务断言：比较响应价格与期望价格</div>
          <div style={{marginTop: 16}}>
            <BooleanFormula
              leftLabel="r.json('priceCents')"
              leftValue="2900"
              operator="==="
              rightLabel="data.priceCents"
              rightValue="2900"
              result="true"
              pass
              checkName="单价符合预期"
              progress="checks 2 / 2"
            />
          </div>
          <Reveal delay={390} distance={20} style={{marginTop: 12}}>
            <ConceptNote term="业务断言 + checks" tone="violet">
              业务断言检查字段是否符合需求；checks 是 k6 内置指标，用来统计所有 check 的通过率。
            </ConceptNote>
          </Reveal>
        </>
      )}
    </TraceLayout>
  );
};

export const SceneEditData = () => (
  <TraceLayout step={7} run="run2" expectedPrice={3000} activeLine={{file: "data", line: 3, tone: "red"}} stageStates={["active", "idle", "idle", "idle", "idle"]}>
    <div style={{display: "flex", alignItems: "center", justifyContent: "space-between"}}>
      <div>
        <SmallLabel color={COLORS.red}>EDIT · data.json</SmallLabel>
        <div style={{marginTop: 8, fontSize: 35, fontWeight: 820, color: COLORS.ink}}>只改测试数据，再跑一轮</div>
      </div>
      <div style={{padding: "10px 14px", borderRadius: 13, backgroundColor: COLORS.greenSoft, border: "1.5px solid #a7f3d0", fontFamily: MONO, fontSize: 16, fontWeight: 800, color: COLORS.green}}>
        RUN 1 ✓ exit 0
      </div>
    </div>
    <div style={{marginTop: 18, padding: "17px 22px", borderRadius: 19, backgroundColor: "#0f172a", fontFamily: MONO, fontSize: 24, lineHeight: 1.68, color: "#e2e8f0"}}>
      <div style={{color: COLORS.muted}}>data.json</div>
      <div style={{marginTop: 8, color: "#fca5a5"}}>-&nbsp;&nbsp;"priceCents": 2900,</div>
      <div style={{color: "#86efac"}}>+&nbsp;&nbsp;"priceCents": <span style={{color: "#fde68a", fontWeight: 900}}>3000</span>,</div>
    </div>
    <div style={{marginTop: 16, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14}}>
      <div style={{padding: "15px 18px", borderRadius: 17, backgroundColor: "#f8fafc", border: `1.5px solid ${COLORS.line}`}}>
        <SmallLabel>保持不变</SmallLabel>
        <div style={{marginTop: 7, fontSize: 22, fontWeight: 770, color: COLORS.ink}}>服务端接口与 main.js 断言</div>
      </div>
      <div style={{padding: "15px 18px", borderRadius: 17, backgroundColor: COLORS.redSoft, border: "1.5px solid #fecaca"}}>
        <SmallLabel color={COLORS.red}>发生变化</SmallLabel>
        <div style={{marginTop: 7, fontFamily: MONO, fontSize: 25, fontWeight: 850, color: COLORS.red}}>expected: 2900 → 3000</div>
      </div>
    </div>
    <div style={{marginTop: 15}}>
      <ConceptNote term="对照观察">
        只改变测试数据，被测服务与断言逻辑保持不变，才能把结果差异归因到期望价格变化。
      </ConceptNote>
    </div>
  </TraceLayout>
);

export const SceneRequestRun2 = () => (
  <TraceLayout step={8} run="run2" expectedPrice={3000} activeLine={{file: "main", line: 12}} stageStates={["done", "active", "idle", "idle", "idle"]}>
    <SmallLabel color={COLORS.blue}>RUN 2 · http.get(...)</SmallLabel>
    <div style={{marginTop: 8, fontSize: 35, fontWeight: 820, color: COLORS.ink}}>请求仍然成功，但业务值没变</div>
    <div style={{marginTop: 12}}>
      <RealShot src="01/screenshots/curl-response.png" height={275} />
    </div>
    <div style={{marginTop: 10, display: "grid", gridTemplateColumns: "0.95fr 1.05fr", gap: 13}}>
      <div style={{padding: "12px 15px", borderRadius: 16, backgroundColor: COLORS.greenSoft, border: "1.5px solid #a7f3d0"}}>
        <div style={{fontFamily: MONO, fontSize: 14, fontWeight: 800, color: COLORS.green}}>http_req_failed</div>
        <div style={{marginTop: 4, fontFamily: MONO, fontSize: 29, fontWeight: 900, color: COLORS.green}}>0%</div>
      </div>
      <div style={{padding: "12px 15px", borderRadius: 16, backgroundColor: COLORS.amberSoft, border: "1.5px solid #fde68a"}}>
        <SmallLabel color={COLORS.amber}>NOW COMPARE</SmallLabel>
        <div style={{marginTop: 5, fontFamily: MONO, fontSize: 24, fontWeight: 850, color: COLORS.ink}}>actual 2900 vs expected 3000</div>
      </div>
    </div>
    <div style={{marginTop: 10}}>
      <ConceptNote term="http_req_failed">
        k6 内置请求失败率指标，主要反映 HTTP 层是否失败；它不能证明业务字段正确。
      </ConceptNote>
    </div>
  </TraceLayout>
);

export const SceneRecheck1 = () => (
  <TraceLayout step={9} run="run2" expectedPrice={3000} activeLine={{file: "main", line: 14}} stageStates={["done", "done", "active", "idle", "idle"]}>
    <SmallLabel color={COLORS.blue}>RUN 2 · CHECK 01</SmallLabel>
    <div style={{marginTop: 8, fontSize: 35, fontWeight: 820, color: COLORS.ink}}>状态码检查仍然通过</div>
    <div style={{marginTop: 18}}>
      <BooleanFormula
        leftLabel="r.status"
        leftValue="200"
        operator="==="
        rightLabel="EXPECTED"
        rightValue="200"
        result="true"
        pass
        checkName="商品接口返回 200"
        progress="checks 1 / 1"
      />
    </div>
    <div style={{marginTop: 13, padding: "13px 16px", borderRadius: 15, backgroundColor: COLORS.blueSoft, border: "1.5px solid #bfdbfe", fontSize: 20, fontWeight: 720, color: COLORS.blueDark}}>
      服务可用性没有问题；检查函数会继续执行下一条业务断言。
    </div>
    <Reveal delay={186} distance={20} style={{marginTop: 11}}>
      <ConceptNote term="check 的行为">
        每条 check 独立记录：失败不会让脚本立刻崩溃，后续检查仍会继续，最终再交给 thresholds 判断整轮是否达标。
      </ConceptNote>
    </Reveal>
  </TraceLayout>
);

export const SceneRecheckFail = () => {
  const frame = useCurrentFrame();
  const showReal = frame >= 135;
  const thresholdVisible = frame >= 264;
  return (
    <TraceLayout
      step={10}
      run="run2"
      expectedPrice={3000}
      activeLine={{file: "main", line: thresholdVisible ? 8 : 15}}
      stageStates={["done", "done", "done", "error", thresholdVisible ? "error" : "idle"]}
    >
      {showReal ? (
        <Reveal delay={135} distance={18}>
          <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12}}>
            <div>
              <SmallLabel color={COLORS.red}>RUN 2 · REAL TERMINAL SCREENSHOT</SmallLabel>
              <div style={{marginTop: 6, fontSize: 31, fontWeight: 820, color: COLORS.ink}}>业务断言失败，阈值拦住整轮测试</div>
            </div>
            <div style={{padding: "9px 13px", borderRadius: 13, backgroundColor: COLORS.redSoft, border: "1.5px solid #fecaca", fontFamily: MONO, fontSize: 17, fontWeight: 850, color: COLORS.red}}>
              99 = 阈值失败
            </div>
          </div>
          <div style={{marginTop: 11}}>
            <RealShot src="01/screenshots/run2-k6-output.png" height={452} />
          </div>
        </Reveal>
      ) : (
        <>
          <SmallLabel color={COLORS.red}>RUN 2 · CHECK 02</SmallLabel>
          <div style={{marginTop: 8, fontSize: 35, fontWeight: 820, color: COLORS.ink}}>业务断言失败，阈值拦住整轮测试</div>
          <div style={{marginTop: 12}}>
            <BooleanFormula
              leftLabel="r.json('priceCents')"
              leftValue="2900"
              operator="==="
              rightLabel="data.priceCents"
              rightValue="3000"
              result="false"
              pass={false}
              checkName="单价符合预期"
              progress="checks 1 / 2"
            />
          </div>
          <div style={{marginTop: 12, padding: "13px 17px", borderRadius: 15, backgroundColor: COLORS.amberSoft, border: "1.5px solid #fde68a", fontSize: 20, fontWeight: 720, color: COLORS.amber}}>
            正在等待真实 k6 汇总结果写入终端…
          </div>
        </>
      )}
    </TraceLayout>
  );
};

export const SceneTraceConclusion = () => {
  const frame = useCurrentFrame();
  return (
    <TraceLayout step={11} run="result" expectedPrice={2900} activeLine={{file: "data", line: 3, tone: "green"}} stageStates={["done", "done", "done", "error", "error"]}>
      <div style={{display: "flex", alignItems: "center", justifyContent: "space-between"}}>
        <div>
          <SmallLabel color={COLORS.blue}>TRACE SUMMARY · REAL RUN EVIDENCE</SmallLabel>
          <div style={{marginTop: 6, fontSize: 34, fontWeight: 820, color: COLORS.ink}}>真实终端截图与核心结论</div>
        </div>
        <div style={{padding: "11px 16px", borderRadius: 15, backgroundColor: COLORS.blueSoft, border: "1.5px solid #bfdbfe", fontSize: 25, fontWeight: 830, color: COLORS.blueDark}}>
          HTTP 200 ≠ 业务正确
        </div>
      </div>
      <div style={{marginTop: 10}}>
        <RealShot src="01/screenshots/run2-k6-output.png" height={338} />
      </div>
      <div style={{marginTop: 10, display: "grid", gridTemplateColumns: "1.35fr 0.65fr", gap: 13}}>
        <div style={{padding: "12px 15px", borderRadius: 16, backgroundColor: COLORS.blueSoft, border: "1.5px solid #bfdbfe"}}>
          <SmallLabel color={COLORS.blue}>概念回顾</SmallLabel>
          <div style={{marginTop: 5, fontSize: 20, lineHeight: 1.38, fontWeight: 760, color: COLORS.ink}}>
            冒烟测试：关键路径可用 · 断言：单次结果正确 · 阈值：整轮达标
          </div>
        </div>
        <div
          style={{
            padding: "12px 15px",
            borderRadius: 16,
            backgroundColor: COLORS.greenSoft,
            border: "1.5px solid #a7f3d0",
            opacity: interpolate(frame, [376, 406], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}),
            translate: interpolate(frame, [376, 406], ["0px 18px", "0px 0px"], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}),
          }}
        >
          <SmallLabel color={COLORS.green}>练习后恢复</SmallLabel>
          <div style={{marginTop: 5, fontFamily: MONO, fontSize: 19, fontWeight: 850, color: COLORS.green}}>priceCents: 2900</div>
        </div>
      </div>
    </TraceLayout>
  );
};
