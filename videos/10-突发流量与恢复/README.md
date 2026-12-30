# 10-突发流量与恢复 · 视频生产记录

## 交付物

- 成品视频：[10-突发流量与恢复.mp4](10-突发流量与恢复.mp4)
- 口播文案：[10-script.txt](10-script.txt)
- 定稿配音：[10-audio.mp3](10-audio.mp3)
- 校对后字幕：[10-subtitles.srt](10-subtitles.srt)
- 原始转写：`transcript/`
- 真实截图：`screenshots/`
- 原始运行证据：[`baseline_cap5`](runtime-logs/baseline_cap5/), [`capacity30`](runtime-logs/capacity30/)

## 视频结构

- 白色主题，左侧真实脚本按执行行高亮；右侧使用步骤导轨、概念卡、公式解释和真实终端截图。
- 共 6 个步骤；不使用移动小球表示方向。
- 用三个 `constant-vus` 场景隔离 normal / spike / recovery，并解释 `gracefulStop` 与阶段缓冲。
- 按场景设置门槛：normal 不失败、spike 必须出现 busy、recovery 必须重新全通过。
- 展示 CAP5 的 605 次突发拒绝与 recovery 81.83ms p95，说明全局失败率为何仍可退出 0。
- 对照 `CAPACITY=30`：系统更健康但 busy=0，故障实验有效性门槛失败。
- 首次出现的 k6 API 与测试概念：多 `scenarios`、`constant-vus`、`gracefulStop`、自动 scenario 标签、分场景 thresholds、故障注入有效性、恢复窗口的解释边界。

## 成品规格

| 项目 | 值 |
| --- | --- |
| 画面 | 2560×1440，30 fps，`h264` |
| 音频 | `aac`，48000 Hz，双声道 |
| 容器时长 | `129.301` 秒 |
| 文件大小 | `20,394,739` 字节 |
| 字幕 | 38 条，白底圆角字幕卡 |
| 渲染质量 | PNG 无损抓帧，CRF 14，`yuv420p`，AAC 320 kbps |
| 成品 SHA-256 | `f4fa14d1201d55b40c03b6a35da4696e9c01df0b2ad1d5a7088d22601a172978` |
| 配音 | MiniMax `speech-2.6-hd` / `Chinese (Mandarin)_Gentleman`（温润男声）/ speed `0.96` |
| 语音参数 | `language_boost: Chinese`，`vol: 1.0`，`pitch: 0`，32 kHz，128 kbps，单声道 MP3 |
| 配音时长 | `128.916` 秒 |
| 配音 SHA-256 | `04fc37e171e1fc65c158422ea014e78a083fa0712e4648f139c854141b2e0c23` |

## 配音、转写与字幕

- 定稿配音由 `voice-samples/synthesize_minimax.py` 调用 MiniMax 同步 T2A v2 生成，凭据只从环境变量读取。
- 本机 Qwen3-ASR 1.7B + ForcedAligner 的原始 SRT / JSON / Markdown / TXT / TSV 全部保留在 `transcript/`。
- `10-subtitles.srt` 在原始词级时间基础上校对技术标识符、数字、百分数、退出码与断句；原始转写未被覆盖。

## 真实运行取证

`run.mjs` 在隔离副本启动 Go 服务并采样 `/_stats`，分别运行 CAP5/CAP30 两轮 k6 场景，保存完整日志、summary、server 采样与退出码，随后关闭服务。

- Run 1（`runtime-logs/baseline_cap5/`）：spike 产生 605 次 `busy_responses`，服务端 rejected 605；normal 失败 0；recovery 56 次 checks 100%、失败 0、p95 81.83ms。全局失败率 65.98%，但全部门槛满足，退出码 0。
- Run 2（`runtime-logs/capacity30/`）：`CAPACITY=30` 时总失败 0%、checks 100%，但 spike busy 为 0；`busy_responses{scenario:spike} > 0` 失败，退出码 99。
- 视频只声明“恢复阶段重新成功”，没有把离散阶段窗口误写成精确毫秒级恢复耗时。

## 截图与哈希

- [baseline-report.png](screenshots/baseline-report.png)（CAPACITY=5 突发 + 恢复真实报告）：`1280fb71e8494c4f791f163e97a6650575dedf4adf3957ebacb641c4e917f5e7`
- [capacity30-report.png](screenshots/capacity30-report.png)（CAPACITY=30 实验无效的真实报告）：`716b429f0a6f2c1ba1b748d9ea980e33c05d8c858510cfb83ada1620d9cdeda1`

## Remotion

- 工程：`videos/remotion/`
- Composition ID：`Lesson10BurstRecovery`（3879 帧；源 Composition 1920×1080 / 30 fps，导出按 1.333× 渲染为 2560×1440）
- 入口：`src/Lessons0614.tsx`
- 场景：`src/scenes/lessons0614.ts`
- 调试外壳：`src/components/LessonDeck.tsx`、`src/components/TraceShell.tsx`
- 章节代码快照：`src/scenes/chapterCode0614.ts`

## 复现命令

```bash
python3 voice-samples/synthesize_minimax.py \
  --text-file 'videos/10-突发流量与恢复/10-script.txt' \
  --out 'videos/10-突发流量与恢复/10-audio.mp3'

/path/to/Qwen3-ASR/.venv/bin/python \
  /path/to/Qwen3-ASR/transcribe.py \
  'videos/10-突发流量与恢复/10-audio.mp3' \
  -o 'videos/10-突发流量与恢复/transcript' \
  -f srt,json,md,txt,tsv \
  -m 1.7b -l zh \
  --context 'k6, scenarios, constant-vus, gracefulStop, normal, spike, recovery, CAPACITY, busy_responses, checks, p95' \
  --overwrite --quiet

cd videos/remotion
npx remotion render Lesson10BurstRecovery \
  '../10-突发流量与恢复/10-突发流量与恢复.mp4' \
  --codec=h264 --crf=14 --pixel-format=yuv420p --color-space=bt709 \
  --audio-codec=aac --audio-bitrate=320k \
  --scale=1.3333333333333333 --image-format=png --concurrency=8 \
  --is-production=false
```
