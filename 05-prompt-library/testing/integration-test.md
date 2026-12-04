---
id: ME-TEST-INTEGRATION
name: 集成测试
version: 0.1.0
owner: mini-exchange-maintainers
risk: task-dependent
status: draft
---

# 集成测试

## 适用场景

验证跨组件、类型契约、数据接入层或模拟服务的交互。

## 输入参数

| 字段 | 内容 |
| --- | --- |
| `goal` | 目标与期望行为。 |
| `context` | 相关源码路径、调用链、现状和数据来源。 |
| `scope` | 允许处理的文件或包，以及应保留的行为。 |
| `constraints` | 已知工程约束、兼容性承诺和授权范围。 |
| `verification` | 可运行的检查或可观察的验收结果。 |
| `integration_boundary` | 参与模块、接口或频道、数据夹具、启动与清理方式。 |

## 可复制指令

```text
任务目标
{{goal}}

相关上下文
{{context}}

实施或审阅范围
{{scope}}

参与模块、接口或频道、数据夹具、启动与清理方式
{{integration_boundary}}

补充约束
{{constraints}}

执行步骤
1. 界定验证的真实边界，沿用现有服务测试或测试环境。用固定时间和种子控制模拟数据。
2. 验证 HTTP 历史快照与 WebSocket 订阅的契约，按任务覆盖首次数据、取消订阅、断线或异常响应。
3. 测试结束释放服务、连接、计时器和请求。使用本地测试资源，并确保失败可以重复复现。

验证与验收
{{verification}}

交付物
参与模块、测试配置、协议断言、清理方式和实际结果。
```

## 典型案例

验证本地 mock-market-service 的 K 线历史查询和订阅消息返回同一 symbol 与 interval。
