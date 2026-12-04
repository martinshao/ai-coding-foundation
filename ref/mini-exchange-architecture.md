# Mini Exchange 前端架构

`mini-exchange` 是面向全球用户的加密货币交易所前端。当前实现以行情、现货、合约和钱包等模拟交易场景为基础，支持本地复现行情与 UI 状态。后续接入真实服务时，由服务端提供订单、账户和资金的权威状态，前端负责交互、校验提示和状态呈现。

## 当前工程结构

应用使用 Next.js App Router、React、TypeScript 和 Tailwind CSS。pnpm workspace 收录 `apps/*` 和 `packages/*`，Turborepo 编排开发、构建与质量检查。以下路径均相对于 `mini-exchange` 根目录。当前结构以本地工作树为准，包括正在开发的模拟行情服务。

| 路径 | 职责 |
| --- | --- |
| `apps/exchange-web/app/` | App Router 路由、根布局、SEO 元数据、Provider，以及交易区的加载和错误边界 |
| `apps/exchange-web/src/app-shell/` | 交易区页头和全局导航 |
| `apps/mock-market-service/` | Node.js 模拟行情服务，生成可复现的行情、维护内存历史并暴露 HTTP 和 WebSocket 接口 |
| `packages/domain-market/` | 行情列表、交易对选择、Ticker、K 线和盘口等行情组件 |
| `packages/domain-spot/`、`packages/domain-futures/` | 现货和合约交易工作区，组装委托、订单和持仓等交互 |
| `packages/domain-wallet/`、`packages/domain-account/`、`packages/domain-risk/` | 资产和保证金展示、用户菜单、合约风险提示与协议组件 |
| `packages/trading-types/` | 交易值类型、通用 API 响应、行情数据和流消息契约 |
| `packages/api-client/`、`packages/mock-stream/`、`packages/mock-data/` | 通用 HTTP 客户端、模拟行情连接和 React Hooks、静态测试数据和场景 |
| `packages/ui/`、`packages/layout/`、`packages/config/` | 通用组件、布局组件、应用配置和功能开关 |
| `packages/tsconfig/`、`packages/eslint-config/` | 工作区共享的类型检查和代码规范配置 |

行情、现货、合约和钱包由 `app/(exchange)/` 下的路由接入。现货和合约交易页都使用 `trade/[symbol]` 动态段。路由层承担页面拼装，领域包通过 `src/index.ts` 暴露组件和页面。现货复用行情和钱包组件，合约还依赖风险提示组件。跨域变更应通过已有公开入口，并检查现有消费者。通用 UI、契约和数据访问层保持独立于应用路由及领域页面，避免反向依赖。

## 当前行情链路

```mermaid
flowchart LR
    Web["Exchange Web 路由与页面"] --> Domains["现货与合约领域组件"]
    Domains --> Market["行情组件"]
    Market --> Hooks["Mock Stream Provider 与 Hooks"]
    Domains --> Hooks
    Hooks -->|"HTTP 历史 K 线"| Service["Mock Market Service"]
    Hooks -->|"WebSocket Ticker 与 K 线"| Service
    Hooks --> Types["Trading Types 契约"]
    Service --> Types
```

根布局通过 `app/providers.tsx` 注入 `MarketStreamProvider`。`useTicker` 订阅实时价格，`useKlines` 并行请求历史窗口并订阅增量。K 线增量按开盘时间更新或插入，检测到序列跳跃时重新拉取历史。连接客户端负责断线退避和恢复订阅。切换交易对或周期时，Hook 会清理旧订阅并中止旧请求。

模拟服务覆盖 `BTCUSDT` 和 `ETHUSDT`，通过固定随机种子、行情场景和时间倍率生成可复现的数据。设置 `NEXT_PUBLIC_MARKET_HTTP_URL` 与 `NEXT_PUBLIC_MARKET_WS_URL` 可以切换浏览器使用的行情地址。盘口、成交、委托、持仓和钱包的展示仍有静态模拟数据，流行情接入集中在 Ticker 和 K 线。

## 全球化与真实服务接入目标

### 国际化与地区策略

根布局当前使用固定的 `lang="en"`，页面中已有中英文文案。目标是把文案迁入按语言组织的消息资源，并统一管理路由或账户中的语言偏好。数字、时间和货币展示按用户语言与时区格式化，API 继续使用稳定的标识、十进制值和时间戳。市场可用性由账户与地区能力接口提供，语言偏好只影响展示。公开页面提供对应语言的元数据，关键控件支持键盘操作，风险与状态同时提供可读文本。

### 实时行情与降级

由数据适配层统一交易对、订阅和连接状态，领域组件消费归一化的行情数据。历史快照与实时增量按频道和时间窗口协调，补拉时保留更新的事件。覆盖乱序、重复、断线、从快照恢复以及快速切换交易对。行情过期时展示最后更新时间和连接状态。需要新鲜报价的交互以明确的可用状态提示用户，并由服务端校验操作所用的报价或规则。

### 订单、账户与资金

公开行情和账户私有数据采用独立的访问边界。真实订单通过受鉴权的交易 API 提交，服务端校验账户权限、地区可用性、交易规则和风控条件，并处理幂等。前端根据服务端回执、查询或账户事件更新委托状态。网络超时后先查询结果，再根据幂等契约决定是否重试。撮合、清算、余额和持仓结算由对应服务负责。

价格、数量和费用沿用十进制定点语义，按服务端交易规则中的精度、步长和最小委托量校验。界面在确认前展示交易方向、数量、预计费用及相关风险，提交后区分处理中、已受理、失败和成交。订单确认以服务端回执为准，日志和遥测不记录会话凭据、钱包私钥或完整账户数据。

## 本地开发与验证

在 `mini-exchange` 根目录执行 `pnpm dev` 可同时启动前端和模拟行情服务。也可分别运行 `pnpm dev:web` 与 `pnpm dev:market`。默认前端端口为 `3000`，模拟行情 HTTP 与 WebSocket 共用端口 `4100`。前端已有 Vercel 和 SST 的部署配置，模拟行情服务有独立启动入口。

根目录提供 `pnpm typecheck`、`pnpm lint`、`pnpm test` 和 `pnpm build`。编写 Prompt 时应按改动范围选择检查并记录结果。行情链路变更重点覆盖模拟服务协议、聚合边界和 Hook 更新行为。跨域变更同时验证现货与合约页面中复用的组件。

## 从架构定位 Prompt 上下文

| 场景 | 应提供的源码上下文 | 应明确的验收条件 |
| --- | --- | --- |
| React 功能开发 | 页面路由、所属领域包、共享组件和现有交互约定 | 正常、加载、空态和错误态的行为，以及受影响页面 |
| 行情问题诊断 | 行情组件、`mock-stream` Hook、`trading-types` 契约和模拟服务场景 | 可复现的交易对、周期与事件顺序，修复前后结果 |
| 单元与集成测试 | 服务端聚合或前端数据更新入口、现有用例与固定模拟数据 | 边界输入、恢复场景和实际测试结果 |
| 跨包重构 | 包公开接口、依赖声明及现货和合约等消费者 | 接口兼容性、公共行为和相关包的检查结果 |
| 全球化和风险提示 | 路由语言、格式化逻辑、领域文案或 `domain-risk` 入口 | 翻译缺失、长文案、数字和时区格式，以及风险确认状态 |

任务里应标明目标路径、当前行为、期望改动、数据来源、范围和验证命令。可直接使用 [编码任务提示词模板](../04-prompt-engineering/task-template.md)。
