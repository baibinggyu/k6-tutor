# 11-稳定性与趋势分析

**目标**　识别持续运行中的趋势。

默认 30 秒用于检查脚本。SOAK=long node run.mjs 可跑 30 分钟。server.json 包含 Go 服务堆内存（heapKiB）和每个采样间隔完成数。

在本章目录运行。测试脚本 [main.js](main.js) 使用本章的 [data.json](data.json)，修改数据只影响本章。下面的命令需要 Go 1.22+、k6 和 Node.js 20+，会自动启停服务并将报告写入本目录的 reports/。

```bash
node run.mjs
```

## 动手练习

先跑短版。长版按 5 分钟分段，对比各段堆内存、成功吞吐与拒绝数。需要延迟时序时运行 K6_OUT=json=reports/points.json SOAK=long node run.mjs，每次换文件名。

## 验收

提供早中晚三段数据，剔除首尾不完整采样。说明垃圾回收、预热与同机干扰，单次堆内存上升不足以证明泄漏。

## 本章 Go 后端

[main.go](main.go) 提供 `GET /products/book`。

只用 Go 和 k6 时，在本目录执行 `go run .`。另开终端，进入同一目录执行 `k6 run main.js`。默认地址为 127.0.0.1:8080，按 Ctrl+C 关闭服务。
