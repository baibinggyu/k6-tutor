import type {DeckBlock, DeckScene} from "../components/LessonDeck";
import {chapterCode0614} from "./chapterCode0614";

type Files = Record<string, string>;
type SceneDef = Omit<DeckScene, "step" | "totalSteps" | "stages" | "codeFiles"> & {
  readonly codeFiles?: Files;
};

const F = (seconds: number) => Math.round(seconds * 30);
const durations = (bounds: readonly number[], audioDuration: number): number[] =>
  bounds.slice(1).map((t, i) => F(t) - F(bounds[i])).concat(F(audioDuration + 0.4) - F(bounds[bounds.length - 1]));

const pick = (source: Record<string, string>, ...keys: string[]): Files =>
  Object.fromEntries(keys.map((key) => [key, source[key]]));

const raw = chapterCode0614 as unknown as Record<string, Record<string, string>>;
const files = Object.fromEntries(Object.entries(raw).map(([num, value]) => [num, value])) as Record<string, Record<string, string>>;

const build = (stages: readonly string[], baseFiles: Files, defs: readonly SceneDef[]): DeckScene[] =>
  defs.map((def, index) => ({
    ...def,
    step: index,
    totalSteps: defs.length,
    stages,
    codeFiles: def.codeFiles ?? baseFiles,
  }));

// 06
const C06 = files["06"];
const f06 = pick(C06, "data.json", "main.js");
const d06 = durations([0, 11.52, 33.50, 60.74, 78.08, 96.19, 118.10], 131.94);
const st06 = ["BASELINE", "EXECUTE", "METRICS", "REPORT", "COMPARE", "RECAP"];
export const lesson06Scenes = build(st06, f06, [
  {
    name: "00 · 可重复的正常负载基线", durationInFrames: d06[0], runLabel: "RUN 1 · 3 VUs",
    activeFile: "data.json", activePattern: "priceCents", stageStates: ["active", "idle", "idle", "idle", "idle"],
    blocks: [
      {type: "heading", kicker: "DEBUG TRACE · 基线思维", title: "先建立可重复的正常负载基线"},
      {type: "flow", items: [
        {label: "LEFT · CODE", title: "真实脚本与阈值", body: "vus · sleep · Counter · p95", tone: "blue"},
        {label: "RIGHT · REPORT", title: "真实指标与对照", body: "吞吐 / p95 / 拒绝 / 退出码", tone: "green"},
      ]},
      {type: "note", term: "本章新概念", text: "constant-vus、sleep、Counter 自定义指标、p95 与基线对照。"},
    ],
  },
  {
    name: "01 · 3 VU 与思考时间", durationInFrames: d06[1], runLabel: "RUN 1 · 3 VUs",
    activeFile: "main.js", activePattern: "duration: '10s'", stageStates: ["active", "active", "idle", "idle", "idle"],
    blocks: [
      {type: "heading", kicker: "EXECUTE · options + browse()", title: "3 个 VU 持续 10 秒"},
      {type: "cards", items: [
        {label: "vus: 3", title: "3 个虚拟用户", body: "并发执行，不是每秒 3 次", tone: "blue"},
        {label: "duration: 10s", title: "持续 10 秒", body: "constant-vus 执行器", tone: "green"},
        {label: "sleep(0.1)", title: "每次迭代休息 100ms", body: "模拟思考时间", tone: "amber"},
      ]},
      {type: "bar", text: "约 80ms 处理 + 100ms sleep = 约 180ms / 循环", tone: "blue"},
      {type: "note", term: "sleep()", text: "只暂停当前 VU 的本次迭代，不是暂停整个测试。"},
    ],
  },
  {
    name: "02 · 组合吞吐与 busy 计数器", durationInFrames: d06[2], runLabel: "RUN 1 · 3 VUs",
    activeFile: "main.js", activePattern: "new Counter", stageStates: ["done", "active", "active", "idle", "idle"],
    blocks: [
      {type: "heading", kicker: "CAPACITY MODEL · 80ms + 100ms", title: "为什么理论值约为 16.7 次/秒"},
      {type: "formula", leftLabel: "3 VUs", leftValue: "3", rightLabel: "循环耗时", rightValue: "0.18s", op: "÷", result: "16.7/s", pass: true, title: "吞吐量由并发与单次循环共同决定", detail: "3 ÷ (0.08s + 0.1s) ≈ 16.7 iterations/s"},
      {type: "cards", columns: 2, items: [
        {label: "busy_responses", title: "Counter 自定义指标", body: "记录 status === 503 的次数", tone: "violet"},
        {label: "VU 的含义", title: "并发用户数", body: "不是每秒到达次数", tone: "blue"},
      ]},
    ],
  },
  {
    name: "03 · thresholds 与 p95", durationInFrames: d06[3], runLabel: "RUN 1 · 3 VUs",
    activeFile: "main.js", activePattern: "p(95)<250", stageStates: ["done", "done", "active", "idle", "idle"],
    blocks: [
      {type: "heading", kicker: "QUALITY GATES · thresholds", title: "p95 关注尾部体验"},
      {type: "cards", items: [
        {label: "http_req_failed", title: "< 1%", body: "HTTP 失败率", tone: "green"},
        {label: "http_req_duration", title: "p95 < 250ms", body: "95% 样本的耗时上界", tone: "blue"},
        {label: "checks", title: "> 99%", body: "业务断言通过率", tone: "violet"},
      ]},
      {type: "note", term: "p95", text: "95% 的样本不超过该值；只看平均值可能掩盖尾延迟。"},
    ],
  },
  {
    name: "04 · Run 1 真实基线报告", durationInFrames: d06[4], runLabel: "RUN 1 · DELAY 80", runTone: "green",
    activeFile: "main.js", activePattern: "export default browse", activeTone: "green", stageStates: ["done", "done", "done", "active", "idle"],
    blocks: [
      {type: "heading", kicker: "RUN 1 · REAL REPORT", title: "165 次 · 16.41/s · p95 81.87ms"},
      {type: "screenshot", src: "06/screenshots/baseline-report.png", height: 320, footer: "http_req_failed 0% · checks 100% · rejected 0 · peak 3 · exit 0", footerTone: "green"},
    ],
  },
  {
    name: "05 · 把服务处理时间翻倍", durationInFrames: d06[5], runLabel: "RUN 2 · DELAY 160", runTone: "amber",
    activeFile: "main.js", activePattern: "sleep", activeTone: "amber", stageStates: ["done", "active", "idle", "idle", "active"],
    blocks: [
      {type: "heading", kicker: "CONTROL EXPERIMENT · DELAY_MS 80 → 160", title: "保持 3 个 VU，只让服务变慢"},
      {type: "diff", title: "环境变量对照", lines: [{sign: "-", text: "DELAY_MS=80"}, {sign: "+", text: "DELAY_MS=160"}], footnote: "其余参数完全不变"},
      {type: "formula", leftLabel: "3 VUs", leftValue: "3", rightLabel: "新循环耗时", rightValue: "≈0.26s", op: "÷", result: "≈11.5/s", pass: true, title: "处理变慢 → 单次循环更长 → 吞吐降低", detail: "预计 3 ÷ 0.26 ≈ 11.5 iterations/s"},
    ],
    alternate: {delay: 245, blocks: [
      {type: "heading", kicker: "RUN 2 · REAL REPORT", title: "117 次 · 11.42/s · p95 161.87ms"},
      {type: "screenshot", src: "06/screenshots/delay160-report.png", height: 330, footer: "失败仍为 0% · 拒绝 0 · exit 0：没有变慢阈值失败，但吞吐下降", footerTone: "amber"},
    ]},
  },
  {
    name: "06 · 基线与 p95 总结", durationInFrames: d06[6], runLabel: "RUN 1 + RUN 2", runTone: "blue",
    activeFile: "main.js", activePattern: "thresholds", activeTone: "green", stageStates: ["done", "done", "done", "done", "done"],
    blocks: [
      {type: "heading", kicker: "TRACE SUMMARY", title: "基线要同时记录四类证据"},
      {type: "cards", columns: 4, items: [
        {label: "SAMPLES", title: "样本量", body: "165 vs 117", tone: "blue"},
        {label: "THROUGHPUT", title: "吞吐", body: "16.41 vs 11.42/s", tone: "green"},
        {label: "TAIL LATENCY", title: "p95", body: "81.87 vs 161.87ms", tone: "amber"},
        {label: "ERROR", title: "失败 / 拒绝", body: "0% / 0", tone: "violet"},
      ]},
      {type: "bar", text: "相同 VU 数下，DELAY 80→160：吞吐 16.41 → 11.42/s", tone: "green"},
      {type: "note", term: "结论", text: "基线应在一致环境中重复多轮；不要用平均值掩盖尾延迟。"},
    ],
  },
]);

