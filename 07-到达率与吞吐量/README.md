# 07-到达率与吞吐量

**目标**　复现外部给定的到达速率。

每秒启动 20 次迭代，持续 10 秒。每次迭代含 100ms 休息，估计需要 20 × 0.18 ≈ 4 个忙碌 VU。预分配 8 个留出余量。

在本章目录运行。测试脚本 [main.js](main.js) 使用本章的 [data.json](data.json)，修改数据只影响本章。下面的命令需要 Go 1.22+、k6 和 Node.js 20+，会自动启停服务并将报告写入本目录的 reports/。

```bash
node run.mjs
```

## 动手练习

把 preAllocatedVUs 和 maxVUs 都改为 1，再还原。比较 dropped_iterations、iterations 和 HTTP 请求数。

## 验收

正常完成约 200 次，调度边界可能多一次。能解释为什么压测机未启动的迭代不会算作 HTTP 失败。

## 本章 Go 后端

[main.go](main.go) 提供 `GET /products/book`。

只用 Go 和 k6 时，在本目录执行 `go run .`。另开终端，进入同一目录执行 `k6 run main.js`。默认地址为 127.0.0.1:8080，按 Ctrl+C 关闭服务。
