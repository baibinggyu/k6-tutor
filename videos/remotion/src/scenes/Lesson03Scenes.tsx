import {Reveal} from "../components/Shared";
import {Arrow, ChapterTraceLayout, ConceptNote, InfoCard, RealShot, SmallLabel, palette} from "../components/TraceShell";
import {chapterCode} from "./chapterCode";
import {COLORS, MONO} from "../theme";
import {useCurrentFrame} from "remotion";

const stages = ["PRODUCT", "ORDER", "READ", "NEGATIVE", "RESULT"] as const;
const files = chapterCode["03"];

export const L03Intro = () => (
  <ChapterTraceLayout lessonNumber="03" title="业务流程与参数关联" step={0} totalSteps={12} runLabel="RUN 1 · 2 VUs" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"]}} activeFile="data.json" activeLine={1} stages={stages} stageStates={["active", "idle", "idle", "idle", "idle"]}>
    <div style={{height: "100%", display: "flex", flexDirection: "column", justifyContent: "center"}}>
      <SmallLabel color={COLORS.blue}>DEBUG TRACE · 业务流程</SmallLabel>
      <div style={{marginTop: 9, fontSize: 42, fontWeight: 830, letterSpacing: -1.2, color: COLORS.ink}}>一个响应里的值，成为下一个请求的输入</div>
      <div style={{marginTop: 23, display: "flex", alignItems: "center", gap: 14}}>
        <InfoCard label="STEP 1" title="GET 商品" tone="blue">确认可购买</InfoCard><Arrow />
        <InfoCard label="STEP 2" title="POST 下单" tone="green">拿到订单 id</InfoCard><Arrow />
        <InfoCard label="STEP 3" title="GET 订单" tone="violet">用 id 查回同一单</InfoCard>
      </div>
      <div style={{marginTop: 19}}><ConceptNote term="本章新概念">group 分组、上下游参数关联、提前 return、tags.name 聚合，以及 http.expectedStatuses。</ConceptNote></div>
    </div>
  </ChapterTraceLayout>
);

export const L03DataOptions = () => (
  <ChapterTraceLayout lessonNumber="03" title="业务流程与参数关联" step={1} totalSteps={12} runLabel="RUN 1 · 2 VUs" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"]}} activeFile="main.js" activeLine={6} stages={stages} stageStates={["active", "idle", "idle", "idle", "idle"]}>
    <SmallLabel color={COLORS.blue}>READ · data.json + options</SmallLabel>
    <div style={{marginTop: 7, fontSize: 34, fontWeight: 820, color: COLORS.ink}}>商品、数量和整轮门槛</div>
    <div style={{marginTop: 15, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12}}>
      <InfoCard label="data.productId" title="book" tone="violet">商品编号</InfoCard>
      <InfoCard label="data.priceCents" title="2900" tone="blue">单价 · 分</InfoCard>
      <InfoCard label="data.quantity" title="2" tone="green">购买数量</InfoCard>
    </div>
    <div style={{marginTop: 15, padding: "17px 19px", borderRadius: 18, backgroundColor: "#f8fafc", border: `1.5px solid ${COLORS.line}`}}>
      <SmallLabel>options · 共享迭代</SmallLabel>
      <div style={{marginTop: 10, display: "flex", alignItems: "center", gap: 12}}>
        <span style={{padding: "10px 14px", borderRadius: 12, backgroundColor: COLORS.blueSoft, border: "1.5px solid #bfdbfe", fontFamily: MONO, fontSize: 20, fontWeight: 850, color: COLORS.blue}}>vus: 2</span>
        <Arrow />
        <span style={{padding: "10px 14px", borderRadius: 12, backgroundColor: COLORS.greenSoft, border: "1.5px solid #a7f3d0", fontFamily: MONO, fontSize: 20, fontWeight: 850, color: COLORS.green}}>iterations: 6 合计</span>
      </div>
    </div>
    <div style={{marginTop: 13}}><ConceptNote term="thresholds">checks 必须 100%，http_req_failed 必须 0%；任一项不满足就会触发阈值失败。</ConceptNote></div>
  </ChapterTraceLayout>
);