// 07
const C07 = files["07"];
const f07 = pick(C07, "data.json", "main.js");
const d07 = durations([0, 8.48, 44.42, 67.34, 87.49, 111.01], 122.58);
const st07 = ["INTRO", "ARRIVAL", "DROPPED", "BASELINE", "EXERCISE", "RECAP"];
export const lesson07Scenes = build(st07, f07, [
  {
    name: "00 · 到达率与吞吐量", durationInFrames: d07[0], runLabel: "RUN 1 · 20/s",
    activeFile: "data.json", activePattern: "priceCents", stageStates: ["active", "idle", "idle", "idle", "idle"],
    blocks: [
      {type: "heading", kicker: "DEBUG TRACE · 到达率", title: "复现外部给定的到达速率"},
      {type: "flow", items: [
        {label: "目标", title: "每秒启动 20 次", body: "按时间表调度", tone: "blue"},
        {label: "资源", title: "用足够 VU 承接", body: "避免迭代未启动", tone: "green"},
        {label: "验收", title: "看启动量 + 吞吐", body: "不是只看错误率", tone: "violet"},
      ]},
      {type: "note", term: "本章新概念", text: "constant-arrival-rate、preAllocatedVUs、maxVUs、dropped_iterations。"},
    ],
  },
  {
    name: "01 · constant-arrival-rate 与 VU 预算", durationInFrames: d07[1], runLabel: "RUN 1 · 20/s",
    activeFile: "main.js", activePattern: "constant-arrival-rate", stageStates: ["active", "active", "idle", "idle", "idle"],
    blocks: [
      {type: "heading", kicker: "EXECUTE · scenarios.catalog", title: "rate=20 · timeUnit=1s · duration=10s"},
      {type: "cards", items: [
        {label: "rate: 20", title: "每秒启动 20 次", body: "按固定到达率调度", tone: "blue"},
        {label: "每次循环", title: "80ms + 100ms", body: "约 0.18 秒", tone: "green"},
        {label: "VU 预算", title: "20×0.18 ≈ 4", body: "预分配 8，最大 12", tone: "amber"},
      ]},
      {type: "formula", leftLabel: "rate", leftValue: "20/s", rightLabel: "loop", rightValue: "0.18s", op: "×", result: "≈4 VUs", pass: true, title: "到达率需要足够并发来承接", detail: "preAllocatedVUs 8 · maxVUs 12 留出波动余量"},
    ],
  },
  {
    name: "02 · dropped_iterations 是调度指标", durationInFrames: d07[2], runLabel: "RUN 1 · 20/s",
    activeFile: "main.js", activePattern: "dropped_iterations", stageStates: ["done", "done", "active", "idle", "idle"],
    blocks: [
      {type: "heading", kicker: "THRESHOLDS · 目标流量是否真的启动", title: "dropped_iterations 不等同于 HTTP 失败"},
      {type: "cards", items: [
        {label: "dropped_iterations", title: "count == 0", body: "想启动却没启动 = 0", tone: "red"},
        {label: "iterations", title: "count >= 200", body: "10 秒目标约 200", tone: "green"},
        {label: "常规门槛", title: "失败 / p95 / checks", body: "保留 HTTP 与业务验收", tone: "blue"},
      ]},
      {type: "note", term: "dropped_iterations", text: "调度器想启动迭代，但现有或可扩 VU 不足；请求没有发出，所以不会变成 HTTP 失败。"},
    ],
  },
  {
    name: "03 · Run 1 真实到达率报告", durationInFrames: d07[3], runLabel: "RUN 1 · 20/s", runTone: "green",
    activeFile: "main.js", activePattern: "duration: '10s'", activeTone: "green", stageStates: ["done", "done", "done", "active", "idle"],
    blocks: [
      {type: "heading", kicker: "RUN 1 · REAL REPORT", title: "201 次 · 19.74/s · dropped 0"},
      {type: "screenshot", src: "07/screenshots/baseline-report.png", height: 330, footer: "失败 0% · checks 100% · p95 81.82ms · exit 0", footerTone: "green"},
    ],
  },
  {
    name: "04 · 把 VU 缩成 1 个", durationInFrames: d07[4], runLabel: "RUN 2 · VU=1", runTone: "red",
    activeFile: "main.js", activePattern: "preAllocatedVUs", activeTone: "red", stageStates: ["done", "done", "error", "idle", "active"],
    blocks: [
      {type: "heading", kicker: "EXERCISE · preAllocatedVUs/maxVUs 8/12 → 1/1", title: "先判断：请求失败，还是请求没发出？"},
      {type: "diff", title: "main.js", lines: [{sign: "-", text: "preAllocatedVUs: 8, maxVUs: 12"}, {sign: "+", text: "preAllocatedVUs: 1, maxVUs: 1"}], footnote: "到达率目标不变，仍是 20/s × 10s"},
      {type: "note", term: "预测", text: "单个 VU 每 0.18s 只能完成约 5.6 次/秒，目标 20/s 会大量丢弃，但已发请求仍成功。"},
    ],
    alternate: {delay: 280, blocks: [
      {type: "heading", kicker: "RUN 2 · REAL REPORT", title: "51 次 · 5.01/s · dropped 150"},
      {type: "screenshot", src: "07/screenshots/vus1-report.png", height: 330, footer: "HTTP 失败仍为 0% · iterations>=200 与 dropped==0 失败 · exit 99", footerTone: "red"},
    ]},
  },
  {
    name: "05 · 到达率先于错误率", durationInFrames: d07[5], runLabel: "RUN 1 vs RUN 2",
    activeFile: "main.js", activePattern: "constant-arrival-rate", activeTone: "green", stageStates: ["done", "done", "error", "done", "done"],
    blocks: [
      {type: "heading", kicker: "TRACE SUMMARY", title: "到达率测试先确认目标流量真的启动"},
      {type: "metrics", items: [
        {label: "run 1 · iterations", value: "201", detail: "dropped 0", tone: "green"},
        {label: "run 2 · iterations", value: "51", detail: "dropped 150", tone: "red"},
        {label: "run 2 · http fail", value: "0%", detail: "没发出的请求不算失败", tone: "blue"},
        {label: "exit code", value: "99", detail: "调度门槛失败", tone: "red"},
      ]},
      {type: "note", term: "判断顺序", text: "先看 iterations / dropped，确认压测端发出目标流量；再看服务端吞吐、错误与延迟。"},
    ],
  },
]);

