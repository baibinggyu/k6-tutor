import {Reveal} from "../components/Shared";
import {Arrow, ChapterTraceLayout, CompareCard, ConceptNote, InfoCard, RealShot, SmallLabel} from "../components/TraceShell";
import {chapterCode} from "./chapterCode";
import {COLORS, MONO} from "../theme";
import {useCurrentFrame} from "remotion";

const stages = ["SETUP", "CREATE", "OWNER", "ISOLATION", "RESULT"] as const;
const files = chapterCode["04"];

export const L04Intro = () => (
  <ChapterTraceLayout lessonNumber="04" title="身份认证与数据隔离" step={0} totalSteps={13} runLabel="RUN 1 · ALICE" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"], ["api.js"]: files["api.js"]}} activeFile="data.json" activeLine={1} stages={stages} stageStates={["active", "idle", "idle", "idle", "idle"]}>
    <div style={{height: "100%", display: "flex", flexDirection: "column", justifyContent: "center"}}>
      <SmallLabel color={COLORS.blue}>DEBUG TRACE · 身份认证与隔离</SmallLabel>
      <div style={{marginTop: 9, fontSize: 42, fontWeight: 830, letterSpacing: -1.2, color: COLORS.ink}}>只测“本人成功”，为什么远远不够？</div>
      <div style={{marginTop: 23, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 13}}>
        <InfoCard label="ALICE · OWNER" title="读自己的订单" tone="green">合同：200</InfoCard>
        <InfoCard label="BOB · OTHER USER" title="跨账户读取" tone="red">合同：404 · 不泄露</InfoCard>
        <InfoCard label="ANONYMOUS" title="没有令牌" tone="amber">401 · 未认证</InfoCard>
      </div>
      <div style={{marginTop: 19}}><ConceptNote term="本章新概念">setup 生命周期、X-Demo-User 本地登录、Bearer 令牌、401 与 404 的区别、拒绝响应泄露检查。</ConceptNote></div>
    </div>
  </ChapterTraceLayout>
);

export const L04Data = () => (
  <ChapterTraceLayout lessonNumber="04" title="身份认证与数据隔离" step={1} totalSteps={13} runLabel="RUN 1 · ALICE" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"], ["api.js"]: files["api.js"]}} activeFile="data.json" activeLine={2} stages={stages} stageStates={["active", "idle", "idle", "idle", "idle"]}>
    <SmallLabel color={COLORS.blue}>OPEN · data.json</SmallLabel>
    <div style={{marginTop: 7, fontSize: 34, fontWeight: 820, color: COLORS.ink}}>两个身份，一次私有下单</div>
    <div style={{marginTop: 17, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 13}}>
      <InfoCard label="user" title="alice" tone="green">订单所有者</InfoCard>
      <InfoCard label="otherUser" title="bob" tone="red">跨账户访问者</InfoCard>
      <InfoCard label="quantity" title="1" tone="blue">购买数量</InfoCard>
    </div>
    <div style={{marginTop: 17}}><ConceptNote term="身份矩阵">同一个私有订单 id，由 alice、bob、anonymous 三种主体读取，逐个核对状态码与字段泄露。</ConceptNote></div>
  </ChapterTraceLayout>
);

export const L04Setup = () => (
  <ChapterTraceLayout lessonNumber="04" title="身份认证与数据隔离" step={2} totalSteps={13} runLabel="RUN 1 · ALICE" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"], ["api.js"]: files["api.js"]}} activeFile="main.js" activeLine={7} stages={stages} stageStates={["active", "idle", "idle", "idle", "idle"]}>
    <SmallLabel color={COLORS.blue}>LIFECYCLE · setup()</SmallLabel>
    <div style={{marginTop: 7, fontSize: 34, fontWeight: 820, color: COLORS.ink}}>默认函数之前，只执行一次</div>
    <div style={{marginTop: 17, display: "grid", gridTemplateColumns: "1fr 54px 1fr", gap: 12, alignItems: "center"}}>
      <InfoCard label="ONCE" title="setup()" tone="blue">准备共享测试数据与身份</InfoCard>
      <Arrow />
      <InfoCard label="PER VU" title="default(data)" tone="green">接收 setup 返回值并执行迭代</InfoCard>
    </div>
    <div style={{marginTop: 17}}><ConceptNote term="setup 生命周期">k6 在虚拟用户开始前运行一次 `setup`；返回对象会作为参数传给默认函数。</ConceptNote></div>
  </ChapterTraceLayout>
);

