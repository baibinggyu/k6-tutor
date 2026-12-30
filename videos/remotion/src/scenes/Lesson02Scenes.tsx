import {Reveal} from "../components/Shared";
import {Arrow, ChapterTraceLayout, ConceptNote, InfoCard, RealShot, SmallLabel, palette} from "../components/TraceShell";
import {chapterCode} from "./chapterCode";
import {COLORS, MONO} from "../theme";
import {useCurrentFrame} from "remotion";

const stages = ["DATA", "CONFIG", "CREATE", "CHECK", "RESULT"] as const;
const files = chapterCode["02"];

const IntroCard = ({side, title, body, tone}: {readonly side: string; readonly title: string; readonly body: string; readonly tone: "blue" | "green"}) => (
  <div style={{flex: 1, padding: "23px 24px", borderRadius: 22, backgroundColor: palette[tone].bg, border: `1.5px solid ${palette[tone].border}`}}>
    <SmallLabel color={palette[tone].fg}>{side}</SmallLabel>
    <div style={{marginTop: 10, fontSize: 30, fontWeight: 820, color: COLORS.ink}}>{title}</div>
    <div style={{marginTop: 7, fontSize: 19, color: COLORS.inkSoft}}>{body}</div>
  </div>
);

export const L02Intro = () => (
  <ChapterTraceLayout lessonNumber="02" title="数据驱动与边界值" step={0} totalSteps={10} runLabel="RUN 1 · 7 CASES" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"]}} activeFile="data.json" activeLine={1} stages={stages} stageStates={["active", "idle", "idle", "idle", "idle"]}>
    <div style={{height: "100%", display: "flex", flexDirection: "column", justifyContent: "center"}}>
      <SmallLabel color={COLORS.blue}>DEBUG TRACE · 边界值分析</SmallLabel>
      <div style={{marginTop: 9, fontSize: 42, fontWeight: 830, letterSpacing: -1.2, color: COLORS.ink}}>把数量限制变成可维护的用例表</div>
      <div style={{marginTop: 24, display: "flex", alignItems: "center", gap: 16}}>
        <IntroCard side="LEFT · REAL CODE" title="data.json + main.js" body="边界记录、共享数组与动态断言" tone="blue" />
        <Arrow />
        <IntroCard side="RIGHT · REAL RUN" title="真实请求与结果" body="每条记录执行一次，再核对订单数" tone="green" />
      </div>
      <div style={{marginTop: 20}}>
        <ConceptNote term="本章新概念">边界值分析、SharedArray、exec.scenario.iterationInTest、expectedStatuses、响应回调与动态 check。</ConceptNote>
      </div>
    </div>
  </ChapterTraceLayout>
);

const boundaryRows = [
  ["0", "400", "最小值 - 1 · 拒绝"],
  ["1", "201", "最小合法值 · 创建"],
  ["10", "201", "最大合法值 · 创建"],
  ["11", "400", "最大值 + 1 · 拒绝"],
  ["1.5", "400", "非整数 · 拒绝"],
  ['"2"', "400", "字符串类型 · 拒绝"],
  ["null", "400", "空值类型 · 拒绝"],
];

