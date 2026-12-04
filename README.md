# AI Coding Foundation

## 项目背景

`mini-exchange` 定位为面向全球用户的加密货币交易所前端，采用 React Monorepo。项目把负责任的交易体验落实到产品设计中，包括清晰标识模拟数据和行情时效、在关键操作前呈现费用和风险，以及准确反馈订单和资金状态。全球化设计涵盖多语言、时区、数字格式和市场可用性。

`ai-coding-foundation` 是为 `mini-exchange` 定制的 L1「Prompt-driven Coding（提示词驱动开发）」工程资产仓库。它把应用的目录约定、领域边界、数据契约和质量要求转化为可复用的 Prompt、操作流程、评审清单和验证任务。资产目录沿用 [L1 工程资产仓库设计](ref/L1-Prompt-driven-Coding.html#ch-13)，各模块目前以文档骨架为主。

## Mini Exchange 架构概览

应用采用 Next.js App Router、React、TypeScript 和 Tailwind CSS，由 pnpm workspace 管理包、Turborepo 编排工程任务。`apps/exchange-web` 负责路由和页面组装，`packages/domain-*` 承载行情、现货、合约、钱包、账户和风险提示等领域能力。`apps/mock-market-service` 通过 HTTP 和 WebSocket 为交易页提供模拟行情，当前的交易和资金界面以模拟场景为主。

编写项目 Prompt 时，可按业务场景查找应用入口、归属包、数据来源和验证范围。全球化、行情可靠性和真实交易接入的目标设计也在同一份文档中维护。[Mini Exchange 前端架构](ref/mini-exchange-architecture.md)

## L1 工程资产

| 目录 | 资产 |
| --- | --- |
| [01-tooling](01-tooling/) | 工具评估、准入、安装、模型选用与权限 |
| [02-governance](02-governance/) | 使用规范、数据分级、安全与事件响应 |
| [03-use-cases](03-use-cases/) | 研发场景目录、风险分级和典型任务 |
| [04-prompt-engineering](04-prompt-engineering/) | 提示词规范、模式、反模式和任务模板 |
| [05-prompt-library](05-prompt-library/README.md) | 开发、调试、测试、评审、重构和文档的提示词模板、生成器与示例 |
| [06-development-sop](06-development-sop/) | 标准操作流程、不同任务模式和会话管理 |
| [07-quality](07-quality/) | 完成定义、评审清单、测试指南和 PR 模板 |
| [08-measurement](08-measurement/) | 指标口径、任务记录、试点评估和基准任务 |
| [examples](examples/) | React 功能开发、缺陷修复、单元测试和代码重构示例 |
| [training](training/) | 快速入门、工程师手册、练习与常见问题 |

[贡献指南](CONTRIBUTING.md) · [变更记录](CHANGELOG.md)
