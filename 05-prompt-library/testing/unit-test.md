---
id: ME-TEST-UNIT
name: 单元测试
version: 0.1.0
owner: mini-exchange-maintainers
risk: task-dependent
status: draft
---

# 单元测试

## 适用场景

在明确的函数、Hook 或聚合器边界内补齐可重复运行的断言。

## 输入参数

| 字段 | 内容 |
| --- | --- |
| `goal` | 目标与期望行为。 |
| `context` | 相关源码路径、调用链、现状和数据来源。 |
| `scope` | 允许处理的文件或包，以及应保留的行为。 |
| `constraints` | 已知工程约束、兼容性承诺和授权范围。 |
| `verification` | 可运行的检查或可观察的验收结果。 |
| `behavior_cases` | 公开行为、正常与边界输入、预期结果，以及可复用的测试夹具。 |

## 可复制指令

```text
任务目标
{{goal}}

相关上下文
{{context}}

实施或审阅范围
{{scope}}

公开行为、正常与边界输入、预期结果，以及可复用的测试夹具
{{behavior_cases}}

补充约束
{{constraints}}

执行步骤
1. 先阅读目标包现有 Vitest 用例，沿用测试入口和命名。断言对调用方可见的行为。
2. 固定随机种子、输入事件和时间。适用时覆盖相同 K 线起始时间更新、截断上限及顺序。
3. 让每个关键断言可区分正确与错误行为，执行定向用例，记录实际输出。

验证与验收
{{verification}}

交付物
用例、断言保护的行为、运行命令和结果。
```

## 典型案例

为 mergeKline 增加同一时间桶更新、乱序插入和窗口上限测试。