export const L02DataTable = () => (
  <ChapterTraceLayout lessonNumber="02" title="数据驱动与边界值" step={1} totalSteps={10} runLabel="RUN 1 · 7 CASES" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"]}} activeFile="data.json" activeLine={2} stages={stages} stageStates={["active", "idle", "idle", "idle", "idle"]}>
    <SmallLabel color={COLORS.blue}>OPEN · data.json</SmallLabel>
    <div style={{marginTop: 7, fontSize: 34, fontWeight: 820, color: COLORS.ink}}>边界值分析：围绕两端取值</div>
    <div style={{marginTop: 12, borderRadius: 17, overflow: "hidden", border: `1.5px solid ${COLORS.line}`}}>
      <div style={{display: "grid", gridTemplateColumns: "1fr 0.75fr 1.9fr", padding: "9px 15px", backgroundColor: "#f8fafc", fontFamily: MONO, fontSize: 15, fontWeight: 850, color: COLORS.muted}}><span>QUANTITY</span><span>EXPECTED</span><span>MEANING</span></div>
      {boundaryRows.map((row, idx) => (
        <div key={row[0]} style={{display: "grid", gridTemplateColumns: "1fr 0.75fr 1.9fr", padding: "8px 15px", backgroundColor: idx % 2 ? "#fbfdff" : "#fff", borderTop: `1px solid ${COLORS.line}`, fontSize: 18, fontWeight: 700}}>
          <span style={{fontFamily: MONO, fontWeight: 850, color: COLORS.ink}}>{row[0]}</span>
          <span style={{fontFamily: MONO, fontWeight: 850, color: row[1] === "201" ? COLORS.green : COLORS.amber}}>{row[1]}</span>
          <span style={{color: COLORS.inkSoft}}>{row[2]}</span>
        </div>
      ))}
    </div>
    <div style={{marginTop: 11}}><ConceptNote term="边界值分析">最小值与最大值前后，加上非整数、字符串、空值等非法类型。</ConceptNote></div>
  </ChapterTraceLayout>
);

const VUBadge = ({label, tone = "blue"}: {readonly label: string; readonly tone?: "blue" | "green"}) => (
  <div style={{padding: "14px 18px", borderRadius: 15, backgroundColor: palette[tone].bg, border: `1.5px solid ${palette[tone].border}`, fontFamily: MONO, fontSize: 22, fontWeight: 850, color: palette[tone].fg}}>{label}</div>
);

export const L02SharedArray = () => (
  <ChapterTraceLayout lessonNumber="02" title="数据驱动与边界值" step={2} totalSteps={10} runLabel="RUN 1 · 7 CASES" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"], ["api.js"]: files["api.js"]}} activeFile="main.js" activeLine={6} stages={stages} stageStates={["done", "active", "idle", "idle", "idle"]}>
    <SmallLabel color={COLORS.blue}>EXECUTE · SharedArray</SmallLabel>
    <div style={{marginTop: 7, fontSize: 34, fontWeight: 820, color: COLORS.ink}}>只读数据由所有 VU 共用</div>
    <div style={{marginTop: 22, display: "flex", alignItems: "center", gap: 14}}>
      <InfoCard label="SOURCE" title="data.json" tone="violet" />
      <Arrow />
      <div style={{flex: 1.25}}><InfoCard label="SHAREDARRAY" title="SharedArray('数量边界')" tone="blue">初始化一次，只读共享</InfoCard></div>
      <Arrow />
      <div style={{display: "flex", flexDirection: "column", gap: 10}}><VUBadge label="VU 1" /><VUBadge label="VU 2" tone="green" /></div>
    </div>
    <div style={{marginTop: 18}}><ConceptNote term="SharedArray">来自 k6/data 的只读共享数组；同一份数据可供所有 VU 读取，减少重复加载与复制。</ConceptNote></div>
  </ChapterTraceLayout>
);

