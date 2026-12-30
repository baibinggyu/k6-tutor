# 09-阶梯加压与容量 · 视频生产记录

## 交付物

- 成品视频：[09-阶梯加压与容量.mp4](09-阶梯加压与容量.mp4)
- 口播文案：[09-script.txt](09-script.txt)
- 定稿配音：[09-audio.mp3](09-audio.mp3)
- 校对后字幕：[09-subtitles.srt](09-subtitles.srt)
- 原始转写：`transcript/`
- 真实截图：`screenshots/`
- 原始运行证据：[`baseline_cap5`](runtime-logs/baseline_cap5/), [`capacity20`](runtime-logs/capacity20/)

## 视频结构

- 白色主题，左侧真实脚本按执行行高亮；右侧使用步骤导轨、概念卡、公式解释和真实终端截图。
- 共 6 个步骤；不使用移动小球表示方向。
- 解释 `stages` 四段负载：4s→3 VU、6s→20 VU、5s 保持、3s→0。
- 结合 `server.go` 的 `TryStart()` 与 `CAPACITY=5`，推导 5÷0.08=62.5 次/秒的服务上界。
- 展示 CAP5 的真实失败报告与逐秒 `server.json` 采样，解释 503 快速失败如何拉低平均延迟。
- 对照 `CAPACITY=20` 的成功报告，并说明 VU 阶梯不是精确容量尺。
- 首次出现的 k6 API 与测试概念：`stages` 阶梯负载、服务并发槽位、503 busy、自定义 Counter、逐秒采样、平均延迟陷阱、成功响应 p95。

## 成品规格

| 项目 | 值 |
| --- | --- |
| 画面 | 2560×1440，30 fps，`h264` |
| 音频 | `aac`，48000 Hz，双声道 |
| 容器时长 | `130.603` 秒 |
| 文件大小 | `19,006,724` 字节 |
| 字幕 | 42 条，白底圆角字幕卡 |
| 渲染质量 | PNG 无损抓帧，CRF 14，`yuv420p`，AAC 320 kbps |
| 成品 SHA-256 | `13d7b38c8a2a77e80df35491033eca5b306e364324971eb73efcaf46a695c467` |
| 配音 | MiniMax `speech-2.6-hd` / `Chinese (Mandarin)_Gentleman`（温润男声）/ speed `0.96` |
| 语音参数 | `language_boost: Chinese`，`vol: 1.0`，`pitch: 0`，32 kHz，128 kbps，单声道 MP3 |
| 配音时长 | `130.212` 秒 |
| 配音 SHA-256 | `62f8c067a3c6d2ecfa53994fba6179de6bc07b21fb3074e6f0412bc72a6e3907` |

## 配音、转写与字幕

- 定稿配音由 `voice-samples/synthesize_minimax.py` 调用 MiniMax 同步 T2A v2 生成，凭据只从环境变量读取。
- 本机 Qwen3-ASR 1.7B + ForcedAligner 的原始 SRT / JSON / Markdown / TXT / TSV 全部保留在 `transcript/`。
- `09-subtitles.srt` 在原始词级时间基础上校对技术标识符、数字、百分数、退出码与断句；原始转写未被覆盖。

## 真实运行取证

`run.mjs` 构建并启动 Go 服务，以真实 HTTP 请求采样 `/_stats`，k6 执行阶梯负载；`baseline_cap5` 与 `capacity20` 均在隔离副本运行，结束后关闭服务。

- Run 1（`runtime-logs/baseline_cap5/`）：1492 次尝试，82.60/s；失败率 54.56%、checks 45.44%；服务端 rejected 814、peak 5；总体平均 36.99ms，成功响应 p95 81.63ms；退出码 99。
- 逐秒采样：前 4 个采样区间无拒绝，约 5.0s 首次出现 12 次拒绝，此时 peak 已达 5。
- Run 2（`runtime-logs/capacity20/`）：`CAPACITY=20`；1129 次，62.61/s；失败 0、rejected 0、peak 13；p95 81.62ms；退出码 0。

## 截图与哈希

- [baseline-report.png](screenshots/baseline-report.png)（CAPACITY=5 真实失败报告）：`faf43af45d72d5c470a4c1bcc0f07d1ebc43044146e65a0a35ac98528d431214`
- [rejection-timeline.png](screenshots/rejection-timeline.png)（`server.json` 首次拒绝逐秒采样）：`7c68f9e7114f2043db8179789918272d0334ddf5c27875c7ed84fbda14f23703`
- [capacity20-report.png](screenshots/capacity20-report.png)（CAPACITY=20 真实通过报告）：`8822d0215b29eedf47c8bfce28eae30ecb6180127334db975051e306c118e35f`

## Remotion

- 工程：`videos/remotion/`
- Composition ID：`Lesson09StepLoad`（3918 帧；源 Composition 1920×1080 / 30 fps，导出按 1.333× 渲染为 2560×1440）
- 入口：`src/Lessons0614.tsx`
- 场景：`src/scenes/lessons0614.ts`
- 调试外壳：`src/components/LessonDeck.tsx`、`src/components/TraceShell.tsx`
- 章节代码快照：`src/scenes/chapterCode0614.ts`

## 复现命令

```bash
python3 voice-samples/synthesize_minimax.py \
  --text-file 'videos/09-阶梯加压与容量/09-script.txt' \
  --out 'videos/09-阶梯加压与容量/09-audio.mp3'

/path/to/Qwen3-ASR/.venv/bin/python \
  /path/to/Qwen3-ASR/transcribe.py \
  'videos/09-阶梯加压与容量/09-audio.mp3' \
  -o 'videos/09-阶梯加压与容量/transcript' \
  -f srt,json,md,txt,tsv \
  -m 1.7b -l zh \
  --context 'k6, stages, TryStart, CAPACITY, DELAY_MS, busy_responses, rejected, peak, p95, http_req_failed, checks' \
  --overwrite --quiet

cd videos/remotion
npx remotion render Lesson09StepLoad \
  '../09-阶梯加压与容量/09-阶梯加压与容量.mp4' \
  --codec=h264 --crf=14 --pixel-format=yuv420p --color-space=bt709 \
  --audio-codec=aac --audio-bitrate=320k \
  --scale=1.3333333333333333 --image-format=png --concurrency=8 \
  --is-production=false
```
