---
id: ME-DEV-FEATURE
name: 功能开发
version: 0.1.0
owner: mini-exchange-maintainers
risk: task-dependent
status: draft
---

# 功能开发

## 适用场景

在已有领域内实现一项可独立验收的页面或交互能力。

## 输入参数

| 字段 | 内容 |
| --- | --- |
| `goal` | 目标与期望行为。 |
| `context` | 相关源码路径、调用链、现状和数据来源。 |
| `scope` | 允许处理的文件或包，以及应保留的行为。 |
| `constraints` | 已知工程约束、兼容性承诺和授权范围。 |
| `verification` | 可运行的检查或可观察的验收结果。 |
| `acceptance_criteria` | 用户可观察的验收条件，含适用的加载、空数据、失败和恢复状态。 |

## 可复制指令

```text
任务目标
{{goal}}

相关上下文
{{context}}

实施或审阅范围
{{scope}}

用户可观察的验收条件，含适用的加载、空数据、失败和恢复状态
{{acceptance_criteria}}

补充约束
{{constraints}}

执行步骤
1. 从 App Router 入口定位页面及所属领域包，再查找现有组件、状态来源和公开导出。
2. 把验收条件映射到 UI 状态与数据来源。路由负责组装，领域行为放入对应的 packages/domain-*。
3. 延用已有组件和业务契约。对模拟交易界面明确数据来源，对地区可用性或风险状态保留可读的文案。

验证与验收
{{verification}}

交付物
关联需求、变更文件、状态覆盖、验证结果和待确认的产品规则。
```

## 典型案例

在现货交易页为行情区增加连接状态提示，沿用行情 Hooks 暴露的状态。
