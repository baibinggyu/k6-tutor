import {Reveal} from "../components/Shared";
import {Arrow, ChapterTraceLayout, CompareCard, ConceptNote, InfoCard, RealShot, SmallLabel} from "../components/TraceShell";
import {chapterCode} from "./chapterCode";
import {COLORS, MONO} from "../theme";
import {useCurrentFrame} from "remotion";

const stages = ["SETUP", "FIRST", "RETRY", "CONFLICT", "RESULT"] as const;
const files = chapterCode["05"];

export const L05Intro = () => (
  <ChapterTraceLayout lessonNumber="05" title="重复提交与幂等性" step={0} totalSteps={12} runLabel="RUN 1 · 3 VUs" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"], ["api.js"]: files["api.js"]}} activeFile="data.json" activeLine={1} stages={stages} stageStates={["active", "idle", "idle", "idle", "idle"]}>
    <div style={{height: "100%", display: "flex", flexDirection: "column", justifyContent: "center"}}>
      <SmallLabel color={COLORS.blue}>DEBUG TRACE · 幂等性</SmallLabel>
      <div style={{marginTop: 9, fontSize: 42, fontWeight: 830, letterSpacing: -1.2, color: COLORS.ink}}>客户端重试，会不会意外创建两张订单？</div>
      <div style={{marginTop: 23, display: "flex", alignItems: "center", gap: 12}}>
        <InfoCard label="FIRST · 201" title="创建新单" tone="green">id = 1 · 5800 分</InfoCard><Arrow />
        <InfoCard label="RETRY · 200" title="返回原单" tone="blue">同 key + 同数量</InfoCard><Arrow />
        <InfoCard label="CONFLICT · 409" title="拒绝冲突" tone="red">同 key + 不同数量</InfoCard>
      </div>
      <div style={{marginTop: 19}}><ConceptNote term="本章新概念">幂等键、Idempotency-Key 请求头、重试复用原单、409 冲突、订单计数与顺序重试的局限。</ConceptNote></div>
    </div>
  </ChapterTraceLayout>
);

export const L05DataOptions = () => (
  <ChapterTraceLayout lessonNumber="05" title="重复提交与幂等性" step={1} totalSteps={12} runLabel="RUN 1 · 3 VUs" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"], ["api.js"]: files["api.js"]}} activeFile="main.js" activeLine={6} stages={stages} stageStates={["active", "idle", "idle", "idle", "idle"]}>
    <SmallLabel color={COLORS.blue}>READ · data.json + options</SmallLabel>
    <div style={{marginTop: 7, fontSize: 34, fontWeight: 820, color: COLORS.ink}}>同键请求的数量 2、2、3</div>
    <div style={{marginTop: 15, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12}}>
      <InfoCard label="quantity" title="2" tone="green">首次与重试</InfoCard>
      <InfoCard label="conflictQuantity" title="3" tone="red">同键不同数量</InfoCard>
      <InfoCard label="user" title="alice" tone="blue">幂等作用域内</InfoCard>
    </div>
    <div style={{marginTop: 15, padding: "16px 19px", borderRadius: 18, backgroundColor: "#f8fafc", border: `1.5px solid ${COLORS.line}`}}>
      <SmallLabel>options · 共享迭代</SmallLabel>
      <div style={{marginTop: 10, display: "flex", alignItems: "center", gap: 12}}>
        <span style={{padding: "10px 14px", borderRadius: 12, backgroundColor: COLORS.blueSoft, border: "1.5px solid #bfdbfe", fontFamily: MONO, fontSize: 20, fontWeight: 850, color: COLORS.blue}}>vus: 3</span>
        <Arrow />
        <span style={{padding: "10px 14px", borderRadius: 12, backgroundColor: COLORS.greenSoft, border: "1.5px solid #a7f3d0", fontFamily: MONO, fontSize: 20, fontWeight: 850, color: COLORS.green}}>iterations: 9 合计</span>
      </div>
    </div>
    <div style={{marginTop: 13}}><ConceptNote term="thresholds">checks 必须 100%，http_req_failed 必须 0%；9 次迭代由 3 个 VU 共享，不是 27 次。</ConceptNote></div>
  </ChapterTraceLayout>
);