// 08
const C08 = files["08"];
const f08 = pick(C08, "data.json", "main.js", "mix.js", "api.js");
const d08 = durations([0, 11.03, 54.57, 80.46, 107.52, 132.56], 144.252);
const st08 = ["PLAN", "MIX", "METRICS", "BASELINE", "TAGS", "RECAP"];
export const lesson08Scenes = build(st08, f08, [
  {
    name: "00 · 按业务占比建模", durationInFrames: d08[0], runLabel: "RUN 1 · 4:1 MIX",
    activeFile: "data.json", activePattern: "quantity", stageStates: ["active", "idle", "idle", "idle", "idle"],
    blocks: [
      {type: "heading", kicker: "DEBUG TRACE · 混合业务", title: "按业务占比建模，并分别验收"},
      {type: "flow", items: [
        {label: "CATALOG", title: "浏览", body: "每秒 8 次 / 1 请求", tone: "blue"},
        {label: "CHECKOUT", title: "结账", body: "每秒 2 次 / 2 请求", tone: "green"},
        {label: "RESULT", title: "分场景指标", body: "不只看全局平均", tone: "violet"},
      ]},
      {type: "note", term: "本章新概念", text: "scenarios 比例、Trend、Rate、checkout_ms、checkout_ok、tags 与 op 维度。"},
    ],
  },
  {
    name: "01 · plan(2, 10) 的流量换算", durationInFrames: d08[1], runLabel: "RUN 1 · 4:1 MIX",
    activeFile: "mix.js", activePattern: "function stream", stageStates: ["active", "active", "idle", "idle", "idle"],
    blocks: [
      {type: "heading", kicker: "TRAFFIC MODEL · plan(rate=2, seconds=10)", title: "每秒 8 次浏览 + 2 次结账"},
      {type: "cards", items: [
        {label: "catalog", title: "8/s × 10s", body: "约 80 次迭代", tone: "blue"},
        {label: "checkout", title: "2/s × 10s", body: "约 20 次迭代", tone: "green"},
        {label: "setup", title: "1 次登录", body: "先取得 Bearer token", tone: "amber"},
      ]},
      {type: "formula", leftLabel: "HTTP 请求", leftValue: "80+40+1", rightLabel: "订单", rightValue: "≈20", op: "≈", result: "121", pass: true, title: "请求数与业务操作数不同", detail: "浏览 1 请求 + 结账 2 请求 + 初始化登录 1 次"},
    ],
  },
  {
    name: "02 · Trend / Rate 与场景门槛", durationInFrames: d08[2], runLabel: "RUN 1 · 4:1 MIX",
    activeFile: "mix.js", activePattern: "new Trend", stageStates: ["done", "done", "active", "idle", "idle"],
    blocks: [
      {type: "heading", kicker: "CUSTOM METRICS · k6/metrics", title: "整笔交易也要有自己的指标"},
      {type: "cards", items: [
        {label: "Trend", title: "checkout_ms", body: "整笔结账耗时 · p95<300ms", tone: "blue"},
        {label: "Rate", title: "checkout_ok", body: "整笔交易正确率 · rate==1", tone: "green"},
        {label: "Scenario gates", title: "迭代下限 + 分场景失败率", body: "catalog p95<250ms", tone: "violet"},
      ]},
      {type: "note", term: "Trend / Rate", text: "Trend 聚合数值分布；Rate 聚合真/假比例。它们让整笔业务流程也能独立设阈值。"},
    ],
  },
  {
    name: "03 · 混合业务真实基线", durationInFrames: d08[3], runLabel: "RUN 1 · 4:1 MIX", runTone: "green",
    activeFile: "mix.js", activePattern: "export function checkout", activeTone: "green", stageStates: ["done", "done", "done", "active", "idle"],
    blocks: [
      {type: "heading", kicker: "RUN 1 · REAL REPORT", title: "81 浏览 · 21 结账 · 124 请求 · 21 单"},
      {type: "screenshot", src: "08/screenshots/baseline-report.png", height: 320, footer: "checkout_ok 100% · checkout_ms p95 2ms · 失败 0% · dropped 0 · exit 0", footerTone: "green"},
    ],
  },
  {
    name: "04 · 给 create / read 增加 op 标签", durationInFrames: d08[4], runLabel: "RUN 2 · OP TAGS", runTone: "violet",
    codeFiles: pick(C08, "api.js · op 标签", "mix.js · op 门槛", "main.js"),
    activeFile: "api.js · op 标签", activePattern: "op: 'create'", stageStates: ["done", "done", "done", "active", "idle"],
    blocks: [
      {type: "heading", kicker: "EXERCISE · 固定 op 标签 + p95 门槛", title: "把接口维度加入指标"},
      {type: "diff", title: "api.js · 保留 name 与 expectedStatuses", lines: [{sign: "+", text: "tags: { name: 'POST /private/orders', op: 'create' }"}, {sign: "+", text: "tags: { name: 'GET /private/orders/:id', op: 'read' }"}], footnote: "mix.js 增加 http_req_duration{op:create/read} p95<250ms"},
    ],
    alternate: {delay: 429, blocks: [
      {type: "heading", kicker: "RUN 2 · REAL REPORT", title: "新增两条接口 p95 均通过"},
      {type: "screenshot", src: "08/screenshots/op-tags-report.png", height: 350, footer: "op=create p95 0.668ms · op=read p95 0.280ms · 总失败 0% · exit 0", footerTone: "green"},
    ]},
  },
  {
    name: "05 · tags 让失败可定位", durationInFrames: d08[5], runLabel: "RUN 1 + RUN 2",
    activeFile: "mix.js", activePattern: "http_req_duration{scenario:catalog", activeTone: "green", stageStates: ["done", "done", "done", "done", "done"],
    blocks: [
      {type: "heading", kicker: "TRACE SUMMARY", title: "按场景、接口、操作三层聚合"},
      {type: "cards", items: [
        {label: "scenario", title: "catalog / checkout", body: "区分浏览失败与结账失败", tone: "blue"},
        {label: "name", title: "固定路由名", body: "GET /private/orders/:id 聚合动态 id", tone: "violet"},
        {label: "op", title: "create / read", body: "分别观察两个接口 p95", tone: "green"},
      ]},
      {type: "bar", text: "真实基线：124 请求 · 21 订单 · checkout_p95 2ms · op p95 0.668 / 0.280ms", tone: "green"},
    ],
  },
]);

