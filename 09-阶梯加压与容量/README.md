# 09-阶梯加压与容量

**目标**　找出服务开始拒绝请求的负载区间。

服务最多同时处理 5 个商品查询，每个约 80ms，理论满载上界约每秒 62.5 次成功查询。每秒采样的 peak 是该区间内的最大在途数。

在本章目录运行。测试脚本 [main.js](main.js) 使用本章的 [data.json](data.json)，修改数据只影响本章。下面的命令需要 Go 1.22+、k6 和 Node.js 20+，会自动启停服务并将报告写入本目录的 reports/。

```bash
node run.mjs
```

## 动手练习

本章默认预期失败。按时间查看 server.json 的 rejected 和 completed。再用 CAPACITY=20 node run.mjs 做对照。

## 验收

给出首次拒绝所在的采样区间，并解释为何快速 503 会拉低平均延迟。用固定到达率分档复测后才能估算可持续容量。

## 本章 Go 后端

[main.go](main.go) 提供 `GET /products/book`。

只用 Go 和 k6 时，在本目录执行 `go run .`。另开终端，进入同一目录执行 `k6 run main.js`。默认地址为 127.0.0.1:8080，按 Ctrl+C 关闭服务。
