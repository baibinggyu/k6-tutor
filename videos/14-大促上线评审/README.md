# 14-大促上线评审 · 视频生产记录

## 交付物

- 成品视频：[14-大促上线评审.mp4](14-大促上线评审.mp4)
- 口播文案：[14-script.txt](14-script.txt)
- 定稿配音：[14-audio.mp3](14-audio.mp3)
- 校对后字幕：[14-subtitles.srt](14-subtitles.srt)
- 原始转写：`transcript/`
- 真实截图：`screenshots/`
- 原始运行证据：[`baseline_cap5`](runtime-logs/baseline_cap5/), [`capacity1`](runtime-logs/capacity1/), [`margin25_cap5`](runtime-logs/margin25_cap5/), [`retest_cap5`](runtime-logs/retest_cap5/)

## 视频结构

- 白色主题，左侧真实脚本按执行行高亮；右侧使用步骤导轨、概念卡、公式解释和真实终端截图。
- 共 7 个步骤；不使用移动小球表示方向。
- 从 3000 次业务操作/分钟换算为浏览、结账、HTTP 请求和订单目标。
- 解释 `plan(10, 30)`、分场景阈值、自定义指标与 `dropped_iterations`。
- 依次展示 CAP5 基线、CAP1 故障、CAP5 复测和 +25% 余量实验四轮真实证据。
- 按“已验证 / 仍缺证据 / 未覆盖风险”给出灰度上线建议。
- 首次出现的 k6 API 与测试概念：业务量到请求量的换算、`plan()`、场景级 thresholds、`checkout_ms` / `checkout_ok`、容量瓶颈定位、余量实验、灰度与上线风险边界。

## 成品规格

| 项目 | 值 |
| --- | --- |
| 画面 | 2560×1440，30 fps，`h264` |
| 音频 | `aac`，48000 Hz，双声道 |
| 容器时长 | `184.640` 秒 |
| 文件大小 | `26,073,088` 字节 |
| 字幕 | 60 条，白底圆角字幕卡 |
| 渲染质量 | PNG 无损抓帧，CRF 14，`yuv420p`，AAC 320 kbps |
| 成品 SHA-256 | `3d8df2a167a773c14d4c2d8ef85423dd3672d891b6174234c04dd098731cbf94` |
| 配音 | MiniMax `speech-2.6-hd` / `Chinese (Mandarin)_Gentleman`（温润男声）/ speed `0.96` |
| 语音参数 | `language_boost: Chinese`，`vol: 1.0`，`pitch: 0`，32 kHz，128 kbps，单声道 MP3 |
| 配音时长 | `184.248` 秒 |
| 配音 SHA-256 | `24a77700476849c9f641e583a6f20b47db9781162a199ccbf892ecf848602cad` |

## 配音、转写与字幕

- 定稿配音由 `voice-samples/synthesize_minimax.py` 调用 MiniMax 同步 T2A v2 生成，凭据只从环境变量读取。
- 本机 Qwen3-ASR 1.7B + ForcedAligner 的原始 SRT / JSON / Markdown / TXT / TSV 全部保留在 `transcript/`。
- `14-subtitles.srt` 在原始词级时间基础上校对技术标识符、数字、百分数、退出码与断句；原始转写未被覆盖。

## 真实运行取证

四轮运行各自在隔离副本启动 Go 服务，真实调用 `/_stats` 采样并执行对应 k6 计划；run.log、summary、server 采样与退出码完整归档，结束后关闭服务。

- Run 1（`runtime-logs/baseline_cap5/`）：catalog 1201、checkout 301、HTTP 请求 1804、订单 301；失败 0%、dropped 0、rejected 0；浏览 p95 82.28ms；退出码 0。
- Run 2（`runtime-logs/capacity1/`）：`CAPACITY=1`；catalog 1201、checkout 301、订单 301；浏览失败 74.94%、服务端 rejected 900；全局 checks 40.08%；退出码 99。
- Run 3（`runtime-logs/retest_cap5/`）：恢复 CAP5；失败与拒绝回 0，订单 301，浏览 p95 82.16ms；退出码 0。
- Run 4（`runtime-logs/margin25_cap5/`）：浏览 50/s + 结账 12.5/s（25% 余量）；catalog 1501、checkout 376、orders 376、HTTP 请求 2254；失败 0%、dropped 0、rejected 0；浏览 p95 81.87ms；退出码 0。

## 截图与哈希

- [four-runs.png](screenshots/four-runs.png)（基线 / 故障 / 复测三轮真实对照）：`fc3ad5d398271c213910421969f30a715dd30b05f1286934ac08b18a7760dba7`
- [margin25-report.png](screenshots/margin25-report.png)（+25% 余量真实报告）：`baa0730c32cd4a8d4aaf095f1e1dafdc99ab45df600edf5ba6f9727e02ae67c6`

## Remotion

- 工程：`videos/remotion/`
- Composition ID：`Lesson14LaunchReview`（5539 帧；源 Composition 1920×1080 / 30 fps，导出按 1.333× 渲染为 2560×1440）
- 入口：`src/Lessons0614.tsx`
- 场景：`src/scenes/lessons0614.ts`
- 调试外壳：`src/components/LessonDeck.tsx`、`src/components/TraceShell.tsx`
- 章节代码快照：`src/scenes/chapterCode0614.ts`

## 复现命令

```bash
python3 voice-samples/synthesize_minimax.py \
  --text-file 'videos/14-大促上线评审/14-script.txt' \
  --out 'videos/14-大促上线评审/14-audio.mp3'

/path/to/Qwen3-ASR/.venv/bin/python \
  /path/to/Qwen3-ASR/transcribe.py \
  'videos/14-大促上线评审/14-audio.mp3' \
  -o 'videos/14-大促上线评审/transcript' \
  -f srt,json,md,txt,tsv \
  -m 1.7b -l zh \
  --context 'k6, plan, constant-arrival-rate, catalog, checkout, setup, Trend, checkout_ms, Rate, checkout_ok, thresholds, dropped_iterations, CAPACITY, DELAY_MS' \
  --overwrite --quiet

cd videos/remotion
npx remotion render Lesson14LaunchReview \
  '../14-大促上线评审/14-大促上线评审.mp4' \
  --codec=h264 --crf=14 --pixel-format=yuv420p --color-space=bt709 \
  --audio-codec=aac --audio-bitrate=320k \
  --scale=1.3333333333333333 --image-format=png --concurrency=8 \
  --is-production=false
```
