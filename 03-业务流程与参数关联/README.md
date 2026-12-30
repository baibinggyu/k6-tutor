# 03-业务流程与参数关联

**目标**　验证跨请求的业务结果。

先查商品，再下单，再取返回的 ID 查询订单。group 组织业务步骤。上游失败就跳出当前组，避免用空 ID 发送后续请求。动态路径用固定 name 聚合。

在本章目录运行。测试脚本 [main.js](main.js) 使用本章的 [data.json](data.json)，修改数据只影响本章。下面的命令需要 Go 1.22+、k6 和 Node.js 20+，会自动启停服务并将报告写入本目录的 reports/。

```bash
node run.mjs
```

## 动手练习

注释掉无效下单的 responseCallback 重跑，比较 checks 与 http_req_failed，然后还原。

## 验收

解释 2 个 VU 合计 6 次迭代为何有 24 次请求、30 项检查，以及去掉预期状态后为何有 25% HTTP 失败。

## 本章 Go 后端

[main.go](main.go) 提供 `GET /products/book`、`POST /orders`、`GET /orders/{id}`。

只用 Go 和 k6 时，在本目录执行 `go run .`。另开终端，进入同一目录执行 `k6 run main.js`。默认地址为 127.0.0.1:8080，按 Ctrl+C 关闭服务。
