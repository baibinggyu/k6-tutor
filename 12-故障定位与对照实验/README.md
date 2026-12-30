# 12-故障定位与对照实验

**目标**　区分慢响应和容量不足。

固定 4 个用户，每次只改变一个参数。DELAY_MS 控制处理耗时，CAPACITY 控制并发槽位。先写出预期，再看数据。

在本章目录运行。测试脚本 [main.js](main.js) 使用本章的 [data.json](data.json)，修改数据只影响本章。下面的命令需要 Go 1.22+、k6 和 Node.js 20+，会自动启停服务并将报告写入本目录的 reports/。

```bash
node run.mjs
```

## 动手练习

依次跑默认、DELAY_MS=400 node run.mjs、CAPACITY=1 node run.mjs 和默认复测。

## 验收

慢响应组应触发延迟阈值，容量组应出现 503。提交四组 p95、吞吐、拒绝数、根因假设与验证证据。

## 本章 Go 后端

[main.go](main.go) 提供 `GET /products/book`。

只用 Go 和 k6 时，在本目录执行 `go run .`。另开终端，进入同一目录执行 `k6 run main.js`。默认地址为 127.0.0.1:8080，按 Ctrl+C 关闭服务。
