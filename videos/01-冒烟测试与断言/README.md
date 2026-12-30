# 01-冒烟测试与断言 · 调试跟踪与概念讲解视频

## 交付物

- 成品视频：[01-冒烟测试与断言.mp4](01-冒烟测试与断言.mp4)
- 口播文案：[01-script.txt](01-script.txt)
- 定稿配音：[01-audio.mp3](01-audio.mp3)
- 校对后字幕：[01-subtitles.srt](01-subtitles.srt)
- Qwen3-ASR 原始转写：[transcript/01-audio.srt](transcript/01-audio.srt)、[transcript/01-audio.json](transcript/01-audio.json)、[transcript/01-audio.md](transcript/01-audio.md)
- 真实运行截图：[screenshots/curl-response.png](screenshots/curl-response.png)、[screenshots/run1-k6-output.png](screenshots/run1-k6-output.png)、[screenshots/run2-k6-output.png](screenshots/run2-k6-output.png)
- 真实原始日志：[runtime-logs/run1-k6.txt](runtime-logs/run1-k6.txt)、[runtime-logs/run2-k6.txt](runtime-logs/run2-k6.txt)、[runtime-logs/curl-response.txt](runtime-logs/curl-response.txt)

## 视频结构

本版采用**左侧代码、右侧调试效果**的调试跟踪布局，并在首次出现时解释 k6 函数与软件测试概念：

- 左侧固定显示本章真实的 `data.json` 与 `main.js`，当前执行行用色条高亮。
- 右侧按步骤显示运行效果：数据读取、`data` 对象、`options`、HTTP 请求与响应、两条 check 的表达式求值、阈值状态和退出码。
- 请求与 k6 汇总直接使用真实运行截图；不再使用移动小球动画。
- 共 12 个连续步骤：调试视角与概念路线 → `data.json` 与数据驱动 → `open` / `JSON.parse` → `options` 中的 VU、迭代和 thresholds → `http.get` 与冒烟测试 → 第一条 check → 业务断言、`checks` 与 Run 1 结果 → 修改期望值做对照 → Run 2 请求与 `http_req_failed` → Run 2 Check 1 与 `check` 行为 → Check 2 失败与退出码 99 → 概念回顾与恢复。
- 明确解释的概念：数据驱动、VU、iterations、thresholds、`http.get`、冒烟测试、`check()`、业务断言、`checks`、`http_req_failed`、退出码 99。
- Run 1：`http_req_failed = 0%`、`checks = 100%`、threshold PASS、exit code `0`。
- Run 2：服务仍返回 200、`http_req_failed = 0%`，但价格断言失败，`checks = 50%`、threshold FAIL、exit code `99`；画面明确说明 99 表示阈值失败，不是脚本语法错误。

## 成品规格

| 项目 | 值 |
| --- | --- |
| 画面 | 2560×1440，30 fps，H.264 |
| 音频 | AAC，48 kHz，双声道 |
| 容器时长 | `200.981` 秒 |
| 文件大小 | `35,073,716` 字节 |
| 视觉主题 | 白色主题，蓝色当前执行，绿色通过，红色失败 |
| 字幕 | 61 条，白底圆角字幕卡 |
| 渲染质量 | PNG 无损抓帧，CRF 14，`yuv420p`，AAC 320 kbps |
| 成品 SHA-256 | `7a28b2e2977723500d16110fce281e45f1a5b2cf9e8aa6411ad1de5f6da99e73` |

## 真实运行取证

视频中的 HTTP 与 k6 结果不是合成指标，来自本章实际运行：

1. 用本章 Go 源码构建并启动本地服务。
2. 执行 `curl -i http://127.0.0.1:8080/products/book`，记录真实 `200 OK` 与 `{"id":"book","priceCents":2900}`。
3. 在项目原始 `data.json`（期望 `2900`）下执行 `k6 run main.js`：退出码 `0`，`checks_succeeded 100.00%`，`http_req_failed 0.00%`。
4. 在隔离副本中把期望价改为 `3000`，执行 `k6 run main.js`：退出码 `99`，`checks_succeeded 50.00%`，`http_req_failed 0.00%`，终端输出 `thresholds on metrics 'checks' have been crossed`。
5. 将真实日志中的关键行原样截取为终端证据截图，嵌入 Remotion 的请求、Run 1、Run 2 与总结场景；完整原始日志保存在 `runtime-logs/`。