export const L04Login = () => (
  <ChapterTraceLayout lessonNumber="04" title="身份认证与数据隔离" step={3} totalSteps={13} runLabel="RUN 1 · ALICE" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"], ["api.js"]: files["api.js"]}} activeFile="api.js" activeLine={8} stages={stages} stageStates={["active", "idle", "idle", "idle", "idle"]}>
    <SmallLabel color={COLORS.blue}>EXECUTE · login(user)</SmallLabel>
    <div style={{marginTop: 7, fontSize: 34, fontWeight: 820, color: COLORS.ink}}>本地模拟登录，返回两个 token</div>
    <div style={{marginTop: 16, display: "flex", alignItems: "center", gap: 12}}>
      <InfoCard label="POST /session" title="X-Demo-User: alice" tone="green">返回 token</InfoCard>
      <Arrow /><InfoCard label="POST /session" title="X-Demo-User: bob" tone="red">返回 token</InfoCard>
    </div>
    <div style={{marginTop: 15, padding: "16px 19px", borderRadius: 17, backgroundColor: COLORS.blueSoft, border: "1.5px solid #bfdbfe", fontFamily: MONO, fontSize: 20, lineHeight: 1.55, fontWeight: 760, color: COLORS.blueDark}}>setup() → {"{ alice: tokenA, bob: tokenB }"}</div>
    <div style={{marginTop: 13}}><ConceptNote term="令牌安全" tone="amber">token 只保存在内存并放进请求头；不要把令牌写进日志、截图或断言失败信息。</ConceptNote></div>
  </ChapterTraceLayout>
);

export const L04Create = () => (
  <ChapterTraceLayout lessonNumber="04" title="身份认证与数据隔离" step={4} totalSteps={13} runLabel="RUN 1 · ALICE" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"], ["api.js"]: files["api.js"]}} activeFile="main.js" activeLine={13} stages={stages} stageStates={["done", "active", "idle", "idle", "idle"]}>
    <SmallLabel color={COLORS.blue}>EXECUTE · Alice 创建私有订单</SmallLabel>
    <div style={{marginTop: 7, fontSize: 34, fontWeight: 820, color: COLORS.ink}}>Bearer 令牌证明“我是谁”</div>
    <div style={{marginTop: 15, padding: "16px 18px", borderRadius: 17, backgroundColor: "#f8fafc", border: `1.5px solid ${COLORS.line}`}}>
      <div style={{fontFamily: MONO, fontSize: 20, fontWeight: 800, color: COLORS.ink}}>POST /private/orders</div>
      <div style={{marginTop: 8, fontFamily: MONO, fontSize: 19, color: COLORS.blueDark}}>Authorization: Bearer &lt;alice-token&gt;</div>
    </div>
    <div style={{marginTop: 13}}>
      <CompareCard leftLabel="status" leftValue="201" rightLabel="id present" rightValue="true" result="true" pass title="本人下单：201 且返回 id" detail="只有创建成功，才读取 id 继续执行" />
    </div>
    <div style={{marginTop: 11}}><ConceptNote term="Authorization">Bearer 方案用令牌携带登录身份；服务端据此确定订单 owner 是 alice。</ConceptNote></div>
  </ChapterTraceLayout>
);

export const L04ReadIntro = () => (
  <ChapterTraceLayout lessonNumber="04" title="身份认证与数据隔离" step={5} totalSteps={13} runLabel="RUN 1 · ALICE" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"], ["api.js"]: files["api.js"]}} activeFile="main.js" activeLine={15} stages={stages} stageStates={["done", "done", "active", "idle", "idle"]}>
    <SmallLabel color={COLORS.blue}>TRANSITION · 同一订单 id</SmallLabel>
    <div style={{marginTop: 7, fontSize: 34, fontWeight: 820, color: COLORS.ink}}>用同一个 id 跑三条读取检查</div>
    <div style={{marginTop: 23, display: "flex", alignItems: "center", gap: 12}}>
      <InfoCard label="CREATE" title="id = 1" tone="green">alice 私有订单</InfoCard><Arrow />
      <InfoCard label="READ AS ALICE" title="200" tone="green">本人可见</InfoCard><Arrow />
      <InfoCard label="READ AS BOB" title="404" tone="red">不泄露存在性</InfoCard><Arrow />
      <InfoCard label="ANONYMOUS" title="401" tone="amber">未认证</InfoCard>
    </div>
  </ChapterTraceLayout>
);

export const L04Owner = () => (
  <ChapterTraceLayout lessonNumber="04" title="身份认证与数据隔离" step={6} totalSteps={13} runLabel="RUN 1 · ALICE" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"], ["api.js"]: files["api.js"]}} activeFile="main.js" activeLine={15} stages={stages} stageStates={["done", "done", "active", "idle", "idle"]}>
    <SmallLabel color={COLORS.blue}>READ 1 · Alice 读自己的订单</SmallLabel>
    <div style={{marginTop: 7, fontSize: 34, fontWeight: 820, color: COLORS.ink}}>所有者成功路径：200</div>
    <div style={{marginTop: 18}}><CompareCard leftLabel="r.status" leftValue="200" rightLabel="r.json('id')" rightValue="id" result="true" pass title="本人读到订单" detail="状态码 200，返回 id 与订单号一致" /></div>
    <div style={{marginTop: 14}}><ConceptNote term="成功路径" tone="green">这只证明 alice 能读 alice 的订单，还不能证明 bob 和匿名用户被正确拒绝。</ConceptNote></div>
  </ChapterTraceLayout>
);