// 09
const C09 = files["09"];
const f09 = pick(C09, "data.json", "main.js", "server.go");
const d09 = durations([0, 25.36, 44.37, 68.40, 101.26, 117.38], 130.212);
const st09 = ["STAGES", "CAPACITY", "BASELINE", "SAMPLES", "COMPARE", "RECAP"];
export const lesson09Scenes = build(st09, f09, [
  {
    name: "00 · stages 阶梯加压", durationInFrames: d09[0], runLabel: "RUN 1 · CAP5",
    activeFile: "main.js", activePattern: "stages:", stageStates: ["active", "idle", "idle", "idle", "idle"],
    blocks: [
      {type: "heading", kicker: "EXECUTE · stages", title: "4 秒热身 → 6 秒升压 → 5 秒保持 → 3 秒回收"},
      {type: "cards", columns: 4, items: [
        {label: "4s", title: "升到 3 VU", body: "预热", tone: "blue"},
        {label: "6s", title: "升到 20 VU", body: "持续加压", tone: "amber"},
        {label: "5s", title: "保持 20 VU", body: "观察拒绝", tone: "red"},
        {label: "3s", title: "降到 0", body: "graceful 收尾", tone: "green"},
      ]},
      {type: "note", term: "stages", text: "k6 用分段目标 VU 控制负载形状，适合阶梯加压、保持与收尾。"},
    ],
  },
  {
    name: "01 · CAPACITY=5 与 503", durationInFrames: d09[1], runLabel: "RUN 1 · CAP5",
    activeFile: "server.go", activePattern: "TryStart", stageStates: ["done", "active", "idle", "idle", "idle"],
    blocks: [
      {type: "heading", kicker: "SERVER MODEL · CAPACITY=5 × 80ms", title: "理论上界约 62.5 次成功查询/秒"},
      {type: "metrics", items: [
        {label: "并发槽位", value: "5", tone: "blue"},
        {label: "每请求", value: "80ms", tone: "green"},
        {label: "理论上界", value: "62.5/s", detail: "5 ÷ 0.08", tone: "violet"},
        {label: "超限响应", value: "503", detail: "busy_responses++", tone: "red"},
      ]},
      {type: "note", term: "TryStart()", text: "槽位已满时立即返回 503 busy，并增加 rejected；只有拿到槽位的请求才 sleep 80ms。"},
    ],
  },
  {
    name: "02 · 默认阶梯真实报告", durationInFrames: d09[2], runLabel: "RUN 1 · CAP5", runTone: "red",
    activeFile: "main.js", activePattern: "stages:", activeTone: "red", stageStates: ["done", "done", "active", "idle", "idle"],
    blocks: [
      {type: "heading", kicker: "RUN 1 · REAL REPORT", title: "1492 次尝试 · 814 次拒绝 · exit 99"},
      {type: "screenshot", src: "09/screenshots/baseline-report.png", height: 315, footer: "失败 54.56% · checks 45.44% · server rejected 814 · peak 5", footerTone: "red"},
    ],
  },
  {
    name: "03 · 逐秒采样与 503 平均延迟陷阱", durationInFrames: d09[3], runLabel: "RUN 1 · CAP5", runTone: "red",
    activeFile: "server.go", activePattern: "rejected++", stageStates: ["done", "done", "done", "active", "idle"],
    blocks: [
      {type: "heading", kicker: "SERVER.JSON · 逐秒采样", title: "首次拒绝约在第 5 秒，peak 已达 5"},
      {type: "screenshot", src: "09/screenshots/rejection-timeline.png", height: 225},
      {type: "metrics", items: [
        {label: "首次拒绝", value: "≈5s", detail: "sample 5 · 12 rejected", tone: "red"},
        {label: "全部请求 avg", value: "37ms", detail: "被快速 503 拉低", tone: "amber"},
        {label: "成功响应 p95", value: "81.63ms", detail: "没有变慢", tone: "green"},
      ]},
      {type: "note", term: "为什么", text: "503 不到 1ms 返回，会拉低平均值和中位数；必须同时看失败率、拒绝数与成功响应 p95。"},
    ],
  },
  {
    name: "04 · CAPACITY=20 对照", durationInFrames: d09[4], runLabel: "RUN 2 · CAP20", runTone: "green",
    activeFile: "server.go", activePattern: "CAPACITY", activeTone: "green", stageStates: ["done", "done", "done", "done", "active"],
    blocks: [
      {type: "heading", kicker: "RUN 2 · REAL REPORT", title: "1129 次 · 失败 0 · 拒绝 0 · exit 0"},
      {type: "screenshot", src: "09/screenshots/capacity20-report.png", height: 300, footer: "实际速率 62.6/s · server peak 13 · p95 81.62ms", footerTone: "green"},
    ],
  },
  {
    name: "05 · VU 阶梯不是精确容量尺", durationInFrames: d09[5], runLabel: "RUN 1 vs RUN 2",
    activeFile: "main.js", activePattern: "stages:", activeTone: "green", stageStates: ["done", "done", "done", "done", "done"],
    blocks: [
      {type: "heading", kicker: "TRACE SUMMARY", title: "阶梯加压找拐点，固定到达率估容量"},
      {type: "cards", columns: 3, items: [
        {label: "CAP5", title: "814 次拒绝", body: "首次拒绝约 5s · peak 5", tone: "red"},
        {label: "CAP20", title: "0 次拒绝", body: "峰值 13 · 62.6/s", tone: "green"},
        {label: "下一步", title: "constant-arrival-rate 分档", body: "固定速率 + 稳态窗口复测", tone: "blue"},
      ]},
      {type: "note", term: "限制", text: "VU 阶梯会随响应变慢自动减速；不要把它当成匀速外部流量的精确容量结论。"},
    ],
  },
]);

