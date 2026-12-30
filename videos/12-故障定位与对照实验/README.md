# 12-故障定位与对照实验 · 视频生产记录

## 交付物

- 成品视频：[12-故障定位与对照实验.mp4](12-故障定位与对照实验.mp4)
- 口播文案：[12-script.txt](12-script.txt)
- 定稿配音：[12-audio.mp3](12-audio.mp3)
- 校对后字幕：[12-subtitles.srt](12-subtitles.srt)
- 原始转写：`transcript/`
- 真实截图：`screenshots/`
- 原始运行证据：[`baseline`](runtime-logs/baseline/), [`capacity1`](runtime-logs/capacity1/), [`delay400`](runtime-logs/delay400/), [`retest`](runtime-logs/retest/)

## 视频结构

- 白色主题，左侧真实脚本按执行行高亮；右侧使用步骤导轨、概念卡、公式解释和真实终端截图。
- 共 6 个步骤；不使用移动小球表示方向。
- 介绍单变量对照实验：固定 4 VU / 6 秒，每轮只改 `DELAY_MS` 或 `CAPACITY`。
- 依次嵌入默认基线、慢响应组、容量不足组和恢复默认复测四份真实结果。
- 对比慢响应组 “请求都成功但 p95 超阈值” 与容量组 “快速 503 拉低成功延迟”。
- 总结 p95、吞吐、失败率、拒绝数和参数变更组成的证据链。
- 首次出现的 k6 API 与测试概念：对照实验、单变量原则、`DELAY_MS`、`CAPACITY`、总体 p95 与成功响应 p95 的区别、可重复复测。

## 成品规格

| 项目 | 值 |
| --- | --- |
| 画面 | 2560×1440，30 fps，`h264` |
| 音频 | `aac`，48000 Hz，双声道 |
| 容器时长 | `130.112` 秒 |
| 文件大小 | `20,503,238` 字节 |
| 字幕 | 44 条，白底圆角字幕卡 |
| 渲染质量 | PNG 无损抓帧，CRF 14，`yuv420p`，AAC 320 kbps |
| 成品 SHA-256 | `b49d075eb57ae0eff0c5eecacf87b061577e3df7ef1cafbde2f967fc20e903ec` |
| 配音 | MiniMax `speech-2.6-hd` / `Chinese (Mandarin)_Gentleman`（温润男声）/ speed `0.96` |
| 语音参数 | `language_boost: Chinese`，`vol: 1.0`，`pitch: 0`，32 kHz，128 kbps，单声道 MP3 |
| 配音时长 | `129.708` 秒 |
| 配音 SHA-256 | `5e0ad8792b1aff8a11cbf0bdea1fdf8f90269e690109c59a1900c8a27c33ff6d` |

## 配音、转写与字幕

- 定稿配音由 `voice-samples/synthesize_minimax.py` 调用 MiniMax 同步 T2A v2 生成，凭据只从环境变量读取。
- 本机 Qwen3-ASR 1.7B + ForcedAligner 的原始 SRT / JSON / Markdown / TXT / TSV 全部保留在 `transcript/`。
- `12-subtitles.srt` 在原始词级时间基础上校对技术标识符、数字、百分数、退出码与断句；原始转写未被覆盖。

## 真实运行取证

四个隔离副本逐轮启动 Go 服务、真实采样 `/_stats` 并运行相同 k6 负载，逐轮保存 stdout/stderr、summary、server 采样与退出码；所有服务运行后关闭。

- 默认（`runtime-logs/baseline/`）：132 次，21.69/s；p95 83.08ms；失败 0%、rejected 0；退出码 0。
- 慢响应（`runtime-logs/delay400/`）：只改 `DELAY_MS=400`；48 次，7.93/s；p95 403.64ms；失败 0%、rejected 0；延迟门槛失败，退出码 99。
- 容量不足（`runtime-logs/capacity1/`）：只改 `CAPACITY=1`；188 次尝试；失败率 66.49%、checks 33.51%；rejected 125；总体 p95 82.61ms，成功响应 p95 82.68ms；退出码 99。
- 复测（`runtime-logs/retest/`）：恢复 CAP5 / 80ms；132 次，21.75/s；p95 82.74ms；失败与拒绝均为 0；退出码 0。

## 截图与哈希

- [four-runs.png](screenshots/four-runs.png)（四组真实对照结果总表）：`5cc6f587f3e7bcabe6e6848f7cf032a2709f0df2ec33094adf66205f1c00de9f`

## Remotion

- 工程：`videos/remotion/`
- Composition ID：`Lesson12FaultIsolation`（3903 帧；源 Composition 1920×1080 / 30 fps，导出按 1.333× 渲染为 2560×1440）
- 入口：`src/Lessons0614.tsx`
- 场景：`src/scenes/lessons0614.ts`
- 调试外壳：`src/components/LessonDeck.tsx`、`src/components/TraceShell.tsx`
- 章节代码快照：`src/scenes/chapterCode0614.ts`

## 复现命令

```bash
python3 voice-samples/synthesize_minimax.py \
  --text-file 'videos/12-故障定位与对照实验/12-script.txt' \
  --out 'videos/12-故障定位与对照实验/12-audio.mp3'

/path/to/Qwen3-ASR/.venv/bin/python \
  /path/to/Qwen3-ASR/transcribe.py \
  'videos/12-故障定位与对照实验/12-audio.mp3' \
  -o 'videos/12-故障定位与对照实验/transcript' \
  -f srt,json,md,txt,tsv \
  -m 1.7b -l zh \
  --context 'k6, DELAY_MS, CAPACITY, vus, duration, p95, checks, http_req_failed, rejected, echo $?' \
  --overwrite --quiet

cd videos/remotion
npx remotion render Lesson12FaultIsolation \
  '../12-故障定位与对照实验/12-故障定位与对照实验.mp4' \
  --codec=h264 --crf=14 --pixel-format=yuv420p --color-space=bt709 \
  --audio-codec=aac --audio-bitrate=320k \
  --scale=1.3333333333333333 --image-format=png --concurrency=8 \
  --is-production=false
```