export const L04Isolation = () => (
  <ChapterTraceLayout lessonNumber="04" title="身份认证与数据隔离" step={7} totalSteps={13} runLabel="RUN 1 · ALICE" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"], ["api.js"]: files["api.js"]}} activeFile="main.js" activeLine={16} stages={stages} stageStates={["done", "done", "done", "active", "idle"]}>
    <SmallLabel color={COLORS.red}>READ 2 · Bob 读 Alice 的订单</SmallLabel>
    <div style={{marginTop: 6, fontSize: 33, fontWeight: 820, color: COLORS.ink}}>拒绝访问，同时不泄露订单存在与金额</div>
    <div style={{marginTop: 11}}><RealShot src="04/screenshots/auth-matrix.png" height={245} /></div>
    <div style={{marginTop: 11}}><ConceptNote term="401 与 404" tone="violet">401 表示未认证；404 是本章教学合同对跨账户读取的拒绝方式，避免泄露“这条订单存在”。真实项目可按合同使用 403 等状态。</ConceptNote></div>
  </ChapterTraceLayout>
);

export const L04Anon = () => (
  <ChapterTraceLayout lessonNumber="04" title="身份认证与数据隔离" step={8} totalSteps={13} runLabel="RUN 1 · ALICE" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"], ["api.js"]: files["api.js"]}} activeFile="main.js" activeLine={17} stages={stages} stageStates={["done", "done", "done", "active", "idle"]}>
    <SmallLabel color={COLORS.amber}>READ 3 · 不携带令牌</SmallLabel>
    <div style={{marginTop: 7, fontSize: 34, fontWeight: 820, color: COLORS.ink}}>匿名访问：认证层直接返回 401</div>
    <div style={{marginTop: 18}}><CompareCard leftLabel="r.status" leftValue="401" rightLabel="EXPECTED" rightValue="401" result="true" pass title="匿名访问被拒绝" detail="没有有效令牌，无法进入私有资源" /></div>
    <div style={{marginTop: 14}}><ConceptNote term="身份认证" tone="amber">认证回答“你是谁”；数据隔离回答“你能不能访问这条资源”，两者要分别测试。</ConceptNote></div>
  </ChapterTraceLayout>
);

export const L04Expected = () => (
  <ChapterTraceLayout lessonNumber="04" title="身份认证与数据隔离" step={9} totalSteps={13} runLabel="RUN 1 · ALICE" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"], ["api.js"]: files["api.js"]}} activeFile="api.js" activeLine={25} stages={stages} stageStates={["done", "done", "done", "active", "idle"]}>
    <SmallLabel color={COLORS.blue}>api.js · expectedStatuses(expected)</SmallLabel>
    <div style={{marginTop: 7, fontSize: 34, fontWeight: 820, color: COLORS.ink}}>预期拒绝 ≠ HTTP 意外失败</div>
    <div style={{marginTop: 16, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 13}}>
      <InfoCard label="read(id, bob, 404)" title="404 按合同拒绝" tone="red">不泄露 id</InfoCard>
      <InfoCard label="read(id, null, 401)" title="401 未认证" tone="amber">无令牌访问</InfoCard>
    </div>
    <div style={{marginTop: 15, padding: "17px 19px", borderRadius: 18, backgroundColor: "#0f172a", fontFamily: MONO, fontSize: 21, lineHeight: 1.55, color: "#e2e8f0"}}>responseCallback: http.<span style={{color: "#fde68a"}}>expectedStatuses</span>(expected),</div>
    <div style={{marginTop: 13}}><ConceptNote term="为什么不计失败">`expectedStatuses` 告诉 k6 哪些拒绝是测试预期；若真实返回 200，反而会因为不符合预期而被识别出来。</ConceptNote></div>
  </ChapterTraceLayout>
);