// 10
const C10 = files["10"];
const f10 = pick(C10, "data.json", "main.js");
const d10 = durations([0, 44.64, 61.26, 89.81, 104.65, 119.13], 128.916);
const st10 = ["PHASES", "GATES", "BASELINE", "RECOVERY", "EXERCISE", "RECAP"];
export const lesson10Scenes = build(st10, f10, [
  {
    name: "00 · normal / spike / recovery 三阶段", durationInFrames: d10[0], runLabel: "RUN 1 · CAP5",
    activeFile: "main.js", activePattern: "function phase", stageStates: ["active", "idle", "idle", "idle", "idle"],
    blocks: [
      {type: "heading", kicker: "SCENARIOS · constant-vus", title: "用独立阶段隔离突发与恢复"},
      {type: "flow", items: [
        {label: "NORMAL", title: "2 VU · 0–3s", body: "正常基线", tone: "green"},
        {label: "SPIKE", title: "25 VU · 4–8s", body: "制造突发", tone: "red"},
        {label: "RECOVERY", title: "2 VU · 9–14s", body: "恢复窗口", tone: "blue"},
      ]},
      {type: "note", term: "gracefulStop", text: "阶段间留缓冲并限制收尾时间，避免上一阶段尚未结束的请求混入下一阶段。"},
    ],
  },
  {
    name: "01 · 分场景阈值与实验有效性", durationInFrames: d10[1], runLabel: "RUN 1 · CAP5",
    activeFile: "main.js", activePattern: "busy_responses{scenario:spike}", stageStates: ["done", "active", "idle", "idle", "idle"],
    blocks: [
      {type: "heading", kicker: "THRESHOLDS · 每个场景只验自己", title: "既要恢复成功，也要确认突发真的触发"},
      {type: "cards", items: [
        {label: "normal", title: "失败率 == 0", body: "进入突发前正常", tone: "green"},
        {label: "spike", title: "busy_responses > 0", body: "实验必须观察到拒绝", tone: "red"},
        {label: "recovery", title: "失败 0 · p95<250ms", body: "恢复窗口必须干净", tone: "blue"},
      ]},
      {type: "note", term: "scenario 标签", text: "k6 自动把场景名加入指标标签，因此可单独判断 normal、spike、recovery。"},
    ],
  },
  {
    name: "02 · 突发 + 恢复真实报告", durationInFrames: d10[2], runLabel: "RUN 1 · CAP5", runTone: "green",
    activeFile: "main.js", activePattern: "scenarios:", activeTone: "green", stageStates: ["done", "done", "active", "idle", "idle"],
    blocks: [
      {type: "heading", kicker: "RUN 1 · REAL REPORT", title: "605 次突发拒绝 · recovery 0% 失败 · exit 0"},
      {type: "screenshot", src: "10/screenshots/baseline-report.png", height: 315, footer: "normal 失败 0% · recovery checks 100% · p95 81.83ms", footerTone: "green"},
    ],
  },
  {
    name: "03 · 恢复窗口能证明什么", durationInFrames: d10[3], runLabel: "RUN 1 · CAP5",
    activeFile: "main.js", activePattern: "recovery:", stageStates: ["done", "done", "done", "active", "idle"],
    blocks: [
      {type: "heading", kicker: "INTERPRETATION · 不要把窗口当精确耗时", title: "测试证明“恢复阶段重新成功”"},
      {type: "cards", columns: 2, items: [
        {label: "可以证明", title: "2 VU 在恢复窗口重新成功", body: "失败 0 · checks 100% · p95 81.83ms", tone: "green"},
        {label: "不能直接证明", title: "精确恢复用了多少毫秒", body: "阶段离散，且开始前留了缓冲", tone: "amber"},
      ]},
      {type: "note", term: "全局指标陷阱", text: "全局失败率 65.98% 包含故意过载的 spike；但整体 exit 0，因为分场景门槛全部满足。"},
    ],
  },
  {
    name: "04 · CAPACITY=30 让实验失效", durationInFrames: d10[4], runLabel: "RUN 2 · CAP30", runTone: "red",
    activeFile: "main.js", activePattern: "busy_responses{scenario:spike}", activeTone: "red", stageStates: ["done", "error", "idle", "idle", "active"],
    blocks: [
      {type: "heading", kicker: "EXERCISE · CAPACITY 5 → 30", title: "系统更健康，但故障实验条件失效"},
      {type: "diff", title: "环境变量对照", lines: [{sign: "-", text: "CAPACITY=5"}, {sign: "+", text: "CAPACITY=30"}], footnote: "流量和 VU 阶段完全不变"},
      {type: "note", term: "预测", text: "25 VU 都能被处理，spike 不再产生 503；busy_responses{scenario:spike} > 0 将失败。"},
    ],
    alternate: {delay: 280, blocks: [
      {type: "heading", kicker: "RUN 2 · REAL REPORT", title: "失败 0% · checks 100% · spike busy 0 · exit 99"},
      {type: "screenshot", src: "10/screenshots/capacity30-report.png", height: 305, footer: "服务没有过载，实验没有触发目标故障 → 实验有效性门槛失败", footerTone: "red"},
    ]},
  },
  {
    name: "05 · 恢复测试必须验证故障触发", durationInFrames: d10[5], runLabel: "RUN 1 vs RUN 2",
    activeFile: "main.js", activePattern: "busy_responses{scenario:spike}", activeTone: "green", stageStates: ["done", "error", "done", "done", "done"],
    blocks: [
      {type: "heading", kicker: "TRACE SUMMARY", title: "先证明故障发生，再证明恢复成功"},
      {type: "metrics", items: [
        {label: "CAP5 · spike busy", value: "605", detail: "故障已触发", tone: "red"},
        {label: "CAP5 · recovery fail", value: "0%", detail: "p95 81.83ms", tone: "green"},
        {label: "CAP30 · spike busy", value: "0", detail: "实验失效", tone: "amber"},
        {label: "CAP30 · exit", value: "99", detail: "门禁正确拦住", tone: "red"},
      ]},
      {type: "note", term: "结论", text: "故障注入类测试同时检查目标故障是否发生，以及系统在约定窗口内是否恢复。"},
    ],
  },
]);