export const L02Options = () => (
  <ChapterTraceLayout lessonNumber="02" title="数据驱动与边界值" step={3} totalSteps={10} runLabel="RUN 1 · 7 CASES" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"], ["api.js"]: files["api.js"]}} activeFile="main.js" activeLine={7} stages={stages} stageStates={["done", "active", "idle", "idle", "idle"]}>
    <SmallLabel color={COLORS.blue}>READ · options</SmallLabel>
    <div style={{marginTop: 7, fontSize: 34, fontWeight: 820, color: COLORS.ink}}>2 个 VU 共享 7 次迭代</div>
    <div style={{marginTop: 16, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14}}>
      <InfoCard label="vus" title="2 个虚拟用户" tone="blue">两个 VU 模拟并发执行</InfoCard>
      <InfoCard label="iterations = cases.length" title="7 次迭代" tone="green">合计 7 次，不是 2 × 7 = 14</InfoCard>
    </div>
    <div style={{marginTop: 16, padding: "20px 21px", borderRadius: 19, backgroundColor: "#f8fafc", border: `1.5px solid ${COLORS.line}`}}>
      <SmallLabel>SHARED ITERATIONS</SmallLabel>
      <div style={{marginTop: 11, display: "flex", alignItems: "center", gap: 12}}><VUBadge label="VU 1" /><VUBadge label="VU 2" tone="green" /><Arrow /><div style={{flex: 1, padding: "13px 15px", borderRadius: 14, backgroundColor: COLORS.amberSoft, border: "1.5px solid #fde68a", fontFamily: MONO, fontSize: 21, fontWeight: 850, color: COLORS.amber}}>cases[0] … cases[6] · 合计 7 条</div></div>
    </div>
    <div style={{marginTop: 14}}><ConceptNote term="vus + iterations">`vus` 决定几个虚拟用户；`iterations` 是整轮共享的总迭代数。</ConceptNote></div>
  </ChapterTraceLayout>
);

export const L02Exec = () => (
  <ChapterTraceLayout lessonNumber="02" title="数据驱动与边界值" step={4} totalSteps={10} runLabel="RUN 1 · 7 CASES" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"], ["api.js"]: files["api.js"]}} activeFile="main.js" activeLine={10} stages={stages} stageStates={["done", "active", "idle", "idle", "idle"]}>
    <SmallLabel color={COLORS.blue}>EXECUTE · exec.scenario.iterationInTest</SmallLabel>
    <div style={{marginTop: 7, fontSize: 34, fontWeight: 820, color: COLORS.ink}}>迭代序号 → 对应边界记录</div>
    <div style={{marginTop: 19, display: "grid", gridTemplateColumns: "1fr 54px 1.15fr", gap: 12, alignItems: "center"}}>
      <div style={{padding: "20px 20px", borderRadius: 18, backgroundColor: COLORS.blueSoft, border: "1.5px solid #bfdbfe"}}><SmallLabel color={COLORS.blue}>GLOBAL INDEX</SmallLabel><div style={{marginTop: 8, fontFamily: MONO, fontSize: 31, fontWeight: 900, color: COLORS.ink}}>iterationInTest</div><div style={{marginTop: 6, fontFamily: MONO, fontSize: 20, color: COLORS.blue}}>0 · 1 · 2 · 3 · 4 · 5 · 6</div></div>
      <Arrow />
      <div style={{padding: "20px 20px", borderRadius: 18, backgroundColor: COLORS.greenSoft, border: "1.5px solid #a7f3d0"}}><SmallLabel color={COLORS.green}>ROW</SmallLabel><div style={{marginTop: 8, fontFamily: MONO, fontSize: 28, fontWeight: 850, color: COLORS.ink}}>cases[index]</div><div style={{marginTop: 6, fontFamily: MONO, fontSize: 19, color: COLORS.green}}>0 → 1 → 10 → 11 → 1.5 → "2" → null</div></div>
    </div>
    <div style={{marginTop: 20}}><ConceptNote term="exec 模块">`exec.scenario.iterationInTest` 返回场景内全局迭代序号；7 条数据因此每条执行一次。</ConceptNote></div>
  </ChapterTraceLayout>
);

