# 11-稳定性与趋势分析 · 视频生产记录

## 交付物

- 成品视频：[11-稳定性与趋势分析.mp4](11-稳定性与趋势分析.mp4)
- 口播文案：[11-script.txt](11-script.txt)
- 定稿配音：[11-audio.mp3](11-audio.mp3)
- 校对后字幕：[11-subtitles.srt](11-subtitles.srt)
- 原始转写：`transcript/`
- 真实截图：`screenshots/`
- 原始运行证据：[`short30s`](runtime-logs/short30s/)

## 视频结构

- 白色主题，左侧真实脚本按执行行高亮；右侧使用步骤导轨、概念卡、公式解释和真实终端截图。
- 共 6 个步骤；不使用移动小球表示方向。
- 解释 `SOAK` 稳定性测试，以及默认 30 秒短测与 `SOAK=long` 30 分钟版本的区别。
- 把客户端 thresholds 与服务端 `server.json` 的 completed / rejected / `heapKiB` 放在一起观察。
- 展示真实 30 秒短测报告和剔除首尾后的早 / 中 / 晚采样趋势。
- 明确 GC、预热与同机噪声的影响，说明单次堆上升不能直接判定泄漏。
- 首次出现的 k6 API 与测试概念：SOAK、`__ENV.SOAK`、`K6_OUT` 点数据导出、`server.json`、`runtime.MemStats.HeapAlloc` / `heapKiB`、GC、预热与长稳分段。

## 成品规格

| 项目 | 值 |
| --- | --- |
| 画面 | 2560×1440，30 fps，`h264` |
| 音频 | `aac`，48000 Hz，双声道 |
| 容器时长 | `139.819` 秒 |
| 文件大小 | `21,317,633` 字节 |
| 字幕 | 42 条，白底圆角字幕卡 |
| 渲染质量 | PNG 无损抓帧，CRF 14，`yuv420p`，AAC 320 kbps |
| 成品 SHA-256 | `16ddf14e48a72b999937b87b514ccf56579a639d9239aa2d948f2d853d6891b1` |
| 配音 | MiniMax `speech-2.6-hd` / `Chinese (Mandarin)_Gentleman`（温润男声）/ speed `0.96` |
| 语音参数 | `language_boost: Chinese`，`vol: 1.0`，`pitch: 0`，32 kHz，128 kbps，单声道 MP3 |
| 配音时长 | `139.392` 秒 |
| 配音 SHA-256 | `f51c8f2528539aaf99dc6897d05cc87c06f7d57ac707acda78c0bf6af2f3f63f` |

## 配音、转写与字幕

- 定稿配音由 `voice-samples/synthesize_minimax.py` 调用 MiniMax 同步 T2A v2 生成，凭据只从环境变量读取。
- 本机 Qwen3-ASR 1.7B + ForcedAligner 的原始 SRT / JSON / Markdown / TXT / TSV 全部保留在 `transcript/`。
- `11-subtitles.srt` 在原始词级时间基础上校对技术标识符、数字、百分数、退出码与断句；原始转写未被覆盖。

## 真实运行取证

`run.mjs` 启动 Go 服务，运行 30 秒默认 SOAK 并通过 `/_stats` 逐秒采样，原始输出与 `server.json` 保存到章节日志目录；服务结束后关闭。

- 短测（`runtime-logs/short30s/`）：30 秒、3 VU，495 次，16.41/s；失败 0%、checks 100%、p95 82.60ms；服务端 rejected 0、peak 3；退出码 0。
- 剔除首尾不完整采样后，早 / 中 / 晚分别取 9 / 9 / 11 个完整采样：`heapKiB` 均值 617.1 → 1046.6 → 1513.3；区间完成数均值 16.3 → 16.3 → 16.4；三段 rejected 均为 0。
- 视频明确标注仅展示真实 30 秒短样本，没有伪造 30 分钟长稳或内存泄漏结论。

## 截图与哈希

- [short-report.png](screenshots/short-report.png)（30 秒 SOAK 真实报告）：`a23f46bb3267edbf7ada01f05603a585f2240fba88ec546deeb72ee7cccad79b`
- [trend-samples.png](screenshots/trend-samples.png)（server.json 早/中/晚真实采样表）：`82e630c56a3ba8b54a24735d81bec174b16910fc69de3cd41e6e3f620340a595`

## Remotion

- 工程：`videos/remotion/`
- Composition ID：`Lesson11SoakTrend`（4194 帧；源 Composition 1920×1080 / 30 fps，导出按 1.333× 渲染为 2560×1440）
- 入口：`src/Lessons0614.tsx`
- 场景：`src/scenes/lessons0614.ts`
- 调试外壳：`src/components/LessonDeck.tsx`、`src/components/TraceShell.tsx`
- 章节代码快照：`src/scenes/chapterCode0614.ts`

## 复现命令

```bash
python3 voice-samples/synthesize_minimax.py \
  --text-file 'videos/11-稳定性与趋势分析/11-script.txt' \
  --out 'videos/11-稳定性与趋势分析/11-audio.mp3'

/path/to/Qwen3-ASR/.venv/bin/python \
  /path/to/Qwen3-ASR/transcribe.py \
  'videos/11-稳定性与趋势分析/11-audio.mp3' \
  -o 'videos/11-稳定性与趋势分析/transcript' \
  -f srt,json,md,txt,tsv \
  -m 1.7b -l zh \
  --context 'k6, SOAK, SOAK=long, vus, duration, server.json, heapKiB, HeapAlloc, completed, rejected, p95, K6_OUT' \
  --overwrite --quiet

cd videos/remotion
npx remotion render Lesson11SoakTrend \
  '../11-稳定性与趋势分析/11-稳定性与趋势分析.mp4' \
  --codec=h264 --crf=14 --pixel-format=yuv420p --color-space=bt709 \
  --audio-codec=aac --audio-bitrate=320k \
  --scale=1.3333333333333333 --image-format=png --concurrency=8 \
  --is-production=false
```