// 11
const C11 = files["11"];
const f11 = pick(C11, "data.json", "main.js", "server.go");
const d11 = durations([0, 35.51, 55.30, 70.90, 97.75, 122.23], 139.392);
const st11 = ["CONFIG", "METRICS", "SHORT RUN", "TREND", "CAVEATS", "RECAP"];
export const lesson11Scenes = build(st11, f11, [
  {
    name: "00 · SOAK 短版与长版", durationInFrames: d11[0], runLabel: "SHORT 30s",
    activeFile: "main.js", activePattern: "duration: __ENV.SOAK", stageStates: ["active", "idle", "idle", "idle", "idle"],
    blocks: [
      {type: "heading", kicker: "DEBUG TRACE · 稳定性趋势", title: "SOAK：看持续运行时的趋势"},
      {type: "cards", items: [
        {label: "vus: 3", title: "连续查商品", body: "80ms 处理 + 100ms sleep", tone: "blue"},
        {label: "默认 duration", title: "30 秒短测", body: "适合检查脚本与采样", tone: "green"},
        {label: "SOAK=long", title: "30 分钟长测", body: "按 5 分钟分段观察", tone: "amber"},
      ]},
      {type: "note", term: "SOAK", text: "稳定性/耐久测试：在较长时间内观察错误、吞吐、延迟与资源趋势，而不是一次通过/失败。"},
    ],
  },
  {
    name: "01 · 门槛与 server.json 资源字段", durationInFrames: d11[1], runLabel: "SHORT 30s",
    activeFile: "main.js", activePattern: "p(95)<250", stageStates: ["done", "active", "idle", "idle", "idle"],
    blocks: [
      {type: "heading", kicker: "OBSERVABILITY · 指标 + 服务端采样", title: "客户端看体验，服务端看趋势"},
      {type: "cards", items: [
        {label: "thresholds", title: "失败 <1% · p95<250ms", body: "checks > 99%", tone: "blue"},
        {label: "server.json", title: "completed / rejected", body: "逐采样区间完成与拒绝", tone: "green"},
        {label: "heapKiB", title: "Go 当前堆内存", body: "不是进程全部内存", tone: "violet"},
      ]},
      {type: "note", term: "heapKiB", text: "来自 runtime.MemStats.HeapAlloc；HeapAlloc 变化受分配、GC 与预热影响。"},
    ],
  },
  {
    name: "02 · 30 秒短测真实报告", durationInFrames: d11[2], runLabel: "SHORT 30s", runTone: "green",
    activeFile: "main.js", activePattern: "export default browse", activeTone: "green", stageStates: ["done", "done", "active", "idle", "idle"],
    blocks: [
      {type: "heading", kicker: "SHORT RUN · REAL REPORT", title: "495 次 · 16.41/s · p95 82.60ms"},
      {type: "screenshot", src: "11/screenshots/short-report.png", height: 315, footer: "失败 0% · checks 100% · busy 0 · server rejected 0 · exit 0", footerTone: "green"},
    ],
  },
  {
    name: "03 · 早中晚三段采样", durationInFrames: d11[3], runLabel: "SHORT 30s",
    activeFile: "server.go", activePattern: "heapKiB", stageStates: ["done", "done", "done", "active", "idle"],
    blocks: [
      {type: "heading", kicker: "SERVER.JSON · 剔除首尾不完整采样", title: "吞吐平稳，堆内存在短样本中上升"},
      {type: "screenshot", src: "11/screenshots/trend-samples.png", height: 235},
      {type: "metrics", items: [
        {label: "heapKiB early→late", value: "617→1047→1513", detail: "三段均值", tone: "amber"},
        {label: "completed avg", value: "16.3→16.3→16.4", detail: "每采样区间", tone: "green"},
        {label: "rejected", value: "0", detail: "三段均为 0", tone: "blue"},
      ]},
    ],
  },
  {
    name: "04 · 为什么不能直接判定泄漏", durationInFrames: d11[4], runLabel: "CHECK INTERPRETATION",
    activeFile: "server.go", activePattern: "HeapAlloc", stageStates: ["done", "done", "done", "done", "active"],
    blocks: [
      {type: "heading", kicker: "INTERPRETATION · 短样本的局限", title: "单次堆内存上升 ≠ 内存泄漏"},
      {type: "cards", items: [
        {label: "GC", title: "垃圾回收", body: "堆会在回收前阶段性增长", tone: "blue"},
        {label: "WARM-UP", title: "预热与扩容", body: "池、缓存、运行时初始化", tone: "amber"},
        {label: "NOISE", title: "同机干扰", body: "其他程序与共享资源", tone: "violet"},
      ]},
      {type: "bar", text: "真正长稳：SOAK=long → 30 分钟 → 每 5 分钟一段比较 heap / 成功吞吐 / rejected / 延迟", tone: "green"},
      {type: "note", term: "诚实边界", text: "本次视频只展示真实 30 秒短测，没有伪造 30 分钟长稳数据。"},
    ],
  },
  {
    name: "05 · 趋势与延迟时序", durationInFrames: d11[5], runLabel: "SHORT 30s",
    activeFile: "main.js", activePattern: "SOAK", activeTone: "green", stageStates: ["done", "done", "done", "done", "done"],
    blocks: [
      {type: "heading", kicker: "TRACE SUMMARY", title: "看趋势，要同时看资源与业务"},
      {type: "cards", items: [
        {label: "分段时间", title: "早 / 中 / 晚", body: "剔除首尾不完整采样", tone: "blue"},
        {label: "K6_OUT", title: "导出 k6 点数据 JSON", body: "延迟时序与 server.json 对齐", tone: "green"},
        {label: "泄漏怀疑", title: "资源与业务持续恶化", body: "且在相同条件下可重复", tone: "red"},
      ]},
      {type: "note", term: "结论", text: "堆内存上升是线索，不是判决；要有长稳分段、GC/预热解释和可重复复测。"},
    ],
  },
]);

// 12
const C12 = files["12"];
const f12 = pick(C12, "data.json", "main.js", "server.go");
const d12 = durations([0, 30.19, 45.33, 68.41, 96.73, 113.77], 129.708);
const st12 = ["DESIGN", "BASELINE", "DELAY", "CAPACITY", "RETEST", "RECAP"];
const screenshot12: DeckBlock = {type: "screenshot", src: "12/screenshots/four-runs.png", height: 205};
export const lesson12Scenes = build(st12, f12, [
  {
    name: "00 · 单变量四组实验设计", durationInFrames: d12[0], runLabel: "4 VUs · 6s",
    activeFile: "main.js", activePattern: "vus: 4", stageStates: ["active", "idle", "idle", "idle", "idle"],
    blocks: [
      {type: "heading", kicker: "DEBUG TRACE · 故障定位", title: "固定 4 VU，一次只改变一个参数"},
      {type: "cards", items: [
        {label: "固定负载", title: "4 VU · 6 秒", body: "每次查询后 sleep 0.1s", tone: "blue"},
        {label: "DELAY_MS", title: "服务处理时长", body: "默认 80ms，故障组 400ms", tone: "amber"},
        {label: "CAPACITY", title: "并发槽位", body: "默认 5，故障组 1", tone: "red"},
      ]},
      {type: "note", term: "对照实验", text: "每轮只改 DELAY_MS 或 CAPACITY 之一，其余条件完全一致，结果变化才能归因。"},
    ],
  },
  {
    name: "01 · 默认基线", durationInFrames: d12[1], runLabel: "DEFAULT · CAP5 / 80ms", runTone: "green",
    activeFile: "main.js", activePattern: "export default browse", activeTone: "green", stageStates: ["done", "active", "idle", "idle", "idle"],
    blocks: [
      {type: "heading", kicker: "RUN 1 · REAL REPORT", title: "默认：132 请求 · p95 83.08ms · exit 0"},
      {type: "metrics", items: [
        {label: "requests", value: "132", detail: "21.69/s", tone: "blue"},
        {label: "p95", value: "83.08ms", detail: "<250ms", tone: "green"},
        {label: "failed", value: "0%", detail: "rejected 0", tone: "green"},
      ]},
      screenshot12,
    ],
  },
  {
    name: "02 · 慢响应组 DELAY_MS=400", durationInFrames: d12[2], runLabel: "DELAY 400 · CAP5", runTone: "amber",
    activeFile: "server.go", activePattern: "setting(\"DELAY_MS\"", stageStates: ["done", "done", "active", "idle", "idle"],
    blocks: [
      {type: "heading", kicker: "RUN 2 · 只改 DELAY_MS=400", title: "慢响应：48 请求 · p95 403.64ms · exit 99"},
      {type: "metrics", items: [
        {label: "requests", value: "48", detail: "7.93/s", tone: "amber"},
        {label: "p95", value: "403.64ms", detail: ">250ms", tone: "red"},
        {label: "failed / rejected", value: "0% / 0", detail: "请求都成功", tone: "green"},
      ]},
      screenshot12,
      {type: "note", term: "根因", text: "请求都成功但变慢：处理时间上升，延迟阈值失败；不是容量拒绝。", tone: "amber"},
    ],
  },
  {
    name: "03 · 容量不足组 CAPACITY=1", durationInFrames: d12[3], runLabel: "DEFAULT · CAP1", runTone: "red",
    activeFile: "server.go", activePattern: "CAPACITY", activeTone: "red", stageStates: ["done", "done", "done", "active", "idle"],
    blocks: [
      {type: "heading", kicker: "RUN 3 · 只改 CAPACITY=1", title: "容量不足：188 次尝试 · 125 次拒绝 · exit 99"},
      {type: "metrics", items: [
        {label: "failed", value: "66.49%", detail: "checks 33.51%", tone: "red"},
        {label: "server rejected", value: "125", detail: "503 busy", tone: "red"},
        {label: "success p95", value: "82.68ms", detail: "成功请求仍正常", tone: "green"},
      ]},
      screenshot12,
      {type: "note", term: "根因", text: "并发槽位不足，请求被快速 503 拒绝；成功样本的延迟正常并不代表系统健康。", tone: "red"},
    ],
  },
  {
    name: "04 · 默认参数复测", durationInFrames: d12[4], runLabel: "RETEST · CAP5 / 80ms", runTone: "green",
    activeFile: "main.js", activePattern: "export default browse", activeTone: "green", stageStates: ["done", "done", "done", "done", "active"],
    blocks: [
      {type: "heading", kicker: "RUN 4 · 恢复默认复测", title: "132 请求 · p95 82.74ms · exit 0"},
      {type: "metrics", items: [
        {label: "requests", value: "132", detail: "21.75/s", tone: "blue"},
        {label: "p95", value: "82.74ms", detail: "回到基线", tone: "green"},
        {label: "failed / rejected", value: "0% / 0", detail: "重复性成立", tone: "green"},
      ]},
      screenshot12,
    ],
  },
  {
    name: "05 · 根因与证据链", durationInFrames: d12[5], runLabel: "4-RUN SUMMARY",
    activeFile: "main.js", activePattern: "thresholds", activeTone: "green", stageStates: ["done", "done", "done", "done", "done"],
    blocks: [
      {type: "heading", kicker: "TRACE SUMMARY", title: "用证据区分慢响应与容量不足"},
      {type: "cards", items: [
        {label: "DELAY 400", title: "p95 403.64ms", body: "失败 0% · 拒绝 0 → 慢响应", tone: "amber"},
        {label: "CAPACITY 1", title: "失败 66.49%", body: "拒绝 125 → 容量不足", tone: "red"},
        {label: "RETEST", title: "p95 82.74ms", body: "失败 0% · 拒绝 0 → 可重复", tone: "green"},
      ]},
      {type: "note", term: "证据组合", text: "必须同时给出 p95、吞吐、失败率、拒绝数和参数变更；单看平均延迟或错误率都会误判。"},
    ],
  },
]);