export const L05Keys = () => (
  <ChapterTraceLayout lessonNumber="05" title="重复提交与幂等性" step={2} totalSteps={12} runLabel="RUN 1 · 3 VUs" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"], ["api.js"]: files["api.js"]}} activeFile="main.js" activeLine={10} stages={stages} stageStates={["active", "idle", "idle", "idle", "idle"]}>
    <SmallLabel color={COLORS.blue}>EXECUTE · setup + iterationInTest</SmallLabel>
    <div style={{marginTop: 7, fontSize: 34, fontWeight: 820, color: COLORS.ink}}>每次迭代一个独立业务意图</div>
    <div style={{marginTop: 15, display: "grid", gridTemplateColumns: "0.85fr 50px 1.15fr", gap: 11, alignItems: "center"}}>
      <InfoCard label="setup()" title="token" tone="blue">登录一次</InfoCard><Arrow /><InfoCard label="iterationInTest" title="0 … 8" tone="green">9 次迭代序号</InfoCard>
    </div>
    <div style={{marginTop: 15, padding: "17px 19px", borderRadius: 18, backgroundColor: "#0f172a", fontFamily: MONO, fontSize: 22, lineHeight: 1.6, color: "#e2e8f0"}}>
      <div><span style={{color: "#93c5fd"}}>const</span> key = <span style={{color: "#86efac"}}>'purchase-'</span> + exec.scenario.iterationInTest;</div>
      <div style={{color: "#cbd5e1"}}>purchase-0 · purchase-1 · … · purchase-8</div>
    </div>
    <div style={{marginTop: 13}}><ConceptNote term="幂等键 Idempotency-Key" tone="violet">同一个用户 + 同一幂等键，只对应一次业务意图和一张订单。</ConceptNote></div>
  </ChapterTraceLayout>
);

export const L05First = () => (
  <ChapterTraceLayout lessonNumber="05" title="重复提交与幂等性" step={3} totalSteps={12} runLabel="RUN 1 · 3 VUs" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"], ["api.js"]: files["api.js"]}} activeFile="main.js" activeLine={11} stages={stages} stageStates={["active", "active", "idle", "idle", "idle"]}>
    <SmallLabel color={COLORS.blue}>REQUEST 1 · 首次创建</SmallLabel>
    <div style={{marginTop: 7, fontSize: 34, fontWeight: 820, color: COLORS.ink}}>新键首次出现：201 创建订单</div>
    <div style={{marginTop: 16, padding: "18px 20px", borderRadius: 18, backgroundColor: COLORS.greenSoft, border: "1.5px solid #a7f3d0"}}>
      <div style={{fontFamily: MONO, fontSize: 20, fontWeight: 800, color: COLORS.ink}}>POST /private/orders · Idempotency-Key: purchase-0</div>
      <div style={{marginTop: 9, fontFamily: MONO, fontSize: 23, fontWeight: 850, color: COLORS.green}}>201 Created · {"{ id:'1', totalCents:5800 }"}</div>
    </div>
    <div style={{marginTop: 14}}><CompareCard leftLabel="first.status" leftValue="201" rightLabel="id present" rightValue="true" result="true" pass title="首次创建成功" detail="服务端记录用户 + 幂等键 → 原单" /></div>
    <div style={{marginTop: 12}}><ConceptNote term="首次请求">没有旧记录，所以服务端创建订单并返回 201；后续同键请求会查找这条记录。</ConceptNote></div>
  </ChapterTraceLayout>
);

