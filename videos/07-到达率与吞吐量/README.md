# 07-到达率与吞吐量 · 视频生产记录

## 交付物

- 成品视频：[07-到达率与吞吐量.mp4](07-到达率与吞吐量.mp4)
- 口播文案：[07-script.txt](07-script.txt)
- 定稿配音：[07-audio.mp3](07-audio.mp3)
- 校对后字幕：[07-subtitles.srt](07-subtitles.srt)
- 原始转写：`transcript/`
- 真实截图：`screenshots/`
- 原始运行证据：[`baseline`](runtime-logs/baseline/), [`vus1`](runtime-logs/vus1/)

## 视频结构

- 白色主题，左侧真实脚本按执行行高亮；右侧使用步骤导轨、概念卡、公式解释和真实终端截图。
- 共 6 个步骤；不使用移动小球表示方向。
- 从外部目标到达率出发，解释 `constant-arrival-rate` 与固定 VU 执行器的区别。
- 用 `rate=20 / timeUnit=1s / duration=10s` 推导并发预算，并展示 `preAllocatedVUs: 8`、`maxVUs: 12`。
- 把 `dropped_iterations == 0` 与 `iterations >= 200` 解释为“目标流量是否真的启动”的门槛。
- 对照练习保持 20/s 目标不变，把 VU 预算缩成 1/1，观察 dropped 与退出码。
- 首次出现的 k6 API 与测试概念：`scenarios`、`constant-arrival-rate`、`rate`、`timeUnit`、`preAllocatedVUs` / `maxVUs`、`dropped_iterations`、`iterations` 计数门槛。

## 成品规格

| 项目 | 值 |
| --- | --- |
| 画面 | 2560×1440，30 fps，`h264` |
| 音频 | `aac`，48000 Hz，双声道 |
| 容器时长 | `122.987` 秒 |
| 文件大小 | `19,592,090` 字节 |
| 字幕 | 40 条，白底圆角字幕卡 |
| 渲染质量 | PNG 无损抓帧，CRF 14，`yuv420p`，AAC 320 kbps |
| 成品 SHA-256 | `d62281610257e2a628faeec7bd6999add8c48428dd89de8f9ec3347ed905d2d3` |
| 配音 | MiniMax `speech-2.6-hd` / `Chinese (Mandarin)_Gentleman`（温润男声）/ speed `0.96` |
| 语音参数 | `language_boost: Chinese`，`vol: 1.0`，`pitch: 0`，32 kHz，128 kbps，单声道 MP3 |
| 配音时长 | `122.580` 秒 |
| 配音 SHA-256 | `0e8f8423f95599054b3a232e7b44987f813a32d292158404afd5db9792dac715` |

## 配音、转写与字幕

- 定稿配音由 `voice-samples/synthesize_minimax.py` 调用 MiniMax 同步 T2A v2 生成，凭据只从环境变量读取。
- 本机 Qwen3-ASR 1.7B + ForcedAligner 的原始 SRT / JSON / Markdown / TXT / TSV 全部保留在 `transcript/`。
- `07-subtitles.srt` 在原始词级时间基础上校对技术标识符、数字、百分数、退出码与断句；原始转写未被覆盖。

## 真实运行取证

`run.mjs` 在隔离副本中启动 Go 服务、通过真实 HTTP 采样 `/_stats` 并执行 k6；练习只改副本中的 VU 预算，原始章节文件未变，服务在运行后关闭。

- Run 1（`runtime-logs/baseline/`）：201 次迭代，19.74/s；`dropped_iterations 0`；p95 81.82ms；失败 0%；退出码 0。
- Run 2（`runtime-logs/vus1/`）：`preAllocatedVUs/maxVUs = 1/1`；51 次迭代，5.01/s；dropped 150；已发请求失败仍为 0%；调度门槛失败，退出码 99。

## 截图与哈希

- [baseline-report.png](screenshots/baseline-report.png)（Run 1 到达率基线报告）：`2fd272e368902f6ff364981f54e23b93e02e290f7236e6f00894805fb0f95dd7`
- [vus1-report.png](screenshots/vus1-report.png)（Run 2 单 VU 对照报告（dropped 150、exit 99））：`122197ac8dc653271a83f9db4380a34a33008fd3d205a846979c803e0bb1a547`

## Remotion

- 工程：`videos/remotion/`
- Composition ID：`Lesson07ArrivalRate`（3689 帧；源 Composition 1920×1080 / 30 fps，导出按 1.333× 渲染为 2560×1440）
- 入口：`src/Lessons0614.tsx`
- 场景：`src/scenes/lessons0614.ts`
- 调试外壳：`src/components/LessonDeck.tsx`、`src/components/TraceShell.tsx`
- 章节代码快照：`src/scenes/chapterCode0614.ts`

## 复现命令

```bash
python3 voice-samples/synthesize_minimax.py \
  --text-file 'videos/07-到达率与吞吐量/07-script.txt' \
  --out 'videos/07-到达率与吞吐量/07-audio.mp3'

/path/to/Qwen3-ASR/.venv/bin/python \
  /path/to/Qwen3-ASR/transcribe.py \
  'videos/07-到达率与吞吐量/07-audio.mp3' \
  -o 'videos/07-到达率与吞吐量/transcript' \
  -f srt,json,md,txt,tsv \
  -m 1.7b -l zh \
  --context 'k6, scenarios, constant-arrival-rate, rate, timeUnit, duration, preAllocatedVUs, maxVUs, dropped_iterations, iterations, p95, checks' \
  --overwrite --quiet

cd videos/remotion
npx remotion render Lesson07ArrivalRate \
  '../07-到达率与吞吐量/07-到达率与吞吐量.mp4' \
  --codec=h264 --crf=14 --pixel-format=yuv420p --color-space=bt709 \
  --audio-codec=aac --audio-bitrate=320k \
  --scale=1.3333333333333333 --image-format=png --concurrency=8 \
  --is-production=false
```