// 13
const C13 = files["13"];
const f13 = pick(C13, "data.json", "main.js", "k6.yml", "server.go");
const d13 = durations([0, 37.69, 65.85, 84.01, 104.89], 125.316);
const st13 = ["CONFIG", "WORKFLOW", "PASS", "FAIL", "RECAP"];
export const lesson13Scenes = build(st13, f13, [
  {
    name: "00 · 轻量回归门禁", durationInFrames: d13[0], runLabel: "BASELINE · 20 ITERS",
    activeFile: "main.js", activePattern: "iterations: 20", stageStates: ["active", "idle", "idle", "idle", "idle"],
    blocks: [
      {type: "heading", kicker: "DEBUG TRACE · CI QUALITY GATE", title: "失败要阻止合并，同时保留报告"},
      {type: "cards", items: [
        {label: "vus: 2 · iterations: 20", title: "固定回归样本", body: "每次查询后 sleep 0.1s", tone: "blue"},
        {label: "thresholds", title: "失败<1% · p95<250ms", body: "checks >99%", tone: "green"},
        {label: "iterations", title: "count == 20", body: "确认样本真的跑完", tone: "violet"},
      ]},
      {type: "note", term: "质量门禁", text: "CI 不只检查接口返回，还检查性能和样本量；任何一个 threshold 不满足都会返回非零退出码。"},
    ],
  },
  {
    name: "01 · GitHub Actions 工作流", durationInFrames: d13[1], runLabel: "k6.yml · PR GATE",
    activeFile: "k6.yml", activePattern: "if: always()", stageStates: ["active", "active", "idle", "idle", "idle"],
    blocks: [
      {type: "heading", kicker: "WORKFLOW · k6.yml", title: "触发 → 环境 → 运行 → 归档报告"},
      {type: "flow", items: [
        {label: "TRIGGER", title: "pull_request / manual", body: "只读 contents", tone: "blue"},
        {label: "SETUP", title: "Go + Node + k6", body: "固定工具链", tone: "violet"},
        {label: "RUN", title: "node run.mjs", body: "门禁退出码决定任务", tone: "green"},
        {label: "UPLOAD", title: "reports/ · if: always()", body: "失败也保留 7 天", tone: "amber"},
      ]},
      {type: "note", term: "if: always()", text: "upload-artifact 即使前面步骤失败也执行，失败报告仍可用于定位。"},
    ],
  },
  {
    name: "02 · 基线门禁通过", durationInFrames: d13[2], runLabel: "BASELINE · EXIT 0", runTone: "green",
    activeFile: "main.js", activePattern: "thresholds", activeTone: "green", stageStates: ["done", "done", "active", "idle", "idle"],
    blocks: [
      {type: "heading", kicker: "RUN 1 · REAL GATE REPORT", title: "20 次迭代 · p95 83.04ms · exit 0"},
      {type: "screenshot", src: "13/screenshots/gate-evidence.png", height: 245, footer: "失败 0% · checks 100% · iterations 20 · 门禁通过", footerTone: "green"},
    ],
  },
  {
    name: "03 · 延迟注入触发 exit 99", durationInFrames: d13[3], runLabel: "DELAY 400 · EXIT 99", runTone: "red",
    activeFile: "server.go", activePattern: "setting(\"DELAY_MS\"", activeTone: "red", stageStates: ["done", "done", "error", "active", "idle"],
    blocks: [
      {type: "heading", kicker: "RUN 2 · DELAY_MS=400", title: "请求都成功，但 p95 403.17ms 超过门槛"},
      {type: "screenshot", src: "13/screenshots/gate-evidence.png", height: 245, footer: "失败 0% · checks 100% · iterations 20 · 延迟阈值失败 · exit 99", footerTone: "red"},
      {type: "note", term: "echo $?", text: "紧接命令读取退出码：0 表示门禁通过，99 表示阈值未通过；CI 据此阻止合并。"},
    ],
  },
  {
    name: "04 · 门禁与破坏实验分层", durationInFrames: d13[4], runLabel: "CI STRATEGY",
    activeFile: "k6.yml", activePattern: "upload-artifact", activeTone: "green", stageStates: ["done", "done", "done", "done", "done"],
    blocks: [
      {type: "heading", kicker: "TRACE SUMMARY", title: "轻量回归放 PR，破坏实验放隔离环境"},
      {type: "cards", items: [
        {label: "常规门禁", title: "轻量、稳定、可重复", body: "固定 20 次迭代 · 快速反馈", tone: "green"},
        {label: "隔离 / 定时任务", title: "突发、容量破坏、故障注入", body: "耗资源且易受负载波动影响", tone: "amber"},
        {label: "证据保留", title: "if: always()", body: "失败也上传 reports 7 天", tone: "blue"},
      ]},
      {type: "note", term: "为什么", text: "共享运行机的噪声会造成偶发红灯；门禁失去可信度后，团队会忽视真正的失败。"},
    ],
  },
]);