export const L05Retry = () => (
  <ChapterTraceLayout lessonNumber="05" title="重复提交与幂等性" step={4} totalSteps={12} runLabel="RUN 1 · 3 VUs" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"], ["api.js"]: files["api.js"]}} activeFile="main.js" activeLine={12} stages={stages} stageStates={["done", "done", "active", "idle", "idle"]}>
    <SmallLabel color={COLORS.blue}>REQUEST 2 · 同键同参重试</SmallLabel>
    <div style={{marginTop: 7, fontSize: 34, fontWeight: 820, color: COLORS.ink}}>不是再创建一次，而是复用原单</div>
    <div style={{marginTop: 18}}><CompareCard leftLabel="retry id" leftValue="first.id" rightLabel="first id" rightValue="1" result="true" pass title="重试复用原单：200 + 相同 id" detail="数量相同，幂等键相同 → 返回第一次创建的订单" /></div>
    <div style={{marginTop: 14}}><ConceptNote term="幂等性">重复请求产生相同的业务效果；客户端收到超时或丢包时可以安全重试，不会重复扣单。</ConceptNote></div>
  </ChapterTraceLayout>
);

export const L05Conflict = () => (
  <ChapterTraceLayout lessonNumber="05" title="重复提交与幂等性" step={5} totalSteps={12} runLabel="RUN 1 · 3 VUs" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"], ["api.js"]: files["api.js"]}} activeFile="main.js" activeLine={13} stages={stages} stageStates={["done", "done", "done", "active", "idle"]}>
    <SmallLabel color={COLORS.red}>REQUEST 3 · 同键不同数量</SmallLabel>
    <div style={{marginTop: 7, fontSize: 34, fontWeight: 820, color: COLORS.ink}}>同键换了请求内容：409 冲突</div>
    <div style={{marginTop: 18}}><CompareCard leftLabel="existing total" leftValue="5800" rightLabel="new total" rightValue="8700" op="≠" result="409" pass title="同一个键不能代表两种不同请求" detail="已有订单金额 5800 分，新数量 3 应付 8700 分" /></div>
    <div style={{marginTop: 14}}><ConceptNote term="409 Conflict" tone="red">重复使用幂等键时必须携带相同请求；参数变化应拒绝，避免把两笔不同意图混成一张单。</ConceptNote></div>
  </ChapterTraceLayout>
);

export const L05Sequence = () => (
  <ChapterTraceLayout lessonNumber="05" title="重复提交与幂等性" step={6} totalSteps={12} runLabel="RUN 1 · 3 VUs" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"], ["api.js"]: files["api.js"]}} activeFile="main.js" activeLine={13} stages={stages} stageStates={["done", "done", "done", "done", "active"]}>
    <SmallLabel color={COLORS.green}>REAL API SEQUENCE · tokens redacted</SmallLabel>
    <div style={{marginTop: 6, fontSize: 33, fontWeight: 820, color: COLORS.ink}}>一次业务意图的三步真实响应</div>
    <div style={{marginTop: 11}}><RealShot src="05/screenshots/idempotency-sequence.png" height={260} /></div>
    <div style={{marginTop: 12, padding: "14px 17px", borderRadius: 16, backgroundColor: COLORS.greenSoft, border: "1.5px solid #a7f3d0", fontSize: 21, fontWeight: 760, color: COLORS.green}}>201 创建 → 200 返回同一 id → 409 拒绝不同数量</div>
  </ChapterTraceLayout>
);