截图文件 SHA-256：

- `curl-response.png`：`4b3ef76b54e5ffca2eaee1f5bc416cb8e87c109b286202149edecc02fe84b7c9`
- `run1-k6-output.png`：`520f8709a2e98c1a38f767f41924b7b2f7cd5338952b947a627f7197b532419c`
- `run2-k6-output.png`：`ba4f7211bdcafc51a89bff110f1bff828e0c2311c720c8e09eaea09b3ae4c1cc`

## 配音配置

- 模型：MiniMax `speech-2.6-hd`
- Voice ID：`Chinese (Mandarin)_Gentleman`（温润男声）
- 语速：`0.96`
- 音量：`1.0`
- 音高：`0`
- 语言增强：`Chinese`
- 输出：32 kHz、128 kbps、单声道 MP3

文案共 `1,211` 字符，生成音频时长 `199.692` 秒。Key 只从 `MINIMAX_API_KEY` 和 `MINIMAX_BASE_URL` 环境变量读取。

## 转写与字幕校对

先由本机 Qwen3-ASR 1.7B 转写并生成词级时间戳，原始结果保存在 `transcript/`。ASR 会把 `JSON.parse`、`r.json`、`priceCents`、`http_req_failed` 等标识符误写，因此最终使用 `01-subtitles.srt`：

- 保留 ASR 词级时间与语速；
- 校对 `data.json`、`main.js`、`options`、`vus`、`iterations`、`thresholds`、`http.get`、`open`、`JSON.parse`、`productId`、`priceCents`、`r.status`、`r.json`、`res`、`checks`、`http_req_failed` 等标识符；
- 数字统一显示为 `200`、`2900`、`3000`、`50%`、`99`；
- 合并句中误切，保证每条字幕适合 2560×1440 画面阅读。

## Remotion 实现

项目位于 `videos/remotion/`，本章 Composition ID 为 `Lesson01SmokeTest`。

- 入口：`src/Lesson01SmokeTest.tsx`
- 调试场景：`src/scenes/Lesson01Scenes.tsx`
- 白色主题、进度条和字幕卡：`src/components/Shared.tsx`
- 配色与字体：`src/theme.ts`
- 字幕与音频静态资源：`public/01/captions.srt`、`public/01/audio.mp3`

音频由 `@remotion/media` 的 `<Audio>` 播放，字幕由 `@remotion/captions` 的 `parseSrt()` 解析。12 个场景通过 `Track` / `Sequence` 按旁白时间精确切换。

## 重新生成

在项目根目录生成配音：

```bash
python3 voice-samples/synthesize_minimax.py \
  --text-file 'videos/01-冒烟测试与断言/01-script.txt' \
  --out 'videos/01-冒烟测试与断言/01-audio.mp3'
```

在本机转写：

```bash
/path/to/Qwen3-ASR/.venv/bin/python \
  /path/to/Qwen3-ASR/transcribe.py \
  'videos/01-冒烟测试与断言/01-audio.mp3' \
  -o 'videos/01-冒烟测试与断言/transcript' \
  -f srt,json,md,txt,tsv -m 1.7b -l zh --overwrite --quiet
```

复制音频与校对后的 SRT 到 Remotion 静态资源目录后，重新渲染：

```bash
cd videos/remotion
npx remotion render Lesson01SmokeTest \
  '../01-冒烟测试与断言/01-冒烟测试与断言.mp4' \
  --codec=h264 --crf=14 --pixel-format=yuv420p --color-space=bt709 \
  --audio-codec=aac --audio-bitrate=320k \
  --scale=1.3333333333333333 --image-format=png --concurrency=8 \
  --is-production=false
```

预览：

```bash
cd videos/remotion
npx remotion studio
```