export const L02ExpectedStatuses = () => (
  <ChapterTraceLayout lessonNumber="02" title="数据驱动与边界值" step={5} totalSteps={10} runLabel="RUN 1 · 7 CASES" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"], ["api.js"]: files["api.js"]}} activeFile="api.js" activeLine={12} stages={stages} stageStates={["done", "active", "idle", "idle", "idle"]}>
    <SmallLabel color={COLORS.blue}>EXECUTE · api.js → create()</SmallLabel>
    <div style={{marginTop: 7, fontSize: 34, fontWeight: 820, color: COLORS.ink}}>预期拒绝，不算 HTTP 意外失败</div>
    <div style={{marginTop: 17, display: "grid", gridTemplateColumns: "1fr 50px 1fr 50px 1fr", gap: 10, alignItems: "center"}}>
      <InfoCard label="CASE" title="status = 400" tone="amber">来自 data.json</InfoCard><Arrow />
      <InfoCard label="CALL" title="http.post(...)" tone="blue">封装为 create()</InfoCard><Arrow />
      <InfoCard label="DECLARE" title="expectedStatuses(400)" tone="green">400 是预期状态</InfoCard>
    </div>
    <div style={{marginTop: 18}}><ConceptNote term="http.expectedStatuses">`responseCallback` 把 expected 交给它；符合声明的 400 不会被计为 `http_req_failed`。</ConceptNote></div>
    <div style={{marginTop: 10}}><ConceptNote term="http_req_failed" tone="violet">它衡量“实际状态是否属于预期集合”，而不是简单判断状态码是否小于 400。</ConceptNote></div>
  </ChapterTraceLayout>
);

export const L02Check = () => (
  <ChapterTraceLayout lessonNumber="02" title="数据驱动与边界值" step={6} totalSteps={10} runLabel="RUN 1 · 7 CASES" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"], ["api.js"]: files["api.js"]}} activeFile="main.js" activeLine={13} stages={stages} stageStates={["done", "done", "done", "active", "idle"]}>
    <SmallLabel color={COLORS.blue}>EXECUTE · check(res, ...)</SmallLabel>
    <div style={{marginTop: 7, fontSize: 34, fontWeight: 820, color: COLORS.ink}}>一条数据，一组按预期分支的断言</div>
    <div style={{marginTop: 15, display: "grid", gridTemplateColumns: "1fr 58px 1fr 58px 1.05fr", gap: 10, alignItems: "center"}}>
      <InfoCard label="合法创建 · 201" title="totalCents" tone="green">2900 × quantity</InfoCard><Arrow />
      <div style={{textAlign: "center", fontFamily: MONO, fontSize: 22, fontWeight: 850, color: COLORS.muted}}>OR</div><Arrow />
      <InfoCard label="预期拒绝 · 400" title="error" tone="amber">invalid order</InfoCard>
    </div>
    <div style={{marginTop: 15, padding: "14px 17px", borderRadius: 16, backgroundColor: COLORS.blueSoft, border: "1.5px solid #bfdbfe", fontFamily: MONO, fontSize: 18, fontWeight: 750, color: COLORS.blueDark}}>['数量 ' + JSON.stringify(row.quantity)]: r =&gt; ...</div>
    <div style={{marginTop: 12}}><ConceptNote term="动态 check 名称">每条断言用真实数量命名，汇总里可直接看到 7 条数据分别通过或失败。</ConceptNote></div>
  </ChapterTraceLayout>
);

export const L02Pass = () => (
  <ChapterTraceLayout lessonNumber="02" title="数据驱动与边界值" step={7} totalSteps={10} runLabel="RUN 1 · 7 CASES" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"], ["api.js"]: files["api.js"]}} activeFile="main.js" activeLine={7} activeTone="green" stages={stages} stageStates={["done", "done", "done", "done", "active"]}>
    <SmallLabel color={COLORS.green}>RUN 1 · REAL TERMINAL SCREENSHOT</SmallLabel>
    <div style={{marginTop: 6, fontSize: 33, fontWeight: 820, color: COLORS.ink}}>7 次迭代，2 条创建 · 5 条拒绝</div>
    <div style={{marginTop: 12}}><RealShot src="02/screenshots/pass-k6-output.png" height={395} /></div>
    <div style={{marginTop: 11, padding: "11px 15px", borderRadius: 15, backgroundColor: COLORS.greenSoft, border: "1.5px solid #a7f3d0", fontSize: 19, fontWeight: 720, color: COLORS.green}}>真实报告中：checks 100% · http_req_failed 0% · 订单总数 2 · 退出码 0</div>
  </ChapterTraceLayout>
);

