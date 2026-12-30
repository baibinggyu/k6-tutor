# 02-数据驱动与边界值 · 视频生产记录

## 交付物

- 成品视频：[02-数据驱动与边界值.mp4](02-数据驱动与边界值.mp4)
- 口播文案：[02-script.txt](02-script.txt)
- 定稿配音：[02-audio.mp3](02-audio.mp3)
- 校对后字幕：[02-subtitles.srt](02-subtitles.srt)
- 原始转写：`transcript/`
- 真实截图：`screenshots/`
- 原始日志：[api-sequence.txt](runtime-logs/api-sequence.txt), [exercise-exit.txt](runtime-logs/exercise-exit.txt), [exercise-k6.txt](runtime-logs/exercise-k6.txt), [exercise-report.txt](runtime-logs/exercise-report.txt), [pass-exit.txt](runtime-logs/pass-exit.txt), [pass-k6.txt](runtime-logs/pass-k6.txt), [server-exercise.log](runtime-logs/server-exercise.log), [server-pass.log](runtime-logs/server-pass.log)

## 视频结构

- 左侧显示本章真实代码并按当前执行行高亮；长文件只显示包含当前行的连续代码窗口，并标注行号范围。
- 右侧用步骤导轨、概念卡、公式求值和真实终端截图逐步推进。
- 共 10 个步骤；首轮正常场景与隔离副本练习场景都有真实终端证据。
- 重点解释：数据驱动、边界值分析、`SharedArray`、`exec.scenario.iterationInTest`、`http.expectedStatuses`、动态 check 名称与订单总数。

## 成品规格

| 项目 | 值 |
| --- | --- |
| 画面 | 2560×1440，30 fps，H.264 |
| 音频 | AAC，48 kHz，双声道 |
| 容器时长 | `162.752` 秒 |
| 文件大小 | `26,804,906` 字节 |
| 字幕 | 38 条，白底圆角字幕卡 |
| 渲染质量 | PNG 无损抓帧，CRF 14，`yuv420p`，AAC 320 kbps |
| 成品 SHA-256 | `284c2070465e48027788d9f5ded8c1b2a52d34cc7d3c1b974d09a9905f26876c` |
| 配音 | MiniMax `speech-2.6-hd` / `Chinese (Mandarin)_Gentleman` / speed 0.96 |
| 配音时长 | `162.396` 秒 |

## 真实运行取证

- Run 1：2 个 VU 共享 7 次迭代；2 条合法数据创建成功，5 条非法数据按预期拒绝；`checks 100%`、`http_req_failed 0%`、订单总数 2、退出码 0。
- 练习副本新增 `2 / 9 / -1 / true` 四行：共 11 条用例，`checks 100%`、`http_req_failed 0%`、订单总数 4、退出码 0。
- 实际 `curl`：数量 1 返回 `201 {"id":"1","totalCents":2900}`；数量 0 返回 `400 {"error":"invalid order"}`。

## 截图与哈希

- [api-response.png](screenshots/api-response.png)（REAL API RESPONSE）：`5f36de9f3616d9f5798d9fa1deca639358fdb9e492abf7ea10b66300a6fa7e46`
- [pass-k6.png](screenshots/pass-k6.png)（Run 1 k6）：`cea9a16d53a1addd5d6d0119bf1a13205b908ff4894a2a3ec00a114935ec132d`
- [exercise-k6.png](screenshots/exercise-k6.png)（练习 11 条用例与 orders: 4）：`9ca542df9dd77df8d749839d7af864a8d7c55c33c9611d148d508c9e4abe39c8`

## Remotion

- 工程：`videos/remotion/`
- Composition ID：`Lesson02DataBoundary`
- 入口：`src/Lesson02Trace.tsx`
- 场景：`src/scenes/Lesson02Scenes.tsx`
- 共用调试外壳：`src/components/TraceShell.tsx`
- 章节代码快照：`src/scenes/chapterCode.ts`

## 复现命令

```bash
python3 voice-samples/synthesize_minimax.py \
  --text-file 'videos/02-数据驱动与边界值/02-script.txt' \
  --out 'videos/02-数据驱动与边界值/02-audio.mp3'

/path/to/Qwen3-ASR/.venv/bin/python \
  /path/to/Qwen3-ASR/transcribe.py \
  'videos/02-数据驱动与边界值/02-audio.mp3' \
  -o 'videos/02-数据驱动与边界值/transcript' \
  -f srt,json,md,txt,tsv -m 1.7b -l zh --overwrite --quiet

cd videos/remotion
npx remotion render Lesson02DataBoundary \
  '../02-数据驱动与边界值/02-数据驱动与边界值.mp4' \
  --codec=h264 --crf=14 --pixel-format=yuv420p --color-space=bt709 \
  --audio-codec=aac --audio-bitrate=320k \
  --scale=1.3333333333333333 --image-format=png --concurrency=8 \
  --is-production=false
```
