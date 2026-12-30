#!/usr/bin/env python3
"""Generate the k6-tutor repo cover, chapter covers, and publishing catalog."""
from __future__ import annotations

import json
import math
import subprocess
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[1]
VIDEOS = ROOT / "videos"
COVERS = ROOT / "assets" / "covers"
COVERS.mkdir(parents=True, exist_ok=True)

W, H = 1920, 1080
SANS_BOLD = "/System/Library/Fonts/STHeiti Medium.ttc"
SANS_REG = "/System/Library/Fonts/Hiragino Sans GB.ttc"
MONO = "/System/Library/Fonts/Menlo.ttc"
COLORS = {
    "bg": "#f7faff",
    "ink": "#0f172a",
    "soft": "#475569",
    "muted": "#64748b",
    "blue": "#2563eb",
    "blue_soft": "#e8f0ff",
    "green": "#059669",
    "green_soft": "#e8f8f0",
    "amber": "#d97706",
    "amber_soft": "#fff7e6",
    "violet": "#7c3aed",
    "violet_soft": "#f2edff",
    "border": "#dbe5f2",
    "card": "#ffffff",
    "dark": "#0b1220",
}

SERIES = {
    "title": "k6 接口与性能测试训练",
    "subtitle": "从第一个冒烟断言，到一次可解释的大促上线评审",
    "description": "用 Go 本地服务和真实 k6 运行，把接口正确性、负载模型、容量边界、故障定位与 CI 质量门禁串成一条调试跟踪学习路线。",
    "cover": "assets/covers/00-repo-cover.png",
    "overview": "assets/covers/series-overview.png",
    "chapters": 14,
    "resolution": "2560×1440",
    "fps": 30,
}