export const L03Group = () => (
  <ChapterTraceLayout lessonNumber="03" title="业务流程与参数关联" step={2} totalSteps={12} runLabel="RUN 1 · 2 VUs" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"]}} activeFile="main.js" activeLine={15} stages={stages} stageStates={["done", "idle", "idle", "idle", "idle"]}>
    <SmallLabel color={COLORS.blue}>EXECUTE · group(name, fn)</SmallLabel>
    <div style={{marginTop: 7, fontSize: 34, fontWeight: 820, color: COLORS.ink}}>给一条业务链路命名</div>
    <div style={{marginTop: 18, display: "grid", gridTemplateColumns: "1fr 54px 1fr", gap: 12, alignItems: "center"}}>
      <InfoCard label="GROUP 1" title="购买两本书" tone="green">查询 → 下单 → 查单</InfoCard>
      <div style={{textAlign: "center", fontFamily: MONO, fontSize: 22, fontWeight: 850, color: COLORS.muted}}>AND</div>
      <InfoCard label="GROUP 2" title="数量为零" tone="amber">无效订单 → 预期 400</InfoCard>
    </div>
    <div style={{marginTop: 18}}><ConceptNote term="group()">k6 的分组函数；把一段业务步骤包进具名 group，汇总时按业务名称展示结果。</ConceptNote></div>
  </ChapterTraceLayout>
);

