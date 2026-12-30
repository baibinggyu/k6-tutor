# 10-突发流量与恢复

**目标**　判断突发过后能否恢复。

正常 2 VU、突发 25 VU、恢复 2 VU 分开打标签。阶段之间预留收尾时间。突发阶段要求观察到拒绝，以确认实验确实触发过载。

在本章目录运行。测试脚本 [main.js](main.js) 使用本章的 [data.json](data.json)，修改数据只影响本章。下面的命令需要 Go 1.22+、k6 和 Node.js 20+，会自动启停服务并将报告写入本目录的 reports/。

```bash
node run.mjs
```

## 动手练习

比较全局错误率和 recovery 阶段错误率。再用 CAPACITY=30 node run.mjs，判断哪个实验条件失效。

## 验收

默认突发有拒绝，恢复阶段无失败且 p95 小于 250ms。说明该测试只验证恢复窗口，无法精确测量恢复耗时。

## 本章 Go 后端

[main.go](main.go) 提供 `GET /products/book`。

只用 Go 和 k6 时，在本目录执行 `go run .`。另开终端，进入同一目录执行 `k6 run main.js`。默认地址为 127.0.0.1:8080，按 Ctrl+C 关闭服务。