CHAPTERS = [
    {
        "number": "01", "short_title": "冒烟测试与断言",
        "hook": "先确认关键路径正确，再讨论性能。",
        "description": "从 data.json、open() 和 http.get() 开始，逐行拆解 check()、业务断言、checks、http_req_failed 与退出码 0/99。",
        "tags": ["冒烟测试", "check()", "业务断言", "退出码 99"],
        "metric": "Run 1 · exit 0  /  Run 2 · checks 50%",
        "screenshot": "01-冒烟测试与断言/screenshots/run1-k6-output.png",
    },
    {
        "number": "02", "short_title": "数据驱动与边界值",
        "hook": "把边界输入放进数据，让断言覆盖合法与非法分支。",
        "description": "用 SharedArray、iterationInTest、expectedStatuses 与动态 check，展示 7 条基线用例和扩展到 11 条的练习。",
        "tags": ["数据驱动", "SharedArray", "边界值", "expectedStatuses"],
        "metric": "7 条基线用例  →  11 条练习用例",
        "screenshot": "02-数据驱动与边界值/screenshots/pass-k6.png",
    },
    {
        "number": "03", "short_title": "业务流程与参数关联",
        "hook": "从商品到订单，把跨请求依赖串成一条可验证链路。",
        "description": "用 group()、上游结果保护、POST /orders 与查单请求，解释参数关联、固定 name 标签和预期 400 的统计边界。",
        "tags": ["group()", "参数关联", "tags.name", "流程链路"],
        "metric": "24 HTTP 请求  ·  30 项 checks",
        "screenshot": "03-业务流程与参数关联/screenshots/pass-k6.png",
    },
    {
        "number": "04", "short_title": "身份认证与数据隔离",
        "hook": "身份、权限与资源存在性，必须放进同一份验收矩阵。",
        "description": "用 setup()、本地模拟 token、Bearer 鉴权和 200/404/401 响应，验证用户隔离以及拒绝响应不泄露订单信息。",
        "tags": ["setup()", "Bearer", "权限矩阵", "数据隔离"],
        "metric": "201 创建  ·  200 本人  ·  404 跨账户  ·  401 匿名",
        "screenshot": "04-身份认证与数据隔离/screenshots/auth-matrix.png",
    },
    {
        "number": "05", "short_title": "重复提交与幂等性",
        "hook": "同键同参可以复用结果，同键异参必须明确冲突。",
        "description": "用 Idempotency-Key 串起 201→200→409 的真实序列，验证重试一致性和订单总数，并说明顺序重试尚未覆盖的并发竞争。",
        "tags": ["Idempotency-Key", "201 → 200", "409 conflict", "重试一致性"],
        "metric": "同键重试 201 → 200  ·  异参 409",
        "screenshot": "05-重复提交与幂等性/screenshots/idempotency-sequence.png",
    },
    {
        "number": "06", "short_title": "基线与并发负载",
        "hook": "先建立可重复的正常基线，再观察吞吐与 p95 尾延迟。",
        "description": "解释 constant-vus、sleep、Counter 与 thresholds，并通过 DELAY_MS 80→160 的单变量对照说明处理时间如何影响吞吐。",
        "tags": ["constant-vus", "Counter", "p95", "基线对照"],
        "metric": "165 次迭代  ·  p95 81.87ms",
        "screenshot": "06-基线与并发负载/screenshots/baseline-report.png",
    },
    {
        "number": "07", "short_title": "到达率与吞吐量",
        "hook": "从固定 VU 切换到固定到达率，先确认真实流量是否启动。",
        "description": "拆解 constant-arrival-rate、preAllocatedVUs/maxVUs 与 dropped_iterations；缩成单 VU 后，HTTP 仍成功但流量已经丢失。",
        "tags": ["constant-arrival-rate", "dropped_iterations", "VU 预算", "流量调度"],
        "metric": "基线 201 次  ·  单 VU 丢弃 150 次",
        "screenshot": "07-到达率与吞吐量/screenshots/baseline-report.png",
    },
    {
        "number": "08", "short_title": "混合业务与分接口指标",
        "hook": "按业务比例建模，并按场景、接口和操作三层验收。",
        "description": "用 Trend、Rate、tags 与固定路由名分别衡量浏览和结账；用真实报告解释 checkout_ms p95、checkout_ok 和 op 标签。",
        "tags": ["Trend / Rate", "tags", "op 维度", "场景门槛"],
        "metric": "81 浏览  ·  21 结账  ·  checkout p95 2ms",
        "screenshot": "08-混合业务与分接口指标/screenshots/baseline-report.png",
    },
    {
        "number": "09", "short_title": "阶梯加压与容量",
        "hook": "用阶梯负载寻找容量拐点，再解释 503 如何扭曲平均延迟。",
        "description": "对比 CAPACITY 5 与 20，结合逐秒 server.json 采样、busy_responses 和成功响应 p95，说明 VU 阶梯的能力与限制。",
        "tags": ["stages", "503 busy", "逐秒采样", "容量拐点"],
        "metric": "1492 次尝试  ·  814 次拒绝",
        "screenshot": "09-阶梯加压与容量/screenshots/baseline-report.png",
    },
    {
        "number": "10", "short_title": "突发流量与恢复",
        "hook": "故障实验既要制造突发，也要证明指定恢复窗口重新成功。",
        "description": "把 normal、spike、recovery 分成独立场景，验证 605 次 busy 响应后的恢复，并展示 CAPACITY=30 如何让实验本身失效。",
        "tags": ["多场景", "gracefulStop", "故障触发", "恢复窗口"],
        "metric": "605 次 busy 响应  ·  recovery checks 100%",
        "screenshot": "10-突发流量与恢复/screenshots/baseline-report.png",
    },
    {
        "number": "11", "short_title": "稳定性与趋势分析",
        "hook": "稳定性看趋势：吞吐、延迟与资源必须一起观察。",
        "description": "用 30 秒 SOAK 真实短测展示 server.json 的 heapKiB 与 completed 分段趋势，同时明确 GC、预热和长稳证据的边界。",
        "tags": ["SOAK", "heapKiB", "GC / 预热", "分段趋势"],
        "metric": "heap 617 → 1047 → 1513 KiB  ·  rejected 0",
        "screenshot": "11-稳定性与趋势分析/screenshots/trend-samples.png",
    },
    {
        "number": "12", "short_title": "故障定位与对照实验",
        "hook": "一次只改一个变量，才能区分慢响应和容量不足。",
        "description": "固定 4 VU，依次对照默认、DELAY_MS=400、CAPACITY=1 与恢复复测，用 p95、失败率、拒绝数和吞吐组成证据链。",
        "tags": ["单变量对照", "DELAY_MS", "CAPACITY", "复测"],
        "metric": "4 组对照  ·  p95 403.64ms / 拒绝 125",
        "screenshot": "12-故障定位与对照实验/screenshots/four-runs.png",
    },
    {
        "number": "13", "short_title": "持续集成与质量门禁",
        "hook": "把轻量回归放进 PR 门禁，让阈值失败真正阻止合并。",
        "description": "解释固定迭代数、thresholds、GitHub Actions、upload-artifact 与 if: always()；延迟注入触发 exit 99，同时保留失败证据。",
        "tags": ["CI 门禁", "GitHub Actions", "if: always()", "退出码"],
        "metric": "20 次迭代  ·  基线 exit 0 / 延迟注入 exit 99",
        "screenshot": "13-持续集成与质量门禁/screenshots/gate-evidence.png",
    },
    {
        "number": "14", "short_title": "大促上线评审",
        "hook": "基线、故障、复测与 25% 余量，最终汇成上线意见与风险边界。",
        "description": "从 3000 次业务操作/分钟换算请求模型，完成 CAPACITY 5/1/5 与 +25% 余量实验，并给出灰度放行所需条件。",
        "tags": ["流量模型", "故障定位", "+25% 余量", "灰度上线"],
        "metric": "1201 浏览  ·  301 订单  ·  +25% 余量通过",
        "screenshot": "14-大促上线评审/screenshots/four-runs.png",
    },
]

