---
id: ME-DOC-API
name: 接口文档
version: 0.1.0
owner: mini-exchange-maintainers
risk: task-dependent
status: draft
---

# 接口文档

## 适用场景

为已经实现的接口或流消息从源码补写可核对的文档。

## 输入参数

| 字段 | 内容 |
| --- | --- |
| `goal` | 目标与期望行为。 |
| `context` | 相关源码路径、调用链、现状和数据来源。 |
| `scope` | 允许处理的文件或包，以及应保留的行为。 |
| `constraints` | 已知工程约束、兼容性承诺和授权范围。 |
| `verification` | 可运行的检查或可观察的验收结果。 |
| `contract_surface` | 要记录的路由或频道，服务端、共享类型与测试的位置。 |

## 可复制指令

```text
任务目标
{{goal}}

相关上下文
{{context}}

实施或审阅范围
{{scope}}

要记录的路由或频道，服务端、共享类型与测试的位置
{{contract_surface}}

补充约束
{{constraints}}

执行步骤
1. 在服务实现、共享类型和测试中交叉核对参数、消息结构、单位、错误码和限制。
2. 写出可复现的本地请求或消息样例。WebSocket 文档覆盖订阅、取消和消息排序语义；HTTP 文档覆盖失败响应及边界。
3. 标记实现中尚未定义的行为，注明接口适用的模拟环境与数据范围。

验证与验收
{{verification}}

交付物
接口表、请求与响应样例、错误语义和源码引用。
```

## 典型案例

从 mock-market-service 及 trading-types 整理本地 K 线历史与 WebSocket 订阅文档。
