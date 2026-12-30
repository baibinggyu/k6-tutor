# 01-冒烟测试与断言

**目标**　判断接口是否可用、价格是否符合需求。

默认函数每次执行算一次迭代。http.get 发请求，check 分别统计状态码和价格，thresholds 决定整轮能否通过。金额以分为单位。

在本章目录运行。测试脚本 [main.js](main.js) 使用本章的 [data.json](data.json)，修改数据只影响本章。下面的命令需要 Go 1.22+、k6 和 Node.js 20+，会自动启停服务并将报告写入本目录的 reports/。

```bash
node run.mjs
```

## 动手练习

在 data.json 中把期望价格从 2900 改成 3000，重跑，记录退出码，再还原。

## 验收

能解释 HTTP 失败率为零、检查通过率 50% 和退出码 99 为何同时出现。

## 本章 Go 后端

[main.go](main.go) 提供 `GET /products/book`。

只用 Go 和 k6 时，在本目录执行 `go run .`。另开终端，进入同一目录执行 `k6 run main.js`。默认地址为 127.0.0.1:8080，按 Ctrl+C 关闭服务。