def font(path: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(path, size=size)

def rounded_mask(size: tuple[int, int], radius: int) -> Image.Image:
    m = Image.new("L", size, 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, size[0] - 1, size[1] - 1), radius=radius, fill=255)
    return m

def paste_shadow(canvas: Image.Image, box: tuple[int, int, int, int], radius: int = 32, blur: int = 26, offset=(0, 18), alpha=48):
    x1, y1, x2, y2 = box
    layer = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    d.rounded_rectangle((x1 + offset[0], y1 + offset[1], x2 + offset[0], y2 + offset[1]), radius=radius, fill=(15, 23, 42, alpha))
    layer = layer.filter(ImageFilter.GaussianBlur(blur))
    canvas.alpha_composite(layer)

def draw_pill(draw: ImageDraw.ImageDraw, xy: tuple[int, int], text: str, fnt, fill: str, fg: str, pad_x=22, pad_y=12, outline=None):
    x, y = xy
    b = draw.textbbox((0, 0), text, font=fnt)
    tw, th = b[2] - b[0], b[3] - b[1]
    rect = (x, y, x + tw + 2 * pad_x, y + th + 2 * pad_y)
    draw.rounded_rectangle(rect, radius=(rect[3] - rect[1]) // 2, fill=fill, outline=outline or fill, width=2)
    draw.text((x + pad_x, y + pad_y - b[1]), text, font=fnt, fill=fg)
    return rect

def wrap_lines(draw: ImageDraw.ImageDraw, text: str, fnt, max_width: int) -> list[str]:
    lines, current = [], ""
    for ch in text:
        if ch == "\n":
            lines.append(current); current = ""; continue
        test = current + ch
        if current and draw.textlength(test, font=fnt) > max_width:
            lines.append(current); current = ch
        else:
            current = test
    if current:
        lines.append(current)
    return lines

def draw_multiline(draw, xy, text, fnt, fill, max_width, line_height):
    x, y = xy
    for line in wrap_lines(draw, text, fnt, max_width):
        draw.text((x, y), line, font=fnt, fill=fill)
        y += line_height
    return y

def base_canvas(ghost: str | None = None) -> Image.Image:
    canvas = Image.new("RGBA", (W, H), COLORS["bg"])
    # soft blue/green gradient blobs
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse((1180, -260, 2140, 620), fill=(37, 99, 235, 36))
    gd.ellipse((-320, 650, 640, 1380), fill=(5, 150, 105, 28))
    glow = glow.filter(ImageFilter.GaussianBlur(110))
    canvas.alpha_composite(glow)
    # dotted grid
    dots = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    dd = ImageDraw.Draw(dots)
    for y in range(24, H, 36):
        for x in range(24, W, 36):
            dd.ellipse((x, y, x + 2, y + 2), fill=(100, 116, 139, 34))
    canvas.alpha_composite(dots)
    if ghost:
        ghost_layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        g = ImageDraw.Draw(ghost_layer)
        gf = font(SANS_BOLD, 560)
        g.text((1240, 330), ghost, font=gf, fill=(15, 23, 42, 12))
        canvas.alpha_composite(ghost_layer)
    return canvas

def brand(canvas: Image.Image, right_label: str):
    d = ImageDraw.Draw(canvas)
    d.rounded_rectangle((80, 54, 144, 118), radius=18, fill=COLORS["blue"])
    k6 = font(MONO, 28)
    tb = d.textbbox((0, 0), "K6", font=k6)
    d.text((112 - (tb[2] - tb[0]) / 2, 86 - (tb[3] - tb[1]) / 2 - tb[1]), "K6", font=k6, fill="white")
    d.text((166, 66), "接口与性能测试训练", font=font(SANS_BOLD, 28), fill=COLORS["ink"])
    d.text((166, 102), "GO · K6 · REMOTION · REAL EVIDENCE", font=font(MONO, 14), fill=COLORS["muted"])
    rf = font(MONO, 18)
    rb = d.textbbox((0, 0), right_label, font=rf)
    rw = rb[2] - rb[0] + 46
    d.rounded_rectangle((W - 80 - rw, 60, W - 80, 112), radius=26, fill="#eef4ff", outline="#c7d8fb", width=2)
    d.text((W - 80 - rw + 23, 74), right_label, font=rf, fill=COLORS["blue"])

def screenshot_card(canvas: Image.Image, screenshot_rel: str, metric: str):
    shot_path = VIDEOS / screenshot_rel
    shot = Image.open(shot_path).convert("RGB")
    x1, y1, x2, y2 = 958, 194, 1838, 850
    paste_shadow(canvas, (x1, y1, x2, y2), radius=34, blur=28, offset=(0, 22), alpha=42)
    d = ImageDraw.Draw(canvas)
    d.rounded_rectangle((x1, y1, x2, y2), radius=34, fill=COLORS["card"], outline="#cfdcf0", width=3)
    # header
    d.ellipse((x1 + 28, y1 + 28, x1 + 44, y1 + 44), fill="#ef6b62")
    d.ellipse((x1 + 54, y1 + 28, x1 + 70, y1 + 44), fill="#f5bd4f")
    d.ellipse((x1 + 80, y1 + 28, x1 + 96, y1 + 44), fill="#43c67a")
    d.text((x1 + 122, y1 + 21), "LIVE DEBUG TRACE", font=font(MONO, 22), fill=COLORS["blue"])
    d.text((x1 + 122, y1 + 48), "真实运行截图与逐步调试结果", font=font(SANS_REG, 18), fill=COLORS["muted"])
    d.ellipse((x2 - 164, y1 + 34, x2 - 150, y1 + 48), fill=COLORS["green"])
    d.text((x2 - 140, y1 + 25), "REAL RUN", font=font(MONO, 16), fill=COLORS["green"])
    # dark terminal panel
    px1, py1, px2, py2 = x1 + 28, y1 + 92, x2 - 28, y2 - 100
    d.rounded_rectangle((px1, py1, px2, py2), radius=24, fill=COLORS["dark"], outline="#24314a", width=2)
    pad = 16
    max_w, max_h = px2 - px1 - 2 * pad, py2 - py1 - 2 * pad
    contained = ImageOps.contain(shot, (max_w, max_h), Image.Resampling.LANCZOS)
    ox = px1 + (px2 - px1 - contained.width) // 2
    oy = py1 + (py2 - py1 - contained.height) // 2
    mask = rounded_mask(contained.size, 14)
    canvas.paste(contained, (ox, oy), mask)
    # footer metric inside card
    fy1, fy2 = y2 - 74, y2 - 26
    d.rounded_rectangle((x1 + 28, fy1, x2 - 28, fy2), radius=16, fill=COLORS["blue_soft"], outline="#c7d8fb", width=2)
    d.text((x1 + 50, fy1 + 13), metric, font=font(SANS_BOLD, 20), fill=COLORS["blue"])

def chapter_cover(ch: dict) -> Path:
    canvas = base_canvas(ch["number"])
    brand(canvas, f"LESSON {ch['number']} / 14")
    d = ImageDraw.Draw(canvas)
    # left accent
    d.rounded_rectangle((80, 190, 92, 850), radius=6, fill=COLORS["blue"])
    d.text((122, 190), f"CHAPTER {ch['number']}", font=font(MONO, 22), fill=COLORS["blue"])
    title_font = font(SANS_BOLD, 68 if len(ch["short_title"]) <= 8 else 60)
    title_y = 232
    lines = wrap_lines(d, ch["short_title"], title_font, 790)
    for i, line in enumerate(lines):
        d.text((122, title_y + i * 82), line, font=title_font, fill=COLORS["ink"])
    y = title_y + len(lines) * 82 + 18
    y = draw_multiline(d, (122, y), ch["hook"], font(SANS_BOLD, 32), "#1e293b", 760, 48)
    y += 18
    y = draw_multiline(d, (122, y), ch["description"], font(SANS_REG, 22), COLORS["soft"], 760, 36)
    # tags near bottom left
    tag_y = 820
    x = 122
    tag_font = font(SANS_BOLD, 18)
    for tag in ch["tags"]:
        tw = d.textlength(tag, font=tag_font) + 42
        if x + tw > 878:
            x = 122; tag_y += 54
        draw_pill(d, (x, tag_y), tag, tag_font, "#eff5ff", COLORS["blue"], pad_x=20, pad_y=10, outline="#cbdcff")
        x += int(tw) + 12
    # metric strip
    d.rounded_rectangle((122, 920, 872, 990), radius=20, fill="#ffffff", outline="#d7e3f4", width=2)
    d.rounded_rectangle((122, 920, 134, 990), radius=6, fill=COLORS["green"])
    d.text((158, 941), ch["metric"], font=font(SANS_BOLD, 22), fill=COLORS["ink"])
    d.text((122, 1020), "Go 本地服务  ·  k6 真实取证  ·  2K UHD 调试跟踪", font=font(SANS_REG, 16), fill=COLORS["muted"])
    screenshot_card(canvas, ch["screenshot"], ch["metric"])
    out = COVERS / f"{ch['number']}-{ch['short_title']}.png"
    canvas.convert("RGB").save(out, optimize=True)
    return out

def repo_cover() -> Path:
    canvas = base_canvas("K6")
    brand(canvas, "14 CHAPTERS · 2K UHD")
    d = ImageDraw.Draw(canvas)
    # left copy
    draw_pill(d, (104, 178), "从冒烟测试到大促上线评审", font(SANS_BOLD, 22), "#e8f0ff", COLORS["blue"], pad_x=24, pad_y=13, outline="#c7d8fb")
    d.text((104, 254), "k6 接口与性能测试", font=font(SANS_BOLD, 84), fill=COLORS["ink"])
    d.text((104, 356), "14 个真实实验", font=font(SANS_BOLD, 84), fill=COLORS["blue"])
    draw_multiline(d, (104, 488), SERIES["subtitle"], font(SANS_BOLD, 34), "#243247", 820, 52)
    draw_multiline(d, (104, 636), SERIES["description"], font(SANS_REG, 24), COLORS["soft"], 790, 40)
    chips = [("真实 Go 服务", COLORS["blue"]), ("真实 k6 报告", COLORS["green"]), ("逐行调试", COLORS["violet"]), ("2K 高清视频", COLORS["amber"])]
    x = 104
    for text, color in chips:
        rect = draw_pill(d, (x, 820), text, font(SANS_BOLD, 20), "#ffffff", color, pad_x=22, pad_y=12, outline="#d6e2f2")
        x = rect[2] + 12
    d.text((104, 950), "左侧看真实代码执行，右侧看请求、断言、指标、阈值与退出码。", font=font(SANS_BOLD, 22), fill=COLORS["ink"])
    d.text((104, 1010), "OPEN SOURCE CODE · MP4 EXCLUDED FROM GIT", font=font(MONO, 16), fill=COLORS["muted"])
    # feature collage: three chapter covers stacked
    collage_specs = [("06-基线与并发负载.png", 1090, 170, 0.58), ("09-阶梯加压与容量.png", 1010, 365, 0.56), ("14-大促上线评审.png", 1130, 560, 0.52)]
    small_canvas = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    for fname, x, y, scale in collage_specs:
        im = Image.open(COVERS / fname).convert("RGBA")
        im = im.resize((int(W * scale), int(H * scale)), Image.Resampling.LANCZOS)
        card_box = (x, y, x + im.width + 18, y + im.height + 18)
        paste_shadow(small_canvas, card_box, radius=28, blur=24, offset=(0, 16), alpha=46)
        sd = ImageDraw.Draw(small_canvas)
        sd.rounded_rectangle(card_box, radius=28, fill="white", outline="#cfdcf0", width=3)
        mask = rounded_mask(im.size, 22)
        small_canvas.paste(im, (x + 9, y + 9), mask)
    # animate collage order: front first (06), then 09, then 14
    canvas.alpha_composite(small_canvas)
    out = COVERS / "00-repo-cover.png"
    canvas.convert("RGB").save(out, optimize=True)
    return out

def overview(covers: list[Path]) -> Path:
    cols, rows = 4, 4
    cell_w, cell_h = 420, 236
    gap = 20
    ow = cols * cell_w + (cols + 1) * gap
    oh = rows * cell_h + (rows + 1) * gap
    sheet = Image.new("RGB", (ow, oh), "#eaf0f9")
    for i, cover in enumerate(covers):
        im = Image.open(cover).convert("RGB").resize((cell_w, cell_h), Image.Resampling.LANCZOS)
        x = gap + (i % cols) * (cell_w + gap)
        y = gap + (i // cols) * (cell_h + gap)
        sheet.paste(im, (x, y))
    out = COVERS / "series-overview.png"
    sheet.save(out, optimize=True)
    return out

def probe(mp4: Path) -> dict:
    info = json.loads(subprocess.check_output([
        "ffprobe", "-v", "error", "-show_entries", "format=duration",
        "-show_entries", "stream=codec_type,width,height,r_frame_rate", "-of", "json", str(mp4)
    ]))
    v = next(s for s in info["streams"] if s["codec_type"] == "video")
    return {"duration_seconds": round(float(info["format"]["duration"]), 3), "width": int(v["width"]), "height": int(v["height"]), "fps": 30}

def write_catalog():
    entries = []
    for ch in CHAPTERS:
        folder = next(VIDEOS.glob(f"{ch['number']}-*"))
        mp4 = folder / f"{folder.name}.mp4"
        media = probe(mp4)
        cover = COVERS / f"{ch['number']}-{ch['short_title']}.png"
        entries.append({
            "number": ch["number"],
            "title": f"{ch['number']}｜{ch['short_title']}",
            "short_title": ch["short_title"],
            "hook": ch["hook"],
            "description": ch["description"],
            "tags": ch["tags"],
            "cover": str(cover.relative_to(ROOT)),
            "local_video": str(mp4.relative_to(ROOT)),
            "video_in_git": False,
            **media,
        })
    data = {"series": SERIES, "videos": entries}
    (VIDEOS / "catalog.json").write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    md = [
        "# k6 接口与性能测试训练 · 视频目录",
        "",
        "> 视频 MP4 保留在本地 `videos/`，不提交到 Git。仓库包含封面、文案、配音、字幕、真实截图、运行日志与 Remotion 源码。",
        "",
        f"![系列总览](../{SERIES['overview']})",
        "",
        f"**系列简介：** {SERIES['description']}",
        "",
    ]
    for e in entries:
        cover_rel = "../" + e["cover"]
        md += [
            f"## {e['title']}",
            "",
            f"![{e['title']}]({cover_rel})",
            "",
            f"- **一句话：** {e['hook']}",
            f"- **简介：** {e['description']}",
            f"- **标签：** {'、'.join(e['tags'])}",
            f"- **成片规格：** {e['width']}×{e['height']}，{e['fps']} fps，{e['duration_seconds']:.3f} 秒（未提交 Git）",
            f"- **本地成片路径：** `{e['local_video']}`",
            f"- **封面：** [`{e['cover']}`](../{e['cover']})",
            "",
        ]
    (VIDEOS / "VIDEO_CATALOG.md").write_text("\n".join(md), encoding="utf-8")

def main():
    covers = [chapter_cover(ch) for ch in CHAPTERS]
    repo_cover()
    overview(covers)
    write_catalog()
    print(f"generated {len(covers)} chapter covers + repo cover + overview")
    print(COVERS)

if __name__ == "__main__":
    main()
