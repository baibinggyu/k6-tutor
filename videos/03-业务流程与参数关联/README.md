# 03-业务流程与参数关联 · 视频生产记录

## 交付物

- 成品视频：[03-业务流程与参数关联.mp4](03-业务流程与参数关联.mp4)
- 口播文案：[03-script.txt](03-script.txt)
- 定稿配音：[03-audio.mp3](03-audio.mp3)
- 校对后字幕：[03-subtitles.srt](03-subtitles.srt)
- 原始转写：`transcript/`
- 真实截图：`screenshots/`
- 原始日志：[api-sequence.txt](runtime-logs/api-sequence.txt), [exercise-exit.txt](runtime-logs/exercise-exit.txt), [exercise-k6.txt](runtime-logs/exercise-k6.txt), [pass-exit.txt](runtime-logs/pass-exit.txt), [pass-k6.txt](runtime-logs/pass-k6.txt), [server-exercise.log](runtime-logs/server-exercise.log), [server-pass.log](runtime-logs/server-pass.log)

## 视频结构

- 左侧显示本章真实代码并按当前执行行高亮；长文件只显示包含当前行的连续代码窗口，并标注行号范围。
- 右侧用步骤导轨、概念卡、公式求值和真实终端截图逐步推进。
- 共 12 个步骤；首轮正常场景与隔离副本练习场景都有真实终端证据。
- 重点解释：`group()`、跨请求参数关联、`if (!check(...)) return` 早退保护、`tags.name` 固定指标名称、`responseCallback` / `http.expectedStatuses`。

## 成品规格

| 项目 | 值 |
| --- | --- |
| 画面 | 2560×1440，30 fps，H.264 |
| 音频 | AAC，48 kHz，双声道 |
| 容器时长 | `173.419` 秒 |
| 文件大小 | `31,295,158` 字节 |
| 字幕 | 48 条，白底圆角字幕卡 |
| 渲染质量 | PNG 无损抓帧，CRF 14，`yuv420p`，AAC 320 kbps |
| 成品 SHA-256 | `023ef49b3ceb785cd7a9cb4be954b3c690c21a6e2a9053451165be6ab52d70d2` |
| 配音 | MiniMax `speech-2.6-hd` / `Chinese (Mandarin)_Gentleman` / speed 0.96 |
| 配音时长 | `173.052` 秒 |

## 真实运行取证

- Run 1：2 个 VU 共享 6 次迭代；每轮 4 请求、5 检查，共 24 请求、30 检查；`checks 100%`、`http_req_failed 0%`、退出码 0。
- 真实 API 链路：`GET /products/book` 返回 200；`POST /orders` 返回 id `1` 与 `totalCents 5800`；随后 `GET /orders/1` 返回同一订单。
- 练习副本删除无效订单的 `responseCallback` 后：业务 checks 仍为 100%，但 6 个预期外 400 计入 HTTP 失败，`http_req_failed 25%`、阈值失败、退出码 99。

## 截图与哈希

- [api-flow.png](screenshots/api-flow.png)（真实 GET → POST → GET 链路）：`cf31774b70af91978345fc98bb4dfe99d20104066fc98a27422336f2107d342d`
- [pass-k6.png](screenshots/pass-k6.png)（Run 1 k6）：`8cade31fa1ef0b4a30f8472ad96a9d384a16c7af1895c04401340d5b65596404`
- [exercise-k6.png](screenshots/exercise-k6.png)（去掉 expected 400 后的失败结果）：`b4e7e563c440ef0c048016a674f92e7f251a4f8c83e7f4415d93d07d24b639f3`

## Remotion

- 工程：`videos/remotion/`
- Composition ID：`Lesson03FlowCorrelation`
- 入口：`src/Lesson03Trace.tsx`
- 场景：`src/scenes/Lesson03Scenes.tsx`
- 共用调试外壳：`src/components/TraceShell.tsx`
- 章节代码快照：`src/scenes/chapterCode.ts`

## 复现命令

```bash
python3 voice-samples/synthesize_minimax.py \
  --text-file 'videos/03-业务流程与参数关联/03-script.txt' \
  --out 'videos/03-业务流程与参数关联/03-audio.mp3'

/path/to/Qwen3-ASR/.venv/bin/python \
  /path/to/Qwen3-ASR/transcribe.py \
  'videos/03-业务流程与参数关联/03-audio.mp3' \
  -o 'videos/03-业务流程与参数关联/transcript' \
  -f srt,json,md,txt,tsv -m 1.7b -l zh --overwrite --quiet

cd videos/remotion
npx remotion render Lesson03FlowCorrelation \
  '../03-业务流程与参数关联/03-业务流程与参数关联.mp4' \
  --codec=h264 --crf=14 --pixel-format=yuv420p --color-space=bt709 \
  --audio-codec=aac --audio-bitrate=320k \
  --scale=1.3333333333333333 --image-format=png --concurrency=8 \
  --is-production=false
```
