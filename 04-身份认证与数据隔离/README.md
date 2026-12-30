# 04-身份认证与数据隔离

**目标**　检查已登录、未登录与跨账户访问。

setup 在测试开始时取得两个本地模拟令牌。Alice 创建私有订单，本人读 200，Bob 按接口约定读 404，匿名读 401。不同项目需按实际权限合同约定状态码。

在本章目录运行。测试脚本 [main.js](main.js) 使用本章的 [data.json](data.json)，修改数据只影响本章。下面的命令需要 Go 1.22+、k6 和 Node.js 20+，会自动启停服务并将报告写入本目录的 reports/。

```bash
node run.mjs
```

## 动手练习

交换 Alice 与 Bob 的角色重跑。新增断言，确认拒绝响应不包含 totalCents。不要把令牌写入日志。

## 验收

提交身份、订单归属、预期状态、实际状态、响应字段五列矩阵。解释只测本人成功路径的遗漏。

## 本章 Go 后端

[main.go](main.go) 提供 `POST /session`、`POST /private/orders`、`GET /private/orders/{id}`。

只用 Go 和 k6 时，在本目录执行 `go run .`。另开终端，进入同一目录执行 `k6 run main.js`。默认地址为 127.0.0.1:8080，按 Ctrl+C 关闭服务。
