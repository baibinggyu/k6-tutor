# 06-基线与并发负载 · 视频生产记录

## 交付物

- 成品视频：[06-基线与并发负载.mp4](06-基线与并发负载.mp4)
- 口播文案：[06-script.txt](06-script.txt)
- 定稿配音：[06-audio.mp3](06-audio.mp3)
- 校对后字幕：[06-subtitles.srt](06-subtitles.srt)
- 原始转写：`transcript/`
- 真实截图：`screenshots/`
- 原始运行证据：[`baseline`](runtime-logs/baseline/), [`delay160`](runtime-logs/delay160/)

## 视频结构

- 白色主题，左侧真实脚本按执行行高亮；右侧使用步骤导轨、概念卡、公式解释和真实终端截图。
- 共 7 个步骤；不使用移动小球表示方向。
- 可重复基线与“左代码 / 右报告”双栏结构。
- `vus: 3`、`duration: 10s` 与 `sleep(0.1)` 的循环模型，推导约 16.7 次/秒。
- `Counter` 自定义指标 `busy_responses`、`thresholds` 与 p95。
- 真实 Run 1 报告后，只把 `DELAY_MS` 从 80 改为 160，对照吞吐与 p95 变化。
- 首次出现的 k6 API 与测试概念：`constant-vus`、VU、迭代、`sleep()`、`Counter`、p95、`thresholds`、HTTP 失败率与业务 checks、退出码 0 / 99。

## 成品规格

| 项目 | 值 |
| --- | --- |
| 画面 | 2560×1440，30 fps，`h264` |
| 音频 | `aac`，48000 Hz，双声道 |
| 容器时长 | `132.352` 秒 |
| 文件大小 | `20,895,390` 字节 |
| 字幕 | 43 条，白底圆角字幕卡 |
| 渲染质量 | PNG 无损抓帧，CRF 14，`yuv420p`，AAC 320 kbps |
| 成品 SHA-256 | `e24b58be3efb425b568e7afc66b72dc04ccc34d05939b00996d56a8710fb7fc7` |
| 配音 | MiniMax `speech-2.6-hd` / `Chinese (Mandarin)_Gentleman`（温润男声）/ speed `0.96` |
| 语音参数 | `language_boost: Chinese`，`vol: 1.0`，`pitch: 0`，32 kHz，128 kbps，单声道 MP3 |
| 配音时长 | `131.940` 秒 |
| 配音 SHA-256 | `95c9577ed739f8d5c22e13425e5e65b62cbe80ec0c5b7a0f75423f0ff20c1eb8` |

## 配音、转写与字幕

- 定稿配音由 `voice-samples/synthesize_minimax.py` 调用 MiniMax 同步 T2A v2 生成，凭据只从环境变量读取。
- 本机 Qwen3-ASR 1.7B + ForcedAligner 的原始 SRT / JSON / Markdown / TXT / TSV 全部保留在 `transcript/`。
- `06-subtitles.srt` 在原始词级时间基础上校对技术标识符、数字、百分数、退出码与断句；原始转写未被覆盖。

## 真实运行取证

`run.mjs` 在临时目录构建并启动本机 Go 服务（`K6_AUTO=1`），以真实 HTTP 客户端每秒读取 `/_stats`，运行 k6 并在结束后关闭服务；原始 `run.log`、`summary.json`、`server.json`、`evidence.json` 与退出码全部保留。

- Run 1（`runtime-logs/baseline/`）：3 VU / 10 秒，165 次迭代，16.41/s；p95 81.87ms；`http_req_failed 0%`、`checks 100%`；服务端 peak 3、rejected 0；退出码 0。
- Run 2（`runtime-logs/delay160/`）：只把 `DELAY_MS` 改为 160ms；117 次迭代，11.42/s；p95 161.87ms；失败仍为 0%、rejected 0；退出码 0。

## 截图与哈希

- [baseline-report.png](screenshots/baseline-report.png)（Run 1 真实报告（`DELAY_MS=80`））：`6ec5af7c6dd4a10e8e332f6cb3e85c5a9a94d663fdb6051b7ea0b248689fa884`
- [delay160-report.png](screenshots/delay160-report.png)（Run 2 真实报告（`DELAY_MS=160`））：`9fa55bda0f651d690f4bc549a57844cc9d7c67e7184772b37852f2811225298d`

## Remotion

- 工程：`videos/remotion/`
- Composition ID：`Lesson06BaselineLoad`（3970 帧；源 Composition 1920×1080 / 30 fps，导出按 1.333× 渲染为 2560×1440）
- 入口：`src/Lessons0614.tsx`
- 场景：`src/scenes/lessons0614.ts`
- 调试外壳：`src/components/LessonDeck.tsx`、`src/components/TraceShell.tsx`
- 章节代码快照：`src/scenes/chapterCode0614.ts`

## 复现命令

```bash
python3 voice-samples/synthesize_minimax.py \
  --text-file 'videos/06-基线与并发负载/06-script.txt' \
  --out 'videos/06-基线与并发负载/06-audio.mp3'

/path/to/Qwen3-ASR/.venv/bin/python \
  /path/to/Qwen3-ASR/transcribe.py \
  'videos/06-基线与并发负载/06-audio.mp3' \
  -o 'videos/06-基线与并发负载/transcript' \
  -f srt,json,md,txt,tsv \
  -m 1.7b -l zh \
  --context 'k6, constant-vus, vus, duration, browse, sleep, Counter, busy_responses, thresholds, http_req_failed, http_req_duration, p95, checks, DELAY_MS' \
  --overwrite --quiet

cd videos/remotion
npx remotion render Lesson06BaselineLoad \
  '../06-基线与并发负载/06-基线与并发负载.mp4' \
  --codec=h264 --crf=14 --pixel-format=yuv420p --color-space=bt709 \
  --audio-codec=aac --audio-bitrate=320k \
  --scale=1.3333333333333333 --image-format=png --concurrency=8 \
  --is-production=false
```
