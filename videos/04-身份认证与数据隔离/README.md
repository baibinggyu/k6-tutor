# 04-身份认证与数据隔离 · 视频生产记录

## 交付物

- 成品视频：[04-身份认证与数据隔离.mp4](04-身份认证与数据隔离.mp4)
- 口播文案：[04-script.txt](04-script.txt)
- 定稿配音：[04-audio.mp3](04-audio.mp3)
- 校对后字幕：[04-subtitles.srt](04-subtitles.srt)
- 原始转写：`transcript/`
- 真实截图：`screenshots/`
- 原始日志：[api-sequence.txt](runtime-logs/api-sequence.txt), [exercise-api-sequence.txt](runtime-logs/exercise-api-sequence.txt), [exercise-exit.txt](runtime-logs/exercise-exit.txt), [exercise-k6.txt](runtime-logs/exercise-k6.txt), [pass-exit.txt](runtime-logs/pass-exit.txt), [pass-k6.txt](runtime-logs/pass-k6.txt), [server-exercise.log](runtime-logs/server-exercise.log), [server-pass.log](runtime-logs/server-pass.log)

## 视频结构

- 左侧显示本章真实代码并按当前执行行高亮；长文件只显示包含当前行的连续代码窗口，并标注行号范围。
- 右侧用步骤导轨、概念卡、公式求值和真实终端截图逐步推进。
- 共 13 个步骤；首轮正常场景与隔离副本练习场景都有真实终端证据。
- 重点解释：`setup()` 生命周期、`X-Demo-User` 本地模拟登录、Bearer token、401 未认证、404 跨账户合同、`http.expectedStatuses` 与拒绝响应字段泄露检查。

## 成品规格

| 项目 | 值 |
| --- | --- |
| 画面 | 2560×1440，30 fps，H.264 |
| 音频 | AAC，48 kHz，双声道 |
| 容器时长 | `164.416` 秒 |
| 文件大小 | `31,231,728` 字节 |
| 字幕 | 45 条，白底圆角字幕卡 |
| 渲染质量 | PNG 无损抓帧，CRF 14，`yuv420p`，AAC 320 kbps |
| 成品 SHA-256 | `9ec47c3be3fe77a8eacd3fe8b3072fe51c0157bfc9e949476b62597637170f6b` |
| 配音 | MiniMax `speech-2.6-hd` / `Chinese (Mandarin)_Gentleman` / speed 0.96 |
| 配音时长 | `164.052` 秒 |

## 真实运行取证

- Run 1：setup 登录 alice 与 bob 各一次；默认函数包含 4 次业务请求，共 6 个 HTTP 请求；4 项隔离检查全部通过，`http_req_failed 0%`、退出码 0。
- 真实接口矩阵：alice 创建 201；alice 读取 200；bob 读取 404 且无 id；匿名读取 401。
- 练习副本交换 alice / bob 角色，并给 404 与 401 增加 `totalCents === undefined` 检查；4 项检查仍为 100%，拒绝响应不泄露 id 或金额，令牌未写入日志或截图。

## 截图与哈希

- [auth-matrix.png](screenshots/auth-matrix.png)（真实身份隔离矩阵）：`51b2491d2b705888241db2612e653a61f12798f0524eb080029696d916c7c3f0`
- [pass-k6.png](screenshots/pass-k6.png)（Run 1 k6）：`f10c67f524084205d12e8bd70c6f1ad1a692b4d1dd5a73c4b52fb02bafaccfdc`
- [exercise-evidence.png](screenshots/exercise-evidence.png)（角色互换、泄露检查与真实运行结果）：`ea55d18f36ffba410b6345aec66e3672b6377f1f4707e982b2d8338c9f850897`

## Remotion

- 工程：`videos/remotion/`
- Composition ID：`Lesson04AuthIsolation`
- 入口：`src/Lesson04Trace.tsx`
- 场景：`src/scenes/Lesson04Scenes.tsx`
- 共用调试外壳：`src/components/TraceShell.tsx`
- 章节代码快照：`src/scenes/chapterCode.ts`

## 复现命令

```bash
python3 voice-samples/synthesize_minimax.py \
  --text-file 'videos/04-身份认证与数据隔离/04-script.txt' \
  --out 'videos/04-身份认证与数据隔离/04-audio.mp3'

/path/to/Qwen3-ASR/.venv/bin/python \
  /path/to/Qwen3-ASR/transcribe.py \
  'videos/04-身份认证与数据隔离/04-audio.mp3' \
  -o 'videos/04-身份认证与数据隔离/transcript' \
  -f srt,json,md,txt,tsv -m 1.7b -l zh --overwrite --quiet

cd videos/remotion
npx remotion render Lesson04AuthIsolation \
  '../04-身份认证与数据隔离/04-身份认证与数据隔离.mp4' \
  --codec=h264 --crf=14 --pixel-format=yuv420p --color-space=bt709 \
  --audio-codec=aac --audio-bitrate=320k \
  --scale=1.3333333333333333 --image-format=png --concurrency=8 \
  --is-production=false
```
