# 08-混合业务与分接口指标

**目标**　按业务占比建模并分别验收。

打开 mix.js。每秒 8 次浏览、2 次结账。一次结账包含下单和查单两次 HTTP 请求，另有一次初始化登录。checkout_ms 记录整个交易时间。

在本章目录运行。测试脚本 [main.js](main.js) 使用本章的 [data.json](data.json)，修改数据只影响本章。下面的命令需要 Go 1.22+、k6 和 Node.js 20+，会自动启停服务并将报告写入本目录的 reports/。

```bash
node run.mjs
```

## 动手练习

计算 10 秒约有多少次请求。给 create 和 read 分别添加固定 op 标签和对应 p95 门槛，保留原有标签与预期状态。

## 验收

约 121 次请求，允许调度边界偏差。能从场景指标区分浏览失败与结账失败，并给出两条新增接口指标。

## 本章 Go 后端

[main.go](main.go) 提供 `GET /products/book`、`POST /session`、`POST /private/orders`、`GET /private/orders/{id}`。

只用 Go 和 k6 时，在本目录执行 `go run .`。另开终端，进入同一目录执行 `k6 run main.js`。默认地址为 127.0.0.1:8080，按 Ctrl+C 关闭服务。