export const L05Headers = () => (
  <ChapterTraceLayout lessonNumber="05" title="重复提交与幂等性" step={7} totalSteps={12} runLabel="RUN 1 · 3 VUs" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"], ["api.js"]: files["api.js"]}} activeFile="api.js" activeLine={18} stages={stages} stageStates={["done", "done", "done", "done", "active"]}>
    <SmallLabel color={COLORS.blue}>api.js · headers + expectedStatuses</SmallLabel>
    <div style={{marginTop: 7, fontSize: 34, fontWeight: 820, color: COLORS.ink}}>令牌、幂等键与预期状态一起声明</div>
    <div style={{marginTop: 16, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 13}}>
      <InfoCard label="Authorization" title="Bearer &lt;token&gt;" tone="blue">认证用户</InfoCard>
      <InfoCard label="Idempotency-Key" title="purchase-N" tone="green">标识业务意图</InfoCard>
    </div>
    <div style={{marginTop: 14, padding: "16px 18px", borderRadius: 17, backgroundColor: "#0f172a", fontFamily: MONO, fontSize: 20, lineHeight: 1.55, color: "#e2e8f0"}}>expectedStatuses: 201 / 200 / 409<br />分别对应首次、重试、冲突</div>
    <div style={{marginTop: 12}}><ConceptNote term="预期状态" tone="amber">三个状态都符合各自测试意图，所以基线中不会产生 http_req_failed；若重试实际返回 201，才说明出现意外。</ConceptNote></div>
  </ChapterTraceLayout>
);

export const L05Server = () => (
  <ChapterTraceLayout lessonNumber="05" title="重复提交与幂等性" step={8} totalSteps={12} runLabel="RUN 1 · 3 VUs" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"], ["api.js"]: files["api.js"]}} activeFile="main.js" activeLine={14} stages={stages} stageStates={["done", "done", "done", "done", "active"]}>
    <SmallLabel color={COLORS.blue}>SERVER RULE · scope = user + "/" + key</SmallLabel>
    <div style={{marginTop: 7, fontSize: 34, fontWeight: 820, color: COLORS.ink}}>先查幂等记录，再决定创建或返回</div>
    <div style={{marginTop: 15, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 11}}>
      <InfoCard label="NO RECORD" title="→ 201 新订单" tone="green">写入 user + key 作用域</InfoCard>
      <InfoCard label="SAME TOTAL" title="→ 200 原订单" tone="blue">返回第一次创建的 id</InfoCard>
      <InfoCard label="DIFFERENT TOTAL" title="→ 409 conflict" tone="red">同键不同数量</InfoCard>
      <InfoCard label="NO KEY" title="→ 400" tone="amber">必须携带幂等键</InfoCard>
    </div>
    <div style={{marginTop: 13}}><ConceptNote term="幂等作用域" tone="violet">服务端以“用户 + 幂等键”定位记录，既隔离不同用户，也防止跨请求误用。</ConceptNote></div>
  </ChapterTraceLayout>
);

export const L05Pass = () => (
  <ChapterTraceLayout lessonNumber="05" title="重复提交与幂等性" step={9} totalSteps={12} runLabel="RUN 1 · 3 VUs" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"], ["api.js"]: files["api.js"]}} activeFile="main.js" activeLine={6} activeTone="green" stages={stages} stageStates={["done", "done", "done", "done", "active"]}>
    <SmallLabel color={COLORS.green}>RUN 1 · REAL TERMINAL SCREENSHOT</SmallLabel>
    <div style={{marginTop: 6, fontSize: 33, fontWeight: 820, color: COLORS.ink}}>28 请求 · 27 检查 · 只创建 9 张订单</div>
    <div style={{marginTop: 11}}><RealShot src="05/screenshots/pass-k6-output.png" height={398} /></div>
    <div style={{marginTop: 10, padding: "11px 15px", borderRadius: 15, backgroundColor: COLORS.greenSoft, border: "1.5px solid #a7f3d0", fontSize: 19, fontWeight: 720, color: COLORS.green}}>checks 100% · http_req_failed 0% · 9 次迭代 → 9 张订单 · 退出码 0</div>
  </ChapterTraceLayout>
);

