# 13-持续集成与质量门禁 · 视频生产记录

## 交付物

- 成品视频：[13-持续集成与质量门禁.mp4](13-持续集成与质量门禁.mp4)
- 口播文案：[13-script.txt](13-script.txt)
- 定稿配音：[13-audio.mp3](13-audio.mp3)
- 校对后字幕：[13-subtitles.srt](13-subtitles.srt)
- 原始转写：`transcript/`
- 真实截图：`screenshots/`
- 原始运行证据：[`baseline`](runtime-logs/baseline/), [`delay400`](runtime-logs/delay400/)

## 视频结构

- 白色主题，左侧真实脚本按执行行高亮；右侧使用步骤导轨、概念卡、公式解释和真实终端截图。
- 共 5 个步骤；不使用移动小球表示方向。
- 把 2 VU / 20 次固定迭代配置为轻量回归门禁，并解释 iterations 计数门槛。
- 逐步拆解 GitHub Actions 工作流：触发、只读权限、工具链、运行 k6、上传 reports。
- 展示基线通过（exit 0）与注入 `DELAY_MS=400` 后的延迟阈值失败（exit 99）。
- 解释 `if: always()` 保留失败证据，以及轻量门禁与破坏实验分层。
- 首次出现的 k6 API 与测试概念：CI 质量门禁、`thresholds`、`iterations` 计数、GitHub Actions、`pull_request`、`workflow_dispatch`、`upload-artifact`、`if: always()`、退出码与合并阻断。

## 成品规格

| 项目 | 值 |
| --- | --- |
| 画面 | 2560×1440，30 fps，`h264` |
| 音频 | `aac`，48000 Hz，双声道 |
| 容器时长 | `125.717` 秒 |
| 文件大小 | `18,123,888` 字节 |
| 字幕 | 40 条，白底圆角字幕卡 |
| 渲染质量 | PNG 无损抓帧，CRF 14，`yuv420p`，AAC 320 kbps |
| 成品 SHA-256 | `3355663255fa8183791672affeac61ba30c79bb5d853e57d29d6a7e90d858e80` |
| 配音 | MiniMax `speech-2.6-hd` / `Chinese (Mandarin)_Gentleman`（温润男声）/ speed `0.96` |
| 语音参数 | `language_boost: Chinese`，`vol: 1.0`，`pitch: 0`，32 kHz，128 kbps，单声道 MP3 |
| 配音时长 | `125.316` 秒 |
| 配音 SHA-256 | `5ec713306e2014b3adb0e1030dba8e9d62bb12ebcb3f7a89a74dc4496996a921` |

## 配音、转写与字幕

- 定稿配音由 `voice-samples/synthesize_minimax.py` 调用 MiniMax 同步 T2A v2 生成，凭据只从环境变量读取。
- 本机 Qwen3-ASR 1.7B + ForcedAligner 的原始 SRT / JSON / Markdown / TXT / TSV 全部保留在 `transcript/`。
- `13-subtitles.srt` 在原始词级时间基础上校对技术标识符、数字、百分数、退出码与断句；原始转写未被覆盖。

## 真实运行取证

`run.mjs` 在隔离副本启动 Go 服务、通过 `/_stats` 真实采样并执行两轮 k6，保存原始日志、summary、server 采样与退出码；服务结束后关闭。

- 基线（`runtime-logs/baseline/`）：20 次迭代 / 20 个请求；p95 83.04ms；失败 0%、checks 100%；退出码 0。
- 延迟注入（`runtime-logs/delay400/`）：`DELAY_MS=400`；仍完成 20 次迭代、失败 0%、checks 100%；p95 403.17ms，超过 250ms 门槛；退出码 99。
- 两次均记录 `echo $?` 等价退出码，验证门禁通过/阻断行为；失败报告仍由工作流归档策略保留。

## 截图与哈希

- [gate-evidence.png](screenshots/gate-evidence.png)（基线与 DELAY=400 两轮门禁证据）：`c9aa0f0bcccad69a37f5f2e25e02f46c75143a91f6f8407e0972214db785ae1e`

## Remotion

- 工程：`videos/remotion/`
- Composition ID：`Lesson13CIGates`（3771 帧；源 Composition 1920×1080 / 30 fps，导出按 1.333× 渲染为 2560×1440）
- 入口：`src/Lessons0614.tsx`
- 场景：`src/scenes/lessons0614.ts`
- 调试外壳：`src/components/LessonDeck.tsx`、`src/components/TraceShell.tsx`
- 章节代码快照：`src/scenes/chapterCode0614.ts`

## 复现命令

```bash
python3 voice-samples/synthesize_minimax.py \
  --text-file 'videos/13-持续集成与质量门禁/13-script.txt' \
  --out 'videos/13-持续集成与质量门禁/13-audio.mp3'

/path/to/Qwen3-ASR/.venv/bin/python \
  /path/to/Qwen3-ASR/transcribe.py \
  'videos/13-持续集成与质量门禁/13-audio.mp3' \
  -o 'videos/13-持续集成与质量门禁/transcript' \
  -f srt,json,md,txt,tsv \
  -m 1.7b -l zh \
  --context 'k6, vus, iterations, thresholds, p95, http_req_failed, checks, k6.yml, GitHub Actions, upload-artifact, if always, DELAY_MS' \
  --overwrite --quiet

cd videos/remotion
npx remotion render Lesson13CIGates \
  '../13-持续集成与质量门禁/13-持续集成与质量门禁.mp4' \
  --codec=h264 --crf=14 --pixel-format=yuv420p --color-space=bt709 \
  --audio-codec=aac --audio-bitrate=320k \
  --scale=1.3333333333333333 --image-format=png --concurrency=8 \
  --is-production=false
```
