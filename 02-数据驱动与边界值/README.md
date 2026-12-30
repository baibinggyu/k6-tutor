# 02-数据驱动与边界值

**目标**　把数量限制转成可维护的测试用例。

允许 1 到 10 的整数。按最小值前后、最大值前后和非法类型划分。SharedArray 只加载一份数据，场景内的 iterationInTest 让多个 VU 分摊不同用例。

在本章目录运行。测试脚本 [main.js](main.js) 使用本章的 [data.json](data.json)，修改数据只影响本章。下面的命令需要 Go 1.22+、k6 和 Node.js 20+，会自动启停服务并将报告写入本目录的 reports/。

```bash
node run.mjs
```

## 动手练习

先写出 2、9、负数、布尔值的预期，再补进 data.json。检查合法金额与非法错误原因。

## 验收

每条记录执行一次。初始 7 条中 2 条创建成功，5 条按预期拒绝。新增数据后核对 server.json 的订单总数。

## 本章 Go 后端

[main.go](main.go) 提供 `POST /orders`。

只用 Go 和 k6 时，在本目录执行 `go run .`。另开终端，进入同一目录执行 `k6 run main.js`。默认地址为 127.0.0.1:8080，按 Ctrl+C 关闭服务。