export const L05Exercise = () => {
  const frame = useCurrentFrame();
  const showResult = frame >= 161;
  return (
    <ChapterTraceLayout lessonNumber="05" title="重复提交与幂等性" step={10} totalSteps={12} runLabel="RUN 2 · NEW RETRY KEY" runTone="red" codeFiles={{["main.js · 改用新键"]: files["main.js · 改用新键"], ["api.js"]: files["api.js"]}} activeFile="main.js · 改用新键" activeLine={12} activeTone="red" stages={stages} stageStates={["done", "done", "error", "done", showResult ? "error" : "idle"]}>
      {showResult ? (
        <Reveal delay={161} distance={16}>
          <SmallLabel color={COLORS.red}>RUN 2 · REAL TERMINAL + EXERCISE REPORT</SmallLabel>
          <div style={{marginTop: 6, fontSize: 32, fontWeight: 820, color: COLORS.ink}}>重试变成新单：18 张订单，阈值失败</div>
          <div style={{marginTop: 10}}><RealShot src="05/screenshots/exercise-k6-output.png" height={405} /></div>
          <div style={{marginTop: 10, padding: "10px 14px", borderRadius: 14, backgroundColor: COLORS.redSoft, border: "1.5px solid #fecaca", fontSize: 18, fontWeight: 760, color: COLORS.red}}>checks 66.66% · http_req_failed 32.14% · orders 18 · exit 99</div>
        </Reveal>
      ) : (
        <>
          <SmallLabel color={COLORS.red}>EXERCISE · 第二次请求换新键</SmallLabel>
          <div style={{marginTop: 7, fontSize: 34, fontWeight: 820, color: COLORS.ink}}>只改 key，重试就不再是重试</div>
          <div style={{marginTop: 17, padding: "18px 21px", borderRadius: 19, backgroundColor: "#0f172a", fontFamily: MONO, fontSize: 21, lineHeight: 1.65, color: "#e2e8f0"}}>
            <div style={{color: "#fca5a5"}}>- const retry = create(data.quantity, 200, token, key);</div>
            <div style={{color: "#86efac"}}>+ const retry = create(data.quantity, 200, token, key + '-new');</div>
          </div>
          <div style={{marginTop: 15}}><ConceptNote term="预测再运行" tone="amber">新键没有旧记录，服务端会再创建一单：9 次迭代应从 9 单变成 18 单，且重试检查失败。</ConceptNote></div>
        </>
      )}
    </ChapterTraceLayout>
  );
};

export const L05Recap = () => (
  <ChapterTraceLayout lessonNumber="05" title="重复提交与幂等性" step={11} totalSteps={12} runLabel="RUN 1 vs RUN 2" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"], ["api.js"]: files["api.js"]}} activeFile="main.js" activeLine={12} activeTone="green" stages={stages} stageStates={["done", "done", "done", "error", "error"]}>
    <SmallLabel color={COLORS.blue}>TRACE SUMMARY</SmallLabel>
    <div style={{marginTop: 7, fontSize: 34, fontWeight: 820, color: COLORS.ink}}>幂等性：同键同参，只产生一次业务效果</div>
    <div style={{marginTop: 15, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12}}>
      <InfoCard label="201 → 200" title="首次创建 / 重试" tone="green">返回原订单 id · 9 单</InfoCard>
      <InfoCard label="409" title="同键不同参数" tone="red">拒绝冲突 · 不覆盖原单</InfoCard>
      <InfoCard label="18 单" title="重试换新键" tone="amber">checks 66.66% · HTTP 32.14%</InfoCard>
    </div>
    <div style={{marginTop: 15, padding: "15px 18px", borderRadius: 17, backgroundColor: COLORS.blueSoft, border: "1.5px solid #bfdbfe", fontSize: 22, lineHeight: 1.45, fontWeight: 770, color: COLORS.blueDark}}>基线：9 次迭代 → 9 单 → exit 0<br />换键：9 次迭代 → 18 单 → exit 99</div>
    <div style={{marginTop: 12}}><ConceptNote term="尚未覆盖的并发竞争" tone="violet">本章 3 个请求是顺序执行；还需要并发发送同一幂等键，才能验证同时到达时的唯一性。</ConceptNote></div>
  </ChapterTraceLayout>
);
