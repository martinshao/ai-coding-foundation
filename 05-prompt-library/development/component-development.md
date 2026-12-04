---
id: ME-DEV-COMPONENT
name: React 组件开发
version: 0.1.0
owner: mini-exchange-maintainers
risk: task-dependent
status: draft
---

# React 组件开发

## 适用场景

新增或扩展已有领域组件，或将已明确可复用的展示能力放入共享 UI。

## 输入参数

| 字段 | 内容 |
| --- | --- |
| `goal` | 目标与期望行为。 |
| `context` | 相关源码路径、调用链、现状和数据来源。 |
| `scope` | 允许处理的文件或包，以及应保留的行为。 |
| `constraints` | 已知工程约束、兼容性承诺和授权范围。 |
| `verification` | 可运行的检查或可观察的验收结果。 |
| `component_contract` | 组件的 props、交互、显示状态和调用示例。 |

## 可复制指令

```text
任务目标
{{goal}}

相关上下文
{{context}}

实施或审阅范围
{{scope}}

组件的 props、交互、显示状态和调用示例
{{component_contract}}

补充约束
{{constraints}}

执行步骤
1. 查找同层组件和实际消费者，确定组件归属与导出入口。共享 UI 通过 props 接收内容和事件，领域取数保留在领域层。
2. 按需使用 Client Component，保持现有调用签名，覆盖键盘导航、可访问名称、长文本及窄屏布局。
3. 对缺失值、零值、加载和过期状态使用独立的展示条件。使用现有样式和格式化约定。

验证与验收
{{verification}}

交付物
组件归属、props 约定、受影响消费者和界面验证结果。
```

## 典型案例

让域内 TickerBar 在重连时保留最后一笔模拟报价，并清晰提示当前连接状态。
