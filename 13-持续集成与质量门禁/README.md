# 13-持续集成与质量门禁

**目标**　让失败可靠地阻止合并。

本章独立运行门禁测试。查看 [工作流示例](k6.yml)，理解失败后仍保留报告的原因。如果把本章单独建成仓库，可将该文件放到 .github/workflows/ 下。

在本章目录运行。测试脚本 [main.js](main.js) 使用本章的 [data.json](data.json)，修改数据只影响本章。下面的命令需要 Go 1.22+、k6 和 Node.js 20+，会自动启停服务并将报告写入本目录的 reports/。

```bash
node run.mjs
```

## 动手练习

执行 node run.mjs，再执行 DELAY_MS=400 node run.mjs。每次紧接着执行 echo $?，检查对应报告。恢复默认后复跑。

## 验收

正常退出 0，注入延迟后第 13 章退出 99。能解释为什么压力破坏实验不加入常规门禁，以及共享运行机的延迟波动风险。

## 本章 Go 后端

[main.go](main.go) 提供 `GET /products/book`。

只用 Go 和 k6 时，在本目录执行 `go run .`。另开终端，进入同一目录执行 `k6 run main.js`。默认地址为 127.0.0.1:8080，按 Ctrl+C 关闭服务。
