# k6-tutor · Remotion 讲解视频工程

本目录包含 14 章讲解视频的 Remotion 源码。成片固定为 **2560×1440 / 30 fps / H.264 + AAC**，使用 PNG 无损抓帧、CRF 14；项目已在 `remotion.config.ts` 中把抓帧格式设为 `png`。

视频采用白色主题调试跟踪布局：左侧显示真实代码与当前执行行，右侧按步骤展示概念、公式、请求、断言、指标、阈值和真实运行截图，字幕位于底部安全区。

## 安装与预览

```bash
npm install
npm run dev
npm run lint
```

## Composition

| 章节 | Composition ID | 成片标题 |
| --- | --- | --- |
| 01 | `Lesson01SmokeTest` | 冒烟测试与断言 |
| 02 | `Lesson02DataBoundary` | 数据驱动与边界值 |
| 03 | `Lesson03FlowCorrelation` | 业务流程与参数关联 |
| 04 | `Lesson04AuthIsolation` | 身份认证与数据隔离 |
| 05 | `Lesson05Idempotency` | 重复提交与幂等性 |
| 06 | `Lesson06BaselineLoad` | 基线与并发负载 |
| 07 | `Lesson07ArrivalRate` | 到达率与吞吐量 |
| 08 | `Lesson08MixedWorkload` | 混合业务与分接口指标 |
| 09 | `Lesson09StepLoad` | 阶梯加压与容量 |
| 10 | `Lesson10BurstRecovery` | 突发流量与恢复 |
| 11 | `Lesson11SoakTrend` | 稳定性与趋势分析 |
| 12 | `Lesson12FaultIsolation` | 故障定位与对照实验 |
| 13 | `Lesson13CIGates` | 持续集成与质量门禁 |
| 14 | `Lesson14LaunchReview` | 大促上线评审 |

## 渲染

以第 06 章为例：

```bash
npx remotion render Lesson06BaselineLoad \
  '../06-基线与并发负载/06-基线与并发负载.mp4' \
  --codec=h264 --crf=14 --pixel-format=yuv420p --color-space=bt709 \
  --audio-codec=aac --audio-bitrate=320k \
  --scale=1.3333333333333333 --image-format=png --concurrency=8 \
  --is-production=false
```

`public/<序号>/audio.mp3` 与 `captions.srt` 对应章节配音和校对字幕；`public/<序号>/screenshots/` 是视频中使用的真实运行截图。所有 MP4 都已被仓库根目录 `.gitignore` 排除。

素材生成与视频验收规范见 [../README.md](../README.md)，系列封面、标题和简介见 [../VIDEO_CATALOG.md](../VIDEO_CATALOG.md)。