export const L04Pass = () => (
  <ChapterTraceLayout lessonNumber="04" title="身份认证与数据隔离" step={10} totalSteps={13} runLabel="RUN 1 · ALICE" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"], ["api.js"]: files["api.js"]}} activeFile="main.js" activeLine={5} activeTone="green" stages={stages} stageStates={["done", "done", "done", "done", "active"]}>
    <SmallLabel color={COLORS.green}>RUN 1 · REAL TERMINAL SCREENSHOT</SmallLabel>
    <div style={{marginTop: 6, fontSize: 33, fontWeight: 820, color: COLORS.ink}}>2 次登录 + 4 次业务请求 = 6 个请求</div>
    <div style={{marginTop: 12}}><RealShot src="04/screenshots/pass-k6-output.png" height={390} /></div>
    <div style={{marginTop: 11, padding: "11px 15px", borderRadius: 15, backgroundColor: COLORS.greenSoft, border: "1.5px solid #a7f3d0", fontSize: 19, fontWeight: 720, color: COLORS.green}}>4 项隔离检查全部通过 · http_req_failed 0% · 退出码 0</div>
  </ChapterTraceLayout>
);

export const L04Exercise = () => {
  const frame = useCurrentFrame();
  const showResult = frame >= 225;
  return (
    <ChapterTraceLayout lessonNumber="04" title="身份认证与数据隔离" step={11} totalSteps={13} runLabel="RUN 2 · ROLES SWAPPED" runTone="amber" codeFiles={{["data.json · 角色互换"]: files["data.json · 角色互换"], ["main.js · 练习版"]: files["main.js · 练习版"], ["api.js"]: files["api.js"]}} activeFile="main.js · 练习版" activeLine={16} activeTone="amber" stages={stages} stageStates={["done", "done", "done", "active", showResult ? "active" : "idle"]}>
      {showResult ? (
        <Reveal delay={225} distance={16}>
          <SmallLabel color={COLORS.green}>RUN 2 · REAL TERMINAL + API EVIDENCE</SmallLabel>
          <div style={{marginTop: 6, fontSize: 32, fontWeight: 820, color: COLORS.ink}}>角色互换 + 不泄露 totalCents 仍全绿</div>
          <div style={{marginTop: 11}}><RealShot src="04/screenshots/exercise-evidence.png" height={430} /></div>
        </Reveal>
      ) : (
        <>
          <SmallLabel color={COLORS.amber}>EXERCISE · 对照与加强断言</SmallLabel>
          <div style={{marginTop: 7, fontSize: 34, fontWeight: 820, color: COLORS.ink}}>交换角色，再检查拒绝响应字段</div>
          <div style={{marginTop: 15, padding: "17px 19px", borderRadius: 18, backgroundColor: "#0f172a", fontFamily: MONO, fontSize: 20, lineHeight: 1.55, color: "#e2e8f0"}}>
            <div style={{color: "#fca5a5"}}>- "user": "alice", "otherUser": "bob"</div>
            <div style={{color: "#86efac"}}>+ "user": "bob", "otherUser": "alice"</div>
            <div style={{marginTop: 9, color: COLORS.muted}}>404 → !id && totalCents === undefined</div>
            <div style={{color: COLORS.muted}}>401 → totalCents === undefined</div>
          </div>
          <div style={{marginTop: 14}}><ConceptNote term="泄露检查" tone="amber">不仅状态码要对，拒绝响应也不能暴露订单 id、金额或其他敏感字段。</ConceptNote></div>
        </>
      )}
    </ChapterTraceLayout>
  );
};

export const L04Recap = () => (
  <ChapterTraceLayout lessonNumber="04" title="身份认证与数据隔离" step={12} totalSteps={13} runLabel="RUN 1 + RUN 2" codeFiles={{["data.json"]: files["data.json"], ["main.js"]: files["main.js"], ["api.js"]: files["api.js"]}} activeFile="main.js" activeLine={16} activeTone="green" stages={stages} stageStates={["done", "done", "done", "done", "done"]}>
    <SmallLabel color={COLORS.blue}>TRACE SUMMARY</SmallLabel>
    <div style={{marginTop: 7, fontSize: 34, fontWeight: 820, color: COLORS.ink}}>权限矩阵必须覆盖三类主体</div>
    <div style={{marginTop: 17, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12}}>
      <InfoCard label="OWNER · 200" title="本人可读" tone="green">成功路径</InfoCard>
      <InfoCard label="OTHER · 404" title="跨账户拒绝" tone="red">不泄露存在性</InfoCard>
      <InfoCard label="ANON · 401" title="未认证拒绝" tone="amber">认证层先拦住</InfoCard>
    </div>
    <div style={{marginTop: 16, padding: "16px 19px", borderRadius: 17, backgroundColor: COLORS.blueSoft, border: "1.5px solid #bfdbfe", fontSize: 22, lineHeight: 1.48, fontWeight: 770, color: COLORS.blueDark}}>认证：你是谁 · 授权/隔离：你能不能访问 · 拒绝响应：不能泄露字段</div>
    <div style={{marginTop: 12}}><ConceptNote term="测试遗漏" tone="violet">只测本人成功路径，会漏掉跨账户读取、匿名访问和错误响应泄露金额的风险。</ConceptNote></div>
  </ChapterTraceLayout>
);
