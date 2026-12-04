---
id: ME-DBG-ANALYSIS
name: 缺陷分析
version: 0.1.0
owner: mini-exchange-maintainers
risk: task-dependent
status: draft
---

# 缺陷分析

## 适用场景

根因尚不清楚，需要复现并定位到具体代码或契约。

## 输入参数

| 字段 | 内容 |
| --- | --- |
| `goal` | 目标与期望行为。 |
| `context` | 相关源码路径、调用链、现状和数据来源。 |
| `scope` | 允许处理的文件或包，以及应保留的行为。 |
| `constraints` | 已知工程约束、兼容性承诺和授权范围。 |
| `verification` | 可运行的检查或可观察的验收结果。 |
| `reproduction` | 环境、最小复现步骤、预期与实际行为，以及可共享的日志或事件顺序。 |

## 可复制指令

```text
任务目标
{{goal}}

相关上下文
{{context}}

实施或审阅范围
{{scope}}

环境、最小复现步骤、预期与实际行为，以及可共享的日志或事件顺序
{{reproduction}}

补充约束
{{constraints}}

执行步骤
1. 保持任务为只读诊断。按路由、领域组件、Hook、HTTP 或 WebSocket、模拟服务追踪实际调用链。
2. 记录可复现输入和状态转换。逐个核验假设，以实际文件、复现结果或测试支持结论。
3. 给出最小修复路径、影响范围及建议回归用例。无法复现时写明缺失的证据和下一项检查。

验证与验收
{{verification}}

交付物
复现结果、根因证据或待验证假设、影响范围、修复与回归建议。
```

## 典型案例

分析从 BTCUSDT 切到 ETHUSDT 后图表偶发显示前一个交易对数据。
