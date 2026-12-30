# 08-混合业务与分接口指标 · 视频生产记录

## 交付物

- 成品视频：[08-混合业务与分接口指标.mp4](08-混合业务与分接口指标.mp4)
- 口播文案：[08-script.txt](08-script.txt)
- 定稿配音：[08-audio.mp3](08-audio.mp3)
- 校对后字幕：[08-subtitles.srt](08-subtitles.srt)
- 原始转写：`transcript/`
- 真实截图：`screenshots/`
- 原始运行证据：[`baseline`](runtime-logs/baseline/), [`op_tags`](runtime-logs/op_tags/)

## 视频结构

- 白色主题，左侧真实脚本按执行行高亮；右侧使用步骤导轨、概念卡、公式解释和真实终端截图。
- 共 6 个步骤；不使用移动小球表示方向。
- 按 4:1 占比拆分 `catalog` 与 `checkout`，解释一次结账包含两个 HTTP 请求及一次 `setup` 登录。
- 解释 `Trend checkout_ms`、`Rate checkout_ok` 与分场景门槛。
- 嵌入真实基线报告；再给 `create` / `read` 请求增加固定路由与 `op` 标签，并分别设置 p95 门槛。
- 总结 `scenario`、`name`、`op` 三层标签如何让失败可定位。
- 首次出现的 k6 API 与测试概念：按比例配置 `scenarios`、`setup()`、`Trend`、`Rate`、自定义指标、`tags`、固定路由 `name`、`op`、`http.expectedStatuses()`。

## 成品规格

| 项目 | 值 |
| --- | --- |
| 画面 | 2560×1440，30 fps，`h264` |
| 音频 | `aac`，48000 Hz，双声道 |
| 容器时长 | `144.683` 秒 |
| 文件大小 | `22,564,531` 字节 |
| 字幕 | 41 条，白底圆角字幕卡 |
| 渲染质量 | PNG 无损抓帧，CRF 14，`yuv420p`，AAC 320 kbps |
| 成品 SHA-256 | `afd0308e80094ad047e61541b9aed8ea24bd2cc07f7082bc203f2d311bba5040` |
| 配音 | MiniMax `speech-2.6-hd` / `Chinese (Mandarin)_Gentleman`（温润男声）/ speed `0.96` |
| 语音参数 | `language_boost: Chinese`，`vol: 1.0`，`pitch: 0`，32 kHz，128 kbps，单声道 MP3 |
| 配音时长 | `144.252` 秒 |
| 配音 SHA-256 | `3f7f67bf1dfd7e4b60ef7b7e3d902ac99a83fae8fc39176714d1c8f2b77858d5` |

## 配音、转写与字幕

- 定稿配音由 `voice-samples/synthesize_minimax.py` 调用 MiniMax 同步 T2A v2 生成，凭据只从环境变量读取。
- 本机 Qwen3-ASR 1.7B + ForcedAligner 的原始 SRT / JSON / Markdown / TXT / TSV 全部保留在 `transcript/`。
- `08-subtitles.srt` 在原始词级时间基础上校对技术标识符、数字、百分数、退出码与断句；原始转写未被覆盖。

## 真实运行取证

`run.mjs` 启动带会话与订单接口的 Go 服务，通过 `/_stats` 获取订单计数，执行两份 k6 脚本并记录 stdout/stderr、summary、server 采样与退出码；练习在隔离副本完成。

- Run 1（`runtime-logs/baseline/`）：catalog 81 次、checkout 21 次、HTTP 请求 124 个、真实订单 21 张；`dropped_iterations 0`；失败 0%；`checkout_ok 100%`；`checkout_ms p95=2ms`；退出码 0。
- Run 2（`runtime-logs/op_tags/`）：在隔离副本为 create/read 增加 `name` 与 `op` 标签及两条 p95<250ms 门槛；`op=create p95=0.668ms`、`op=read p95=0.280ms`；订单 21；退出码 0。
- 数值校对：基线 `summary.json` 与真实截图均为 `checkout_ms p95=2ms`；文案、口播和字幕已按真实结果统一修正为 2ms，并用同一 MiniMax 温润男声参数重新生成、转写与渲染。

## 截图与哈希

- [baseline-report.png](screenshots/baseline-report.png)（Run 1 混合业务真实报告（checkout_ms p95=2.00ms））：`f7582e9ef45ab6195187f20bc3faa51d9d88647d28e0189dbeb240c134e709fb`
- [op-tags-report.png](screenshots/op-tags-report.png)（Run 2 op 标签真实报告（create/read p95））：`96712e3b3216d79140cb2ea1ff5bffa5e397387b5536a80f862951d716c9ec65`

## Remotion

- 工程：`videos/remotion/`
- Composition ID：`Lesson08MixedWorkload`（4340 帧；源 Composition 1920×1080 / 30 fps，导出按 1.333× 渲染为 2560×1440）
- 入口：`src/Lessons0614.tsx`
- 场景：`src/scenes/lessons0614.ts`
- 调试外壳：`src/components/LessonDeck.tsx`、`src/components/TraceShell.tsx`
- 章节代码快照：`src/scenes/chapterCode0614.ts`

## 复现命令

```bash
python3 voice-samples/synthesize_minimax.py \
  --text-file 'videos/08-混合业务与分接口指标/08-script.txt' \
  --out 'videos/08-混合业务与分接口指标/08-audio.mp3'

/path/to/Qwen3-ASR/.venv/bin/python \
  /path/to/Qwen3-ASR/transcribe.py \
  'videos/08-混合业务与分接口指标/08-audio.mp3' \
  -o 'videos/08-混合业务与分接口指标/transcript' \
  -f srt,json,md,txt,tsv \
  -m 1.7b -l zh \
  --context 'k6, constant-arrival-rate, catalog, checkout, setup, Trend, checkout_ms, Rate, checkout_ok, thresholds, http_req_failed, dropped_iterations, tags, op, create, read, p95, K 六' \
  --overwrite --quiet

cd videos/remotion
npx remotion render Lesson08MixedWorkload \
  '../08-混合业务与分接口指标/08-混合业务与分接口指标.mp4' \
  --codec=h264 --crf=14 --pixel-format=yuv420p --color-space=bt709 \
  --audio-codec=aac --audio-bitrate=320k \
  --scale=1.3333333333333333 --image-format=png --concurrency=8 \
  --is-production=false
```