const EndpointRow = ({method,path,status,tone}: {readonly method: string; readonly path: string; readonly status: string; readonly tone: "blue"|"green"|"amber"|"red"}) => (
  <div style={{display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", borderRadius: 15, backgroundColor: palette[tone].bg, border: `1.5px solid ${palette[tone].border}`}}>
    <span style={{padding: "6px 9px", borderRadius: 8, backgroundColor: "#fff", fontFamily: MONO, fontSize: 16, fontWeight: 900, color: palette[tone].fg}}>{method}</span>
    <span style={{flex: 1, fontFamily: MONO, fontSize: 20, fontWeight: 800, color: COLORS.ink}}>{path}</span>
    <span style={{fontFamily: MONO, fontSize: 22, fontWeight: 900, color: palette[tone].fg}}>{status}</span>
  </div>
);

export const L03Product = () => (
  <ChapterTraceLayout lessonNumber="03" title="业务流程与参数关联" step={3} totalSteps={12} runLabel="RUN 1 · 2 VUs" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"]}} activeFile="main.js" activeLine={17} stages={stages} stageStates={["active", "idle", "idle", "idle", "idle"]}>
    <SmallLabel color={COLORS.blue}>GROUP 1 · STEP 1</SmallLabel>
    <div style={{marginTop: 7, fontSize: 34, fontWeight: 820, color: COLORS.ink}}>先确认商品可购买</div>
    <div style={{marginTop: 16}}><EndpointRow method="GET" path="/products/book" status="200 OK" tone="blue" /></div>
    <div style={{marginTop: 14}}>
      <div style={{padding: "16px 18px", borderRadius: 17, backgroundColor: "#f8fafc", border: `1.5px solid ${COLORS.line}`}}>
        <SmallLabel>check(product, ...)</SmallLabel>
        <div style={{marginTop: 8, fontFamily: MONO, fontSize: 20, lineHeight: 1.5, fontWeight: 760, color: COLORS.inkSoft}}>r.status === 200 && r.json('id') === data.productId</div>
        <div style={{marginTop: 7, fontFamily: MONO, fontSize: 20, fontWeight: 850, color: COLORS.green}}>200 === 200 && "book" === "book" → true</div>
      </div>
    </div>
    <div style={{marginTop: 13}}><ConceptNote term="上游校验">只有商品查询成功，后续才会创建订单；check 的返回值直接参与流程判断。</ConceptNote></div>
  </ChapterTraceLayout>
);

export const L03Guard = () => (
  <ChapterTraceLayout lessonNumber="03" title="业务流程与参数关联" step={4} totalSteps={12} runLabel="RUN 1 · 2 VUs" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"]}} activeFile="main.js" activeLine={19} activeTone="amber" stages={stages} stageStates={["active", "idle", "idle", "idle", "idle"]}>
    <SmallLabel color={COLORS.amber}>FLOW CONTROL · if (!check(...)) return</SmallLabel>
    <div style={{marginTop: 7, fontSize: 34, fontWeight: 820, color: COLORS.ink}}>上游失败，及时退出当前 group</div>
    <div style={{marginTop: 18, display: "grid", gridTemplateColumns: "1fr 54px 1fr", gap: 12, alignItems: "center"}}>
      <InfoCard label="check = true" title="继续下一步" tone="green">POST 创建订单</InfoCard>
      <div style={{textAlign: "center", fontFamily: MONO, fontSize: 22, fontWeight: 850, color: COLORS.muted}}>ELSE</div>
      <InfoCard label="check = false" title="return 当前 group" tone="amber">不会拿空 id 查询订单</InfoCard>
    </div>
    <div style={{marginTop: 17}}><ConceptNote term="早退保护">`check` 返回布尔结果；`if (!check(...)) return` 让依赖链在被依赖步骤失败时立即停止。</ConceptNote></div>
  </ChapterTraceLayout>
);

export const L03Order = () => (
  <ChapterTraceLayout lessonNumber="03" title="业务流程与参数关联" step={5} totalSteps={12} runLabel="RUN 1 · 2 VUs" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"]}} activeFile="main.js" activeLine={22} stages={stages} stageStates={["done", "active", "idle", "idle", "idle"]}>
    <SmallLabel color={COLORS.blue}>GROUP 1 · STEP 2</SmallLabel>
    <div style={{marginTop: 7, fontSize: 34, fontWeight: 820, color: COLORS.ink}}>http.post 创建订单并取出 id</div>
    <div style={{marginTop: 14}}><EndpointRow method="POST" path="/orders · {productId:'book', quantity:2}" status="201 Created" tone="green" /></div>
    <div style={{marginTop: 14, padding: "17px 19px", borderRadius: 18, backgroundColor: "#0f172a", fontFamily: MONO, fontSize: 21, lineHeight: 1.62, color: "#e2e8f0"}}>
      <div><span style={{color: "#93c5fd"}}>const</span> body = JSON.<span style={{color: "#c4b5fd"}}>stringify</span>({"{ productId, quantity }"});</div>
      <div><span style={{color: "#93c5fd"}}>const</span> created = http.<span style={{color: "#fde68a"}}>post</span>(..., body, {"{ headers }"});</div>
      <div><span style={{color: "#93c5fd"}}>const</span> id = created.<span style={{color: "#c4b5fd"}}>json</span>(<span style={{color: "#86efac"}}>'id'</span>);</div>
    </div>
    <div style={{marginTop: 12}}><ConceptNote term="JSON.stringify">把 JavaScript 对象序列化成请求体文本，并由 Content-Type 声明为 JSON。</ConceptNote></div>
  </ChapterTraceLayout>
);

export const L03Correlation = () => (
  <ChapterTraceLayout lessonNumber="03" title="业务流程与参数关联" step={6} totalSteps={12} runLabel="RUN 1 · 2 VUs" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"]}} activeFile="main.js" activeLine={28} stages={stages} stageStates={["done", "done", "active", "idle", "idle"]}>
    <SmallLabel color={COLORS.green}>GROUP 1 · STEP 3 · REAL API FLOW</SmallLabel>
    <div style={{marginTop: 6, fontSize: 34, fontWeight: 820, color: COLORS.ink}}>POST 返回 id → GET 复用同一个 id</div>
    <div style={{marginTop: 11}}><RealShot src="03/screenshots/api-flow.png" height={420} /></div>
    <div style={{marginTop: 10}}><ConceptNote term="参数关联">上游响应 `id = "1"` 变成下游路径 `/orders/1`；三次调用核对出同一订单和 5800 分。</ConceptNote></div>
  </ChapterTraceLayout>
);

export const L03Tags = () => (
  <ChapterTraceLayout lessonNumber="03" title="业务流程与参数关联" step={7} totalSteps={12} runLabel="RUN 1 · 2 VUs" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"]}} activeFile="main.js" activeLine={29} stages={stages} stageStates={["done", "done", "active", "idle", "idle"]}>
    <SmallLabel color={COLORS.blue}>METRICS · tags.name</SmallLabel>
    <div style={{marginTop: 7, fontSize: 34, fontWeight: 820, color: COLORS.ink}}>固定指标名称，聚合同一类请求</div>
    <div style={{marginTop: 18, display: "grid", gridTemplateColumns: "1fr 50px 1.1fr", gap: 12, alignItems: "center"}}>
      <div style={{padding: "19px 20px", borderRadius: 18, backgroundColor: COLORS.redSoft, border: "1.5px solid #fecaca"}}><SmallLabel color={COLORS.red}>WITHOUT TAG</SmallLabel><div style={{marginTop: 8, fontFamily: MONO, fontSize: 21, lineHeight: 1.65, fontWeight: 760, color: COLORS.ink}}>/orders/1<br />/orders/2<br />/orders/3 …</div><div style={{marginTop: 8, fontSize: 18, color: COLORS.red}}>动态 id 不断产生新标签</div></div>
      <Arrow />
      <div style={{padding: "19px 20px", borderRadius: 18, backgroundColor: COLORS.greenSoft, border: "1.5px solid #a7f3d0"}}><SmallLabel color={COLORS.green}>tags.name</SmallLabel><div style={{marginTop: 8, fontFamily: MONO, fontSize: 24, fontWeight: 850, color: COLORS.green}}>GET /orders/:id</div><div style={{marginTop: 8, fontSize: 18, lineHeight: 1.45, color: COLORS.inkSoft}}>不同订单 id 聚合成一个指标名称</div></div>
    </div>
    <div style={{marginTop: 17}}><ConceptNote term="指标基数">tags.name 把高基数 URL 归并为稳定名称，避免每个 id 都形成一条独立指标。</ConceptNote></div>
  </ChapterTraceLayout>
);

export const L03Negative = () => (
  <ChapterTraceLayout lessonNumber="03" title="业务流程与参数关联" step={8} totalSteps={12} runLabel="RUN 1 · 2 VUs" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"]}} activeFile="main.js" activeLine={41} stages={stages} stageStates={["done", "done", "done", "active", "idle"]}>
    <SmallLabel color={COLORS.amber}>GROUP 2 · 数量为零</SmallLabel>
    <div style={{marginTop: 7, fontSize: 34, fontWeight: 820, color: COLORS.ink}}>400 是预期拒绝，不是意外失败</div>
    <div style={{marginTop: 15}}><EndpointRow method="POST" path="/orders · quantity:0" status="400 Bad Request" tone="amber" /></div>
    <div style={{marginTop: 15, padding: "17px 19px", borderRadius: 18, backgroundColor: "#0f172a", fontFamily: MONO, fontSize: 21, lineHeight: 1.55, color: "#e2e8f0"}}>
      <div><span style={{color: "#93c5fd"}}>responseCallback</span>: http.<span style={{color: "#fde68a"}}>expectedStatuses</span>(400),</div>
      <div><span style={{color: "#93c5fd"}}>check</span>(res, {"{ '拒绝无效订单': r => r.status === 400 }"})</div>
    </div>
    <div style={{marginTop: 13}}><ConceptNote term="expectedStatuses(400)" tone="amber">业务 check 仍然验证拒绝逻辑，但 k6 不会把这个预期 400 计入 http_req_failed。</ConceptNote></div>
  </ChapterTraceLayout>
);

export const L03Pass = () => (
  <ChapterTraceLayout lessonNumber="03" title="业务流程与参数关联" step={9} totalSteps={12} runLabel="RUN 1 · 2 VUs" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"]}} activeFile="main.js" activeLine={8} activeTone="green" stages={stages} stageStates={["done", "done", "done", "done", "active"]}>
    <SmallLabel color={COLORS.green}>RUN 1 · REAL TERMINAL SCREENSHOT</SmallLabel>
    <div style={{marginTop: 6, fontSize: 33, fontWeight: 820, color: COLORS.ink}}>6 次迭代 = 24 请求 · 30 检查</div>
    <div style={{marginTop: 12}}><RealShot src="03/screenshots/pass-k6-output.png" height={390} /></div>
    <div style={{marginTop: 11, padding: "11px 15px", borderRadius: 15, backgroundColor: COLORS.greenSoft, border: "1.5px solid #a7f3d0", fontSize: 19, fontWeight: 720, color: COLORS.green}}>2 个 VU 共享 6 次迭代；每轮 4 请求、5 检查；checks 100% · http_req_failed 0% · exit 0</div>
  </ChapterTraceLayout>
);

export const L03Exercise = () => {
  const frame = useCurrentFrame();
  const showResult = frame >= 303;
  return (
    <ChapterTraceLayout lessonNumber="03" title="业务流程与参数关联" step={10} totalSteps={12} runLabel="RUN 2 · NO EXPECTED 400" runTone="red" codeFiles={{["main.js · 去掉 expected 400"]: files["main.js · 去掉 expected 400"]}} activeFile="main.js · 去掉 expected 400" activeLine={39} activeTone="red" stages={stages} stageStates={["done", "done", "done", "error", showResult ? "error" : "idle"]}>
      {showResult ? (
        <Reveal delay={303} distance={16}>
          <SmallLabel color={COLORS.red}>RUN 2 · REAL TERMINAL SCREENSHOT</SmallLabel>
          <div style={{marginTop: 6, fontSize: 33, fontWeight: 820, color: COLORS.ink}}>业务检查仍全绿，HTTP 阈值却失败</div>
          <div style={{marginTop: 11}}><RealShot src="03/screenshots/exercise-k6-output.png" height={390} /></div>
          <div style={{marginTop: 10, padding: "11px 15px", borderRadius: 15, backgroundColor: COLORS.redSoft, border: "1.5px solid #fecaca", fontSize: 19, fontWeight: 760, color: COLORS.red}}>6 个 400 ÷ 24 个请求 = 25% HTTP 失败 · checks 仍为 100% · exit 99</div>
        </Reveal>
      ) : (
        <>
          <SmallLabel color={COLORS.red}>EXERCISE · 删除 responseCallback 行</SmallLabel>
          <div style={{marginTop: 7, fontSize: 34, fontWeight: 820, color: COLORS.ink}}>只改变 k6 对 400 的预期</div>
          <div style={{marginTop: 17, padding: "18px 21px", borderRadius: 19, backgroundColor: "#0f172a", fontFamily: MONO, fontSize: 23, lineHeight: 1.65, color: "#e2e8f0"}}>
            <div style={{color: COLORS.muted}}>group('数量为零', () =&gt; {"{"}</div>
            <div style={{color: "#fca5a5"}}>- responseCallback: http.expectedStatuses(400),</div>
            <div style={{color: "#94a3b8"}}>  headers,</div>
            <div style={{color: COLORS.muted}}>{"});"}</div>
          </div>
          <div style={{marginTop: 15}}><ConceptNote term="控制变量" tone="amber">服务端仍返回 400，业务 check 仍期望 400；唯一变化是 k6 是否把这个 400 当成预期响应。</ConceptNote></div>
        </>
      )}
    </ChapterTraceLayout>
  );
};

export const L03Recap = () => (
  <ChapterTraceLayout lessonNumber="03" title="业务流程与参数关联" step={11} totalSteps={12} runLabel="RUN 1 vs RUN 2" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"]}} activeFile="main.js" activeLine={28} activeTone="green" stages={stages} stageStates={["done", "done", "done", "error", "error"]}>
    <SmallLabel color={COLORS.blue}>TRACE SUMMARY</SmallLabel>
    <div style={{marginTop: 7, fontSize: 34, fontWeight: 820, color: COLORS.ink}}>从“能调用”走向“业务结果对”</div>
    <div style={{marginTop: 17, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12}}>
      <InfoCard label="group" title="组织业务步骤" tone="blue">按业务链路汇总结果</InfoCard>
      <InfoCard label="参数关联" title="id 贯穿上下游" tone="green">上游响应驱动下游请求</InfoCard>
      <InfoCard label="expectedStatuses" title="区分预期与意外" tone="violet">400 可预期，25% 失败可解释</InfoCard>
    </div>
    <div style={{marginTop: 17, padding: "16px 19px", borderRadius: 17, backgroundColor: COLORS.blueSoft, border: "1.5px solid #bfdbfe", fontSize: 23, lineHeight: 1.48, fontWeight: 770, color: COLORS.blueDark}}>基线：24 请求 / 30 检查 / 100% / 0% / exit 0<br />练习：24 请求 / 30 检查 / 100% / 25% / exit 99</div>
    <div style={{marginTop: 12}}><ConceptNote term="早退保护" tone="green">`if (!check(...)) return` 防止上游失败后继续拿空参数调用下游。</ConceptNote></div>
  </ChapterTraceLayout>
);
