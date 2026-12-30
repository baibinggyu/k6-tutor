# 讲解视频配音规范

本文件是 `k6-tutor` 全部章节讲解视频的配音基线。已选定 **MiniMax 温润男声**，后续章节沿用同一模型、音色和语音参数。

## 1. 定稿方案

| 项目 | 定稿值 |
| --- | --- |
| 服务 | MiniMax 同步语音合成 T2A v2 |
| 接口 | `$MINIMAX_BASE_URL`，本次为 `https://api.minimaxi.com/v1/t2a_v2` |
| 模型 | `speech-2.6-hd` |
| Voice ID | `Chinese (Mandarin)_Gentleman` |
| 音色展示名 | 温润男声 |
| 鉴权 | 请求头 `Authorization: Bearer $MINIMAX_API_KEY` |
| 语言增强 | `language_boost: "Chinese"` |
| 语速 | `speed: 0.96` |
| 音量 | `vol: 1.0` |
| 音高 | `pitch: 0` |
| 流式输出 | `stream: false` |
| 音频格式 | MP3，32,000 Hz，128,000 bit/s，单声道 |

定稿试听文件：[minimax-hd/01-温润男声-Gentleman.mp3](minimax-hd/01-温润男声-Gentleman.mp3)

定稿试听文件校验值：

- 时长：`15.812813` 秒
- 文件大小：`255732` 字节
- SHA-256：`355eddd21293853f94490b8157267a3776fad5f8182f54bde4c0945b92c6d990`

> SHA-256 对应当时生成的这份 MP3，用于确认文件是否被替换。MiniMax 对同一请求不承诺逐字节或时长完全一致：2026-12-30 用复现脚本重跑同一请求，得到 `14.617469` 秒、`236724` 字节、SHA-256 `34fb672d516e570e1a04cf820dd5ca7315dae936715c91c0ca2d87fcad258edc`。因此本 README 保证可复现定稿的模型、音色、试听稿、参数和音频规格；若要求音频逐字节一致，应直接归档并使用定稿 MP3。

## 2. 定稿试听稿

下面文本按实际请求原样保留，包括 `K` 与 `六` 之间的空格：

```text
大家好，欢迎学习 K 六接口与性能测试。我们先从一个冒烟测试开始，再一步步掌握参数关联、并发负载、容量评估和故障定位，最后用真实运行结果解释每一个结论。
```

后续编写章节旁白时，将容易读错的 `k6` 写成 `K 六`，并将其他数字、缩写改写为希望旁白实际读出的中文形式。

## 3. 精确请求体

定稿试听使用的请求体如下。脚本 `synthesize_minimax.py` 生成的请求体与此一致：

```json
{
  "model": "speech-2.6-hd",
  "text": "大家好，欢迎学习 K 六接口与性能测试。我们先从一个冒烟测试开始，再一步步掌握参数关联、并发负载、容量评估和故障定位，最后用真实运行结果解释每一个结论。",
  "stream": false,
  "language_boost": "Chinese",
  "voice_setting": {
    "voice_id": "Chinese (Mandarin)_Gentleman",
    "speed": 0.96,
    "vol": 1.0,
    "pitch": 0
  },
  "audio_setting": {
    "sample_rate": 32000,
    "bitrate": 128000,
    "format": "mp3",
    "channel": 1
  }
}
```

MiniMax 的响应把音频放在 `data.audio` 中，内容为十六进制字符串。复现脚本先检查 `base_resp.status_code == 0`，再把十六进制字符串解码并写入 MP3 文件。

## 4. 复现方法

### 环境变量

凭据只放在环境变量中，不要写入 README、脚本或版本库：

```bash
export MINIMAX_API_KEY='你的 MiniMax API Key'
export MINIMAX_BASE_URL='https://api.minimaxi.com/v1/t2a_v2'
```

### 一键复现定稿试听

在项目根目录执行：

```bash
python3 voice-samples/synthesize_minimax.py
```

脚本只使用 Python 标准库，不需要安装依赖。默认读取上面的定稿试听稿，并以定稿参数调用 MiniMax，输出到：

```text
voice-samples/minimax-hd/reproduced-gentleman.mp3
```

默认使用新文件名，避免覆盖已归档的定稿试听文件。可先检查将发送的请求，不产生合成调用：

```bash
python3 voice-samples/synthesize_minimax.py --dry-run
```

### 为某一章生成旁白

先把该章旁白保存为 UTF-8 文本，再执行：

```bash
python3 voice-samples/synthesize_minimax.py \
  --text-file path/to/chapter-script.txt \
  --out path/to/chapter-narration.mp3
```

`T2A v2` 单次请求文本须少于 10,000 字符；本项目每个章节的旁白应在单个请求内完成。脚本默认模型、音色、语速和音频规格就是本文件的定稿值，因此不需要为每章重复传递这些参数。

## 5. 复现后检查

检查格式、采样率、声道与时长：

```bash
ffprobe -v error \
  -show_entries format=duration,size,bit_rate \
  -show_entries stream=codec_name,sample_rate,channels,bit_rate \
  -of json \
  voice-samples/minimax-hd/reproduced-gentleman.mp3
```

检查音频能否完整解码：

```bash
ffmpeg -v error -i voice-samples/minimax-hd/reproduced-gentleman.mp3 -f null -
```

预期音频流为 `mp3`、`32000` Hz、单声道、`128000` bit/s。定稿试听时长约为 `15.8` 秒；同配置重生成可能产生措辞相同、但节奏和时长略有差异的音频，上述复测为 `14.6` 秒。

## 6. 试听文件说明

- `minimax-hd/01-温润男声-Gentleman.mp3`：**定稿选择**，后续视频统一使用该音色。
- `minimax-hd/02` 至 `06`：同模型的其他候选声线，仅用于试听对比，不是正式配音。
- 仓库中其他试听目录和文件：早期筛选记录，均未采用。
