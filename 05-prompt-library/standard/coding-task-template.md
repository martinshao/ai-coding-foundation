---
id: ME-STD-CODING
name: 编码任务通用模板
version: 0.1.0
owner: mini-exchange-maintainers
risk: task-dependent
status: draft
---

# 编码任务通用模板

## 适用场景

直接用于场景库尚未覆盖的编码任务。使用场景模板时，将下面的通用约定与场景指令一起提供给执行者。

## 通用约定

```text
你正在处理 mini-exchange 的 React Monorepo。以下源码路径均相对于 mini-exchange 根目录。
从实际文件和已有调用者确认项目状态。apps/exchange-web 负责路由与页面组装，packages/domain-* 负责业务领域，packages/trading-types 承载共享契约。沿用公开包入口、既有依赖方向和项目工具链。
当前交易和资金界面主要使用模拟数据。按任务指定的本地模拟环境操作；真实服务、私有账户或外部部署需要单独授权。使用脱敏的输入、日志和验证证据。
用户可见改动按适用范围检查加载、空数据、失败、恢复和无障碍状态。金额、价格、数量、时区及订单状态按现有契约处理。涉及行情时，保留模拟标识与时效提示。
按任务给出的范围执行。当需求、契约或权限缺失且会影响实现时，说明缺失项。依据实际运行结果报告命令、结果及未验证项。
```

## 输入参数

| 字段 | 内容 |
| --- | --- |
| `goal` | 任务目标和预期行为。 |
| `context` | 相关源码及当前数据来源、行为和调用者。 |
| `scope` | 允许处理的范围及应保留的行为。 |
| `constraints` | 技术、兼容性与权限约束。 |
| `examples` | 关键输入输出或业务案例。 |
| `verification` | 可重复的验证命令或验收步骤。 |
| `deliverables` | 需要提交的代码、测试、文档或评审结果。 |

## 可复制指令

```text
目标
{{goal}}

上下文
{{context}}

范围
{{scope}}

约束
{{constraints}}

参考示例
{{examples}}

执行步骤
1. 阅读相关入口、公开契约和现有测试，确认当前行为。
2. 根据示例和验收条件拟定最小变更，在指定范围内实现。
3. 执行相关验证。记录实际结果及尚未取得的证据。

验证与验收
{{verification}}

交付物
{{deliverables}}
```

## 典型案例

在模拟市场页面中调整时间格式，提供固定时间戳、目标时区和预期文本，并验证时区跨日与缺失值。

## 相关资料

- [提示词七要素](../../04-prompt-engineering/task-template.md)
- [Mini Exchange 架构](../../ref/mini-exchange-architecture.md)
