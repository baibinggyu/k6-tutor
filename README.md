# k6 企业接口与性能测试训练

![k6 接口与性能测试训练系列封面](assets/covers/00-repo-cover.png)

你负责一家线上书店的促销验收。先验证订单是否正确，再回答三个问题。高峰期能否完成目标交易量？过载时哪些请求会失败？恢复后有什么证据支持上线？

## 讲解视频

14 章讲解视频采用统一的白色调试跟踪布局：左侧逐行显示真实代码，右侧展示请求、断言、指标、阈值、退出码和真实运行截图。完整标题、简介、标签与封面目录见 [videos/VIDEO_CATALOG.md](videos/VIDEO_CATALOG.md)，可复用的制作规范见 [videos/README.md](videos/README.md)。

- 成片规格：2K QHD（2560×1440）、30 fps、H.264 + AAC，PNG 无损抓帧、CRF 14
- 配音：MiniMax `speech-2.6-hd` · `Chinese (Mandarin)_Gentleman` 温润男声
- 源码：`videos/remotion/`，包含 14 个独立 Composition、字幕与截图资源
- 成片 MP4 保存在本地 `videos/<章节>/`，**不提交到 Git**；仓库保留封面、文案、配音、字幕、截图、运行日志和 Remotion 代码

![14 章视频封面总览](assets/covers/series-overview.png)

## 快速开始

根目录下每个“序号-标题”文件夹都是一个完整项目，可以单独复制、改名和运行。只需 Go 1.22+ 和 k6。自动运行和报告采集另需 Node.js 20+，无需 npm install。

进入任意章节，例如 `cd 01-冒烟测试与断言`，执行 `node run.mjs`。脚本使用随机本地端口，允许多章同时运行。

在完整仓库中也可以用下面的快捷命令。

```bash
npm run lesson
npm run lesson -- 01
```

第一条 npm 命令列出所有章节。第二条启动本地服务、执行测试、写入报告并关闭服务。每次运行数据独立。按顺序打开章节，先预测结果，再改代码验证，最后还原改动。每章都有练习和验收条件。

## 讲解视频配音规范

14 个章节的视频统一使用 MiniMax `speech-2.6-hd` 的 `Chinese (Mandarin)_Gentleman`（温润男声），语速 `0.96`，输出 32 kHz 单声道 MP3。完整请求参数、定稿试听稿、校验值和复现说明见 [voice-samples/README.md](voice-samples/README.md)；所有章节的视觉结构、概念解释、真实运行截图、字幕与验收要求见 [videos/README.md](videos/README.md)，agent 长期执行指令见 [agent.md](agent.md)。

在环境中提供 `MINIMAX_API_KEY` 与 `MINIMAX_BASE_URL` 后，可用下面的命令为单章生成旁白：

```bash
python3 voice-samples/synthesize_minimax.py \
  --text-file path/to/chapter-script.txt \
  --out path/to/chapter-narration.mp3
```

## 单独运行 Go 后端

每章的 main.go 用 net/http 注册路由，main.js 发送测试请求。可以先改一个接口，再看哪条断言会失败。手动运行只需要 Go 和 k6。

在第一个终端启动服务。

```bash
cd 01-冒烟测试与断言
go run .
```

第二个终端从项目根目录执行测试。

```bash
cd 01-冒烟测试与断言
k6 run main.js
```

按 Ctrl+C 关闭服务。手动模式保留内存数据直到退出，做独立实验前请重启。用 npm 命令则每轮自动编译、启动和关闭 Go 后端，另存两份 JSON 报告。

每章的 data.json 存放测试输入或期望值，main.js 是 k6 入口，main.go 注册接口，server.go 负责服务启动和统计。需要鉴权或复杂业务的章节另有本地辅助文件。每个 go.mod 仅声明本章模块和 Go 版本，不依赖父目录或其他章节。

## 学习路线

