# 编码任务提示词模板

复制下方代码块并替换方括号中的提示。修改任务保留 Goal、Scope 和 Verification，其他字段按实际需要填写。源码路径以 `mini-exchange` 根目录为准，任务中注明命令的运行目录。[七要素规范](prompt-standard.md#七要素) · [参考基础模板](../ref/L1-Prompt-driven-Coding.html#ch-06-03)

## 可复制模板

```markdown
## Goal 任务目标

[在什么条件下，目前发生了什么，期望看到什么。查询任务可直接填写要回答的问题。]

## Context 相关上下文

[仓库、路由、模块或入口函数，相关调用方，数据来源和可共享的复现证据。]

## Scope 变更范围

[允许改动或审阅的路径，须检查的消费者，以及应保留的行为与接口。]

## Constraints 工程约束

[适用的业务与兼容性规则，复用的公开包入口，与数据、环境或权限有关的限制。]

## Examples 参考示例

[固定输入、事件顺序、参考实现或预期输出。可填写正常与异常两条样例。]

## Verification 验证方式

[执行的命令、运行目录、环境前提和通过标准。人工验证写明触发步骤与可见结果。]

## Deliverables 交付物

[所需的代码、测试、文档或评审结论。记录改动位置、实际检查结果和未验证项。]
```

## 修复历史 K 线覆盖实时增量的完整示例

原始指令是「帮我优化 K 线，有时价格会跳回去」。改写时，把「跳回去」具体化为可复现的事件顺序，限定修改层和期望结果。以下为本地模拟任务示例。

```markdown
## Goal 任务目标

复现并修复历史请求晚到时覆盖同一时间桶实时增量的问题。历史返回后，同一时间桶保留较新的行情，同时补齐其他历史时间桶。

## Context 相关上下文

从 packages/mock-stream/src/react/useKlines.ts 入手，查阅相邻 useKlines.test.ts 和 packages/trading-types/src/market-data.ts。Hook 并行读取 HTTP 历史并订阅 WebSocket 增量。用本地模拟数据复现，实际结果由测试确认。

## Scope 变更范围

仅调整 mock-stream 的历史与实时合并逻辑及直接相关测试。保持现货和合约消费者的公开接口，以及切换交易对或周期时的请求和订阅清理行为。

## Constraints 工程约束

使用现有行情类型和协议，保持历史窗口上限。用可控的请求完成顺序复现，避免依赖墙钟计时。

## Examples 参考示例

BTCUSDT 的 1m 历史请求挂起。先收到开盘时间 T、收盘价 101 的增量，再收到含同一时间 T、收盘价 100 的旧历史。合并后 T 的收盘价为 101，旧历史中的其他时间桶仍在窗口内。

## Verification 验证方式

先用受控请求和流事件复现，确认失败由快照覆盖引起。在 mini-exchange 根目录执行 pnpm --filter @mini-exchange/mock-stream exec vitest run src/react/useKlines.test.ts 和 pnpm --filter @mini-exchange/mock-stream typecheck。检查回归用例、正常事件顺序和切换交易对后的隔离。

## Deliverables 交付物

根因证据、最小修复、回归测试、实际执行结果和未验证项。
```

同一示例也可用提示词库的 [缺陷修复参数](../05-prompt-library/examples/bug-fix/input.json) 生成。其他任务可查[场景模板](../05-prompt-library/README.md)。
