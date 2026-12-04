# Mini Exchange Prompt Library

这里维护用于 `mini-exchange` 的 L1 编码任务模板。模板根据应用源码组织上下文，用场景指令说明操作步骤、约束、验证和交付物。源码路径以 `mini-exchange` 为根，生成器命令从 `ai-coding-foundation` 根目录运行。[应用架构](../ref/mini-exchange-architecture.md) · [L1 参考指南第七章](../ref/L1-Prompt-driven-Coding.html#ch-07)

## 选择模板

| 场景 | 模板 |
| --- | --- |
| 通用任务 | [编码任务通用模板](standard/coding-task-template.md) |
| 开发 | [功能开发](development/feature-development.md)、[React 组件开发](development/component-development.md)、[API 集成](development/api-integration.md)、[纯函数开发](development/utility-function.md) |
| 调试 | [缺陷分析](debugging/bug-analysis.md)、[缺陷修复](debugging/bug-fix.md)、[回归修复](debugging/regression-fix.md) |
| 测试 | [单元测试](testing/unit-test.md)、[集成测试](testing/integration-test.md)、[边界用例分析](testing/edge-case-analysis.md) |
| 评审 | [代码评审](review/code-review.md)、[安全评审](review/security-review.md)、[性能评审](review/performance-review.md) |
| 重构 | [行为保持重构](refactoring/behavior-preserving.md)、[遗留代码分析](refactoring/legacy-code-analysis.md) |
| 文档 | [代码说明](documentation/code-explanation.md)、[接口文档](documentation/api-documentation.md) |

根因未知时先选缺陷分析。已有复现和可验证的预期时选缺陷修复。需要恢复历史行为时选回归修复，并提供已知正常的证据。

## 生成并使用 Prompt

可以手动复制通用约定及所选模板的「可复制指令」，把 `{{字段}}` 替换为任务信息。若使用生成器，先列出模板，再按 ID 输出一份空参数 JSON。填写全部字符串字段，让执行者能定位入口、理解限制并复现验证。

```bash
node 05-prompt-library/build-prompt.mjs --list
node 05-prompt-library/build-prompt.mjs --fields ME-DEV-COMPONENT
node 05-prompt-library/build-prompt.mjs ME-DEV-COMPONENT 05-prompt-library/examples/react-component/input.json
```

生成器使用 Node.js 内置模块，输出可复制的 Markdown。复制生成结果前，核对路径、模拟数据来源、授权范围和验证要求。将 Prompt 提供给能读取 `mini-exchange` 源码的执行者，按任务记录实际验证证据。[权限基线](../01-tooling/permission-baseline.md) · [数据分级](../02-governance/data-classification.md) · [完成定义](../07-quality/definition-of-done.md)

## 完整参数示例

以下是可用于生成器的任务样例，适用范围为本地模拟环境。

| 示例 | 模板 ID | 要验证的行为 |
| --- | --- | --- |
| [React 行情组件](examples/react-component/input.json) | `ME-DEV-COMPONENT` | Ticker 的连接状态、最后报价和可读提示 |
| [K 线历史接口接入](examples/api-integration/input.json) | `ME-DEV-API` | HTTP 历史请求失败、用户重试和交易对切换 |
| [K 线快照覆盖修复](examples/bug-fix/input.json) | `ME-DBG-FIX` | 历史快照晚到时保留同一时间桶内较新的增量 |

## 资产维护

每个资产用 YAML Front Matter 记录稳定的 `id`、名称、版本、维护角色、风险和状态。正文保留适用场景、输入参数、可复制指令和典型案例。每个输入字段应与指令占位符对应。当前模板为 `0.1.0` 草稿，`mini-exchange-maintainers` 是维护角色。

1. 从重复出现的研发任务提炼模板，用相同 ID 跟踪后续修订。
2. 用具有代表性的真实任务试跑，记录模板版本、工具、输入摘要、实际检查结果与返工原因。示例参数可作为试跑起点。
3. 通过 Git PR 审核场景覆盖、约束、可验证性和使用证据。通过审核后更新版本与状态。
4. 复用时按同一验证标准核对结果。收到失败案例后修订模板，或标记废弃并标明替代模板。