| 章节 | 工作产出 |
| --- | --- |
| [01-冒烟测试与断言](01-冒烟测试与断言/README.md) | 冒烟脚本和失败证据 |
| [02-数据驱动与边界值](02-数据驱动与边界值/README.md) | 数量边界用例表 |
| [03-业务流程与参数关联](03-业务流程与参数关联/README.md) | 下单查单链路 |
| [04-身份认证与数据隔离](04-身份认证与数据隔离/README.md) | 权限矩阵 |
| [05-重复提交与幂等性](05-重复提交与幂等性/README.md) | 重试一致性记录 |
| [06-基线与并发负载](06-基线与并发负载/README.md) | 三轮性能基线 |
| [07-到达率与吞吐量](07-到达率与吞吐量/README.md) | 目标速率与实际吞吐对照 |
| [08-混合业务与分接口指标](08-混合业务与分接口指标/README.md) | 分业务服务目标 |
| [09-阶梯加压与容量](09-阶梯加压与容量/README.md) | 容量区间与瓶颈假设 |
| [10-突发流量与恢复](10-突发流量与恢复/README.md) | 恢复窗口验收 |
| [11-稳定性与趋势分析](11-稳定性与趋势分析/README.md) | 稳定性趋势记录 |
| [12-故障定位与对照实验](12-故障定位与对照实验/README.md) | 故障复现与复测报告 |
| [13-持续集成与质量门禁](13-持续集成与质量门禁/README.md) | 自动回归与报告归档 |
| [14-大促上线评审](14-大促上线评审/README.md) | 上线评审与风险清单 |

## 怎么读一次测试

- `options` 定义负载和门槛。脚本顶层负责初始化，`setup` 可准备测试身份。每个虚拟用户（VU）重复执行默认函数或指定场景函数。一次执行记为一次迭代，可能包含多个请求。
- `check` 核对单次业务结果。检查失败后代码仍会继续，依赖上一步的请求应主动判断。用 `thresholds` 规定整轮通过条件。
- `http_req_failed` 统计未满足预期状态的请求比例。`http_req_duration` 包含发送、等待、接收耗时。连接建立、客户端排队和整笔交易另看对应指标。
- `dropped_iterations` 表示未能按计划启动的迭代。若它大于零，先排查压测资源和响应变慢，不能只凭低延迟宣称达标。

## 报告与回归

运行目录为 `序号-标题/reports/UTC时间/`。summary.json 保留 k6 汇总，server.json 记录运行参数、退出码和服务端约每秒一次的采样。completed 和 rejected 是区间内商品查询计数，orders 是累计订单数。heapKiB 记录 Go 后端当前分配的堆内存（KiB）。最后一次采样可能不足一秒。

```bash
npm run ci                 # 01 至 05 和 13，遇到失败就停止
npm run lesson -- 12
CAPACITY=1 npm run lesson -- 12
npm run compare -- 12      # 对比同一章的历史结果
```

第 09 章和故障注入实验预期触发阈值，退出码为 99。第 10 章按阶段验收。旧命令 npm test、npm run flow、npm run load、npm run stress 分别对应 01、03、06、09。

## 接口约定与环境

| 方法与路径 | 行为 |
| --- | --- |
| GET /products/book | 返回商品 book，单价 2900 分。默认最多 5 个并发槽位，每次约 80ms，超量返回 503 |
| POST /orders | JSON 提交 productId 和 quantity，成功返回 201、id 与 totalCents，非法数量返回 400 |
| GET /orders/:id | 查询访客订单，不存在返回 404 |
| POST /session | X-Demo-User 指定 alice 或 bob，返回本地模拟 token |
| POST /private/orders、GET /private/orders/:id | 使用 Authorization 请求头传递 Bearer 令牌，订单按身份隔离 |

各章仅注册用到的路由，以上为所有章节的接口汇总。运行器只访问随机端口的 127.0.0.1。CAPACITY 可设 1 到 100，DELAY_MS 可设 1 到 2000。模拟身份、内存订单和教学阈值仅适用于练习。仓库内没有真实凭据或生产流量。

## 从练习转到团队项目

1. 与产品和运维确认关键路径、流量来源、容量余量、服务目标及可接受的数据误差。将需求逐条对应到用例与指标。
2. 在获授权的隔离环境中确定测试窗口、上限、叫停负责人和回滚方案。使用脱敏数据与独立账号，隔离支付、短信、邮件等外部副作用，约定清理与对账方式。
3. 固定版本与资源配置，先冒烟再预热。同步压测端 CPU、网络和服务端 CPU、内存、连接池、数据库慢查询、链路追踪的时间范围。
4. 每轮只改变一个变量。用同样条件复测，保留原始数据和局限。根据证据给出放行、限流或延期建议。

完成标准是独立交付第 14 章评审材料，并能解释每个结论的依据。真实环境的部署、监控和协作仍需在团队项目中实践。

参考 [k6 生命周期](https://grafana.com/docs/k6/latest/using-k6/test-lifecycle/)、[执行器](https://grafana.com/docs/k6/latest/using-k6/scenarios/executors/) 和 [阈值](https://grafana.com/docs/k6/latest/using-k6/thresholds/)。
