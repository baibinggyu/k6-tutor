#!/usr/bin/env python3
"""Reproduce the approved MiniMax narration for k6-tutor videos."""

from __future__ import annotations

import argparse
import json
import os
import sys
import urllib.error
import urllib.request
from pathlib import Path

DEFAULT_BASE_URL = "https://api.minimaxi.com/v1/t2a_v2"
DEFAULT_MODEL = "speech-2.6-hd"
DEFAULT_VOICE_ID = "Chinese (Mandarin)_Gentleman"
DEFAULT_TEXT = (
    "大家好，欢迎学习 K 六接口与性能测试。"
    "我们先从一个冒烟测试开始，再一步步掌握参数关联、并发负载、"
    "容量评估和故障定位，最后用真实运行结果解释每一个结论。"
)
DEFAULT_OUTPUT = Path("voice-samples/minimax-hd/reproduced-gentleman.mp3")


def build_payload(text: str, *, model: str, voice_id: str, speed: float) -> dict:
    return {
        "model": model,
        "text": text,
        "stream": False,
        "language_boost": "Chinese",
        "voice_setting": {
            "voice_id": voice_id,
            "speed": speed,
            "vol": 1.0,
            "pitch": 0,
        },
        "audio_setting": {
            "sample_rate": 32000,
            "bitrate": 128000,
            "format": "mp3",
            "channel": 1,
        },
    }


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Generate narration with the approved MiniMax HD voice."
    )
    source = parser.add_mutually_exclusive_group()
    source.add_argument("--text", help="Text to synthesize; defaults to the approved audition copy.")
    source.add_argument("--text-file", type=Path, help="UTF-8 text file containing the narration.")
    parser.add_argument("--out", type=Path, default=DEFAULT_OUTPUT, help="Destination MP3 path.")
    parser.add_argument("--model", default=DEFAULT_MODEL)
    parser.add_argument("--voice-id", default=DEFAULT_VOICE_ID)
    parser.add_argument("--speed", type=float, default=0.96)
    parser.add_argument("--dry-run", action="store_true", help="Print the payload without calling the API.")
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    if args.text_file:
        text = args.text_file.read_text(encoding="utf-8").strip()
    else:
        text = (args.text if args.text is not None else DEFAULT_TEXT).strip()

    if not text:
        print("error: narration text is empty", file=sys.stderr)
        return 2
    if len(text) > 10_000:
        print("error: MiniMax T2A v2 accepts fewer than 10,000 characters per request", file=sys.stderr)
        return 2
    if not 0.5 <= args.speed <= 2.0:
        print("error: --speed must be between 0.5 and 2.0", file=sys.stderr)
        return 2

    payload = build_payload(
        text,
        model=args.model,
        voice_id=args.voice_id,
        speed=args.speed,
    )

    if args.dry_run:
        print(json.dumps(payload, ensure_ascii=False, indent=2))
        return 0

    api_key = os.environ.get("MINIMAX_API_KEY", "").strip()
    if not api_key:
        print("error: set MINIMAX_API_KEY before running this script", file=sys.stderr)
        return 2

    endpoint = os.environ.get("MINIMAX_BASE_URL", DEFAULT_BASE_URL).strip().rstrip("/")
    request = urllib.request.Request(
        endpoint,
        data=json.dumps(payload, ensure_ascii=False).encode("utf-8"),
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
        },
        method="POST",
    )

    try:
        with urllib.request.urlopen(request, timeout=180) as response:
            result = json.loads(response.read())
    except urllib.error.HTTPError as exc:
        detail = exc.read().decode("utf-8", "replace")
        print(f"error: HTTP {exc.code}: {detail[:1000]}", file=sys.stderr)
        return 1
    except (urllib.error.URLError, TimeoutError, json.JSONDecodeError) as exc:
        print(f"error: MiniMax request failed: {exc}", file=sys.stderr)
        return 1

    base_resp = result.get("base_resp") or {}
    if base_resp.get("status_code") != 0:
        print(f"error: MiniMax rejected the request: {base_resp}", file=sys.stderr)
        return 1

    audio_hex = (result.get("data") or {}).get("audio", "")
    try:
        audio = bytes.fromhex(audio_hex)
    except ValueError as exc:
        print(f"error: response audio is not valid hex: {exc}", file=sys.stderr)
        return 1
    if not audio:
        print("error: response did not contain audio", file=sys.stderr)
        return 1

    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_bytes(audio)
    print(f"saved: {args.out} ({len(audio)} bytes)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