// 14
const C14 = files["14"];
const f14 = pick(C14, "data.json", "main.js", "mix.js", "api.js", "server.go");
const d14 = durations([0, 44.60, 70.16, 91.84, 119.28, 133.77, 161.82], 184.248);
const st14 = ["MODEL", "PLAN", "BASELINE", "FAULT", "RETEST", "MARGIN", "DECISION"];
const shot14: DeckBlock = {type: "screenshot", src: "14/screenshots/four-runs.png", height: 205};
export const lesson14Scenes = build(st14, f14, [
  {
    name: "00 · 业务操作 → 请求 → 订单", durationInFrames: d14[0], runLabel: "LAUNCH REVIEW · 30s",
    activeFile: "main.js", activePattern: "plan(10, 30)", stageStates: ["active", "idle", "idle", "idle", "idle"],
    blocks: [
      {type: "heading", kicker: "TRAFFIC MODEL · 3000 次业务操作/分钟", title: "先区分业务操作、请求与订单"},
      {type: "cards", columns: 4, items: [
        {label: "业务操作", title: "3000/min", body: "= 50 次/秒", tone: "blue"},
        {label: "浏览 : 结账", title: "4 : 1", body: "40 + 10 次/秒", tone: "green"},
        {label: "HTTP 请求", title: "60/s + 1", body: "浏览 40 + 结账 2×10", tone: "violet"},
        {label: "30 秒目标", title: "1200 / 300", body: "浏览 / 结账与订单", tone: "amber"},
      ]},
      {type: "formula", leftLabel: "操作数", leftValue: "50/s", rightLabel: "HTTP 请求", rightValue: "60/s", op: "→", result: "+1 setup", pass: true, title: "业务量与请求量不是同一个数", detail: "一次结账迭代包含 2 个 HTTP 请求，并对应 1 张订单"},
    ],
  },
  {
    name: "01 · plan、自定义指标与场景门槛", durationInFrames: d14[1], runLabel: "PLAN(10,30)",
    activeFile: "mix.js", activePattern: "function stream", stageStates: ["done", "active", "idle", "idle", "idle"],
    blocks: [
      {type: "heading", kicker: "EXECUTE · plan(rate=10, seconds=30)", title: "场景级验收，而不是全局平均"},
      {type: "cards", items: [
        {label: "catalog", title: "40/s · ≥1200", body: "p95<250ms · 失败<1%", tone: "blue"},
        {label: "checkout", title: "10/s · ≥300", body: "checkout_ms p95<300ms", tone: "green"},
        {label: "correctness", title: "checkout_ok == 1", body: "订单 id / 金额正确", tone: "violet"},
      ]},
      {type: "note", term: "dropped_iterations == 0", text: "先确认目标到达量真的启动，再判断成功率和延迟。"},
    ],
  },
  {
    name: "02 · 基线 CAPACITY=5", durationInFrames: d14[2], runLabel: "BASELINE · CAP5", runTone: "green",
    activeFile: "main.js", activePattern: "plan(10, 30)", activeTone: "green", stageStates: ["done", "done", "active", "idle", "idle", "idle"],
    blocks: [
      {type: "heading", kicker: "RUN 1 · REAL REPORT", title: "浏览 1201 · 结账 301 · 订单 301 · exit 0"},
      {type: "metrics", items: [
        {label: "browse p95", value: "82.28ms", detail: "<250ms", tone: "green"},
        {label: "checkout_ms p95", value: "1ms", detail: "<300ms", tone: "green"},
        {label: "failed / dropped", value: "0% / 0", detail: "rejected 0", tone: "green"},
      ]},
      shot14,
      {type: "bar", text: "HTTP 请求 1804 · 调度边界多 1 次 · 对账：301 张订单 = 301 次结账", tone: "green"},
    ],
  },
  {
    name: "03 · 故障 CAPACITY=1", durationInFrames: d14[3], runLabel: "FAULT · CAP1", runTone: "red",
    activeFile: "server.go", activePattern: "TryStart", activeTone: "red", stageStates: ["done", "done", "done", "active", "idle", "idle"],
    blocks: [
      {type: "heading", kicker: "RUN 2 · REAL REPORT", title: "浏览失败 74.94% · 拒绝 900 · exit 99"},
      {type: "metrics", items: [
        {label: "browse failed", value: "74.94%", detail: "rejected 900", tone: "red"},
        {label: "checkout failed", value: "0%", detail: "订单仍 301", tone: "green"},
        {label: "overall checks", value: "40.08%", detail: "exit 99", tone: "red"},
      ]},
      shot14,
      {type: "note", term: "场景定位", text: "结账直接走下单/查单，不占商品查询槽位；瓶颈只打穿 catalog，却被全局均值掩盖一部分。"},
    ],
  },
  {
    name: "04 · CAPACITY=5 复测", durationInFrames: d14[4], runLabel: "RETEST · CAP5", runTone: "green",
    activeFile: "main.js", activePattern: "plan(10, 30)", activeTone: "green", stageStates: ["done", "done", "done", "done", "active", "idle"],
    blocks: [
      {type: "heading", kicker: "RUN 3 · REAL REPORT", title: "恢复 5 槽位：失败与拒绝都回到 0"},
      {type: "metrics", items: [
        {label: "browse p95", value: "82.16ms", detail: "1201 iterations", tone: "green"},
        {label: "checkout", value: "301", detail: "orders 301", tone: "green"},
        {label: "failed / rejected", value: "0% / 0", detail: "exit 0", tone: "green"},
      ]},
      shot14,
      {type: "note", term: "三轮证据", text: "客户端错误与服务端拒绝数交叉验证，复测只改 CAPACITY 一个变量。"},
    ],
  },
  {
    name: "05 · +25% 余量实验", durationInFrames: d14[5], runLabel: "MARGIN +25% · CAP5", runTone: "green",
    codeFiles: pick(C14, "main.js · 25% 余量", "mix.js", "main.js"),
    activeFile: "main.js · 25% 余量", activePattern: "rate: 100", stageStates: ["done", "done", "done", "done", "done", "active"],
    blocks: [
      {type: "heading", kicker: "MARGIN STUDY · 50 浏览/s + 12.5 结账/s", title: "timeUnit=2s：rate 100 / 25，持续 30 秒"},
      {type: "screenshot", src: "14/screenshots/margin25-report.png", height: 300, footer: "browse 1501 · checkout 376 · orders 376 · 失败 0 · 拒绝 0 · exit 0", footerTone: "green"},
    ],
  },
  {
    name: "06 · 上线意见与风险边界", durationInFrames: d14[6], runLabel: "GO-LIVE DECISION",
    activeFile: "main.js", activePattern: "plan(10, 30)", activeTone: "amber", stageStates: ["done", "done", "done", "done", "done", "done"],
    blocks: [
      {type: "heading", kicker: "REVIEW DECISION · 证据充分到哪一步", title: "建议先小流量灰度，再决定全量放行"},
      {type: "cards", items: [
        {label: "已验证", title: "30s 基线 / 故障 / 复测 / +25%", body: "本地短测模型成立", tone: "green"},
        {label: "仍缺证据", title: "30m 长稳 + 真实依赖", body: "数据库、外部服务、生产数据规模", tone: "amber"},
        {label: "未覆盖风险", title: "浏览失败后放弃购买", body: "脚本直接结账，不能外推真实成交", tone: "red"},
      ]},
      {type: "note", term: "上线条件", text: "明确灰度比例、停止条件、告警窗口、回滚负责人和补测计划；不能只凭 30 秒短测直接全量。"},
    ],
  },
]);