export const L02Exercise = () => {
  const frame = useCurrentFrame();
  const showResult = frame >= 292;
  return (
    <ChapterTraceLayout lessonNumber="02" title="数据驱动与边界值" step={8} totalSteps={10} runLabel="RUN 2 · 11 CASES" runTone="amber" codeFiles={{["data.json · 练习版"]: files["data.json · 练习版"], ["main.js"]: files["main.js"]}} activeFile="data.json · 练习版" activeLine={8} activeTone="amber" stages={stages} stageStates={["active", "idle", "idle", "idle", "idle"]}>
      {showResult ? (
        <Reveal delay={292} distance={16}>
          <SmallLabel color={COLORS.green}>RUN 2 · REAL TERMINAL + REPORT</SmallLabel>
          <div style={{marginTop: 6, fontSize: 33, fontWeight: 820, color: COLORS.ink}}>11 条用例全部通过，订单总数变成 4</div>
          <div style={{marginTop: 11}}><RealShot src="02/screenshots/exercise-k6-output.png" height={410} /></div>
        </Reveal>
      ) : (
        <>
          <SmallLabel color={COLORS.amber}>EXERCISE · 向 data.json 追加 4 条</SmallLabel>
          <div style={{marginTop: 7, fontSize: 34, fontWeight: 820, color: COLORS.ink}}>先预测，再重跑同一套断言</div>
          <div style={{marginTop: 14, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 11}}>
            <InfoCard label="ADD · 2" title="status: 201" tone="green">合法 · totalCents 5800</InfoCard>
            <InfoCard label="ADD · 9" title="status: 201" tone="green">合法 · totalCents 26100</InfoCard>
            <InfoCard label="ADD · -1" title="status: 400" tone="amber">低于最小值 · 拒绝</InfoCard>
            <InfoCard label="ADD · true" title="status: 400" tone="amber">布尔类型 · 拒绝</InfoCard>
          </div>
          <div style={{marginTop: 13}}><ConceptNote term="数据驱动">只改数据文件，不改 main.js 断言；iterations 自动变成 cases.length = 11。</ConceptNote></div>
        </>
      )}
    </ChapterTraceLayout>
  );
};

export const L02Recap = () => (
  <ChapterTraceLayout lessonNumber="02" title="数据驱动与边界值" step={9} totalSteps={10} runLabel="RUN 1 + RUN 2" codeFiles={{["data.json · 练习版"]: files["data.json · 练习版"], ["main.js"]: files["main.js"], ["api.js"]: files["api.js"]}} activeFile="data.json · 练习版" activeLine={8} activeTone="green" stages={stages} stageStates={["done", "done", "done", "done", "done"]}>
    <SmallLabel color={COLORS.blue}>TRACE SUMMARY</SmallLabel>
    <div style={{marginTop: 7, fontSize: 34, fontWeight: 820, color: COLORS.ink}}>三个可复用结论</div>
    <div style={{marginTop: 18, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 13}}>
      <InfoCard label="边界值分析" title="两端 + 前后" tone="blue">最小值、最大值及两侧，再补非法类型</InfoCard>
      <InfoCard label="数据驱动" title="数据集中管理" tone="green">新增行即新增用例，断言逻辑不重复写</InfoCard>
      <InfoCard label="expectedStatuses" title="预期 ≠ 意外" tone="violet">声明 400 为预期，才能看清真正异常</InfoCard>
    </div>
    <div style={{marginTop: 19, padding: "18px 20px", borderRadius: 18, backgroundColor: COLORS.blueSoft, border: "1.5px solid #bfdbfe", fontFamily: MONO, fontSize: 20, lineHeight: 1.55, fontWeight: 760, color: COLORS.blueDark}}>
      7 cases → 2 orders · 11 cases → 4 orders · checks 100% · exit 0
    </div>
    <div style={{marginTop: 13}}><ConceptNote term="SharedArray + iterationInTest" tone="green">共享数据只读复用，全局迭代序号保证每条记录只执行一次。</ConceptNote></div>
  </ChapterTraceLayout>
);
