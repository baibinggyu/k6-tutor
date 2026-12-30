# 05-重复提交与幂等性 · 视频生产记录

## 交付物

- 成品视频：[05-重复提交与幂等性.mp4](05-重复提交与幂等性.mp4)
- 口播文案：[05-script.txt](05-script.txt)
- 定稿配音：[05-audio.mp3](05-audio.mp3)
- 校对后字幕：[05-subtitles.srt](05-subtitles.srt)
- 原始转写：`transcript/`
- 真实截图：`screenshots/`
- 原始日志：[api-sequence.txt](runtime-logs/api-sequence.txt), [exercise-exit.txt](runtime-logs/exercise-exit.txt), [exercise-k6.txt](runtime-logs/exercise-k6.txt), [exercise-report.txt](runtime-logs/exercise-report.txt), [pass-exit.txt](runtime-logs/pass-exit.txt), [pass-k6.txt](runtime-logs/pass-k6.txt), [server-exercise.log](runtime-logs/server-exercise.log), [server-pass.log](runtime-logs/server-pass.log)

## 视频结构

- 左侧显示本章真实代码并按当前执行行高亮；长文件只显示包含当前行的连续代码窗口，并标注行号范围。
- 右侧用步骤导轨、概念卡、公式求值和真实终端截图逐步推进。
- 共 12 个步骤；首轮正常场景与隔离副本练习场景都有真实终端证据。
- 重点解释：幂等键、`Idempotency-Key`、首次 201、同键同参重试 200 复用原单、同键不同参数 409、`http.expectedStatuses`、订单总数与顺序重试尚未覆盖的同键并发竞争。

## 成品规格

| 项目 | 值 |
| --- | --- |
| 画面 | 2560×1440，30 fps，H.264 |
| 音频 | AAC，48 kHz，双声道 |
| 容器时长 | `173.205` 秒 |
| 文件大小 | `32,284,831` 字节 |
| 字幕 | 52 条，白底圆角字幕卡 |
| 渲染质量 | PNG 无损抓帧，CRF 14，`yuv420p`，AAC 320 kbps |
| 成品 SHA-256 | `5751ef31cb8e13373d123166ff1a92d58483029e237b5e3f7ab9428d1cd63567` |
| 配音 | MiniMax `speech-2.6-hd` / `Chinese (Mandarin)_Gentleman` / speed 0.96 |
| 配音时长 | `172.836` 秒 |

## 真实运行取证

- Run 1：3 个 VU 共享 9 次迭代；setup 1 次登录 + 27 个订单请求 = 28 个 HTTP 请求；27 项检查全部通过；`http_req_failed 0%`，订单总数 9，退出码 0。
- 真实幂等序列：同键同参首次 201 → 重试 200 返回同一 id → 同键不同数量 409 conflict。
- 练习副本把重试改为新键后：每次迭代创建两单，订单总数 18；`checks 66.66%`、`http_req_failed 32.14%`、阈值失败、退出码 99。
- 视频总结明确指出：本章请求是顺序执行，尚未覆盖同一幂等键真正并发到达时的竞争条件。

## 截图与哈希

- [idempotency-sequence.png](screenshots/idempotency-sequence.png)（真实 201 → 200 → 409 序列）：`464da75af05579af61fa6867667e7a436b51299a2ac98b1a72d614934ea9ee47`
- [pass-k6.png](screenshots/pass-k6.png)（Run 1 与 orders: 9）：`dde2bb395513fc40fc8b88ff4809dd04c90a399f5726569e0c11cde7d7f7b5b3`
- [exercise-k6.png](screenshots/exercise-k6.png)（换新键后的失败结果与 orders: 18）：`ad33297f4fbc8e2f47002b4c6c7557f2bfafed6eab798cad9b7b5a11a5a2aea6`

## Remotion

- 工程：`videos/remotion/`
- Composition ID：`Lesson05Idempotency`
- 入口：`src/Lesson05Trace.tsx`
- 场景：`src/scenes/Lesson05Scenes.tsx`
- 共用调试外壳：`src/components/TraceShell.tsx`
- 章节代码快照：`src/scenes/chapterCode.ts`

## 复现命令

```bash
python3 voice-samples/synthesize_minimax.py \
  --text-file 'videos/05-重复提交与幂等性/05-script.txt' \
  --out 'videos/05-重复提交与幂等性/05-audio.mp3'

/path/to/Qwen3-ASR/.venv/bin/python \
  /path/to/Qwen3-ASR/transcribe.py \
  'videos/05-重复提交与幂等性/05-audio.mp3' \
  -o 'videos/05-重复提交与幂等性/transcript' \
  -f srt,json,md,txt,tsv -m 1.7b -l zh --overwrite --quiet

cd videos/remotion
npx remotion render Lesson05Idempotency \
  '../05-重复提交与幂等性/05-重复提交与幂等性.mp4' \
  --codec=h264 --crf=14 --pixel-format=yuv420p --color-space=bt709 \
  --audio-codec=aac --audio-bitrate=320k \
  --scale=1.3333333333333333 --image-format=png --concurrency=8 \
  --is-production=false
```
