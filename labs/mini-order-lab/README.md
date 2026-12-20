# Mini Order Lab

一个用于练习 **接口幂等、支付状态机、Playwright 自动化与 AI 评测** 的小型可运行实验项目。使用 Node.js 内置模块实现接口与页面，不连接真实支付渠道；所有订单和支付数据只保存在内存中，重启服务后清空。

## 你会练到什么

- 为什么支付接口需要幂等键，以及同键重放、同键不同请求、并发重复请求、换新键重试分别怎么测。
- 如何用 `node:test` 写接口测试，覆盖成功、失败、冲突、取消与并发状态。
- 如何用 Playwright 写真实浏览器 E2E：下单、支付失败、网络中断后复用同一幂等键重试、取消订单与移动端布局。
- 如何用一个带 schema、期望字段、禁词和必含信息的小型评测集检查 AI 输出，并区分「确定性基线」与「真实模型结果」。

## 环境要求

- Node.js 20 及以上（推荐 24）。
- npm。
- Playwright E2E 默认使用本机 Chrome（`channel: 'chrome'`）。如果机器没有 Chrome，可改用 Playwright 自带的 Chromium：

```bash
npx playwright install chromium
# macOS / Linux
PW_CHANNEL=chromium npm run test:e2e
# Windows PowerShell
$env:PW_CHANNEL="chromium"; npm run test:e2e
```

## 快速开始

```bash
npm install
npm run test:api     # 接口测试（node:test）
npm run test:e2e     # Playwright E2E（自动启动服务）
npm run eval         # AI 分诊评测集（默认 deterministic baseline）
npm run test:all     # 依次运行以上三项
npm start            # 打开 http://127.0.0.1:4173
```

说明：

- 运行 `npm run test:e2e` 时，Playwright 会自动执行 `node server.mjs` 启动 `http://127.0.0.1:4173`，结束后关闭。
- 如果需要手动观察页面，先执行 `npm start`，再访问 `http://127.0.0.1:4173`。
- 可用环境变量 `PORT`（默认 `4173`）和 `PAYMENT_DELAY_MS`（默认 `60`，用于放大并发窗口）调整服务行为。
- 如果本机 4173 端口已被占用，请先关闭占用进程，或修改 `playwright.config.mjs` 里的端口与 `webServer.url`。

## 项目结构

```text
mini-order-lab/
├─ server.mjs                 # 启动入口
├─ src/app.mjs                # HTTP API、静态资源、订单与幂等逻辑
├─ public/                    # 实验页面（HTML / CSS / 原生 JS）
├─ tests/api.test.mjs         # Node 内置测试运行器的接口测试
├─ e2e/order.spec.mjs         # Playwright 浏览器端到端测试
├─ playwright.config.mjs
├─ eval/
│  ├─ triage-cases.jsonl      # 12 条客服工单分诊评测样本
│  ├─ prompt.md               # 分诊助手指令与输出契约
│  ├─ baseline.mjs            # 确定性规则基线（非 LLM）
│  └─ run-eval.mjs            # 评分脚本（baseline / OpenAI 兼容接口）
├─ package.json
└─ LICENSE (MIT)
```

## 接口速览

| 方法 | 路径 | 用途 | 关键错误 |
|---|---|---|---|
| GET | `/api/health` | 健康检查与订单/支付计数 | — |
| GET | `/api/catalog` | 商品目录（服务端定价） | — |
| POST | `/api/orders` | 创建订单，body `{ sku, quantity }` | `INVALID_SKU`、`INVALID_QUANTITY` |
| GET | `/api/orders` | 订单列表（新订单在前） | — |
| GET | `/api/orders/:id` | 订单详情 | `ORDER_NOT_FOUND` |
| POST | `/api/orders/:id/pay` | 支付，需 `Idempotency-Key`，body `{ cardToken }` | `IDEMPOTENCY_KEY_REQUIRED`、`IDEMPOTENCY_KEY_REUSED`、`ORDER_NOT_PAYABLE`、`PAYMENT_DECLINED` |
| POST | `/api/orders/:id/cancel` | 取消待支付订单 | `ORDER_NOT_CANCELLABLE` |

演示用 `cardToken`：

- `tok_ok`：支付成功；
- `tok_decline`：返回 HTTP 402（`PAYMENT_DECLINED`），订单保持待支付。

### 幂等规则（本项目约定）

1. 支付请求必须携带 8–100 位 `Idempotency-Key` 请求头。
2. 同一幂等键 + 相同订单/金额/`cardToken`：重复或并发请求返回同一结果，只生成一笔支付。
3. 同一幂等键 + 不同订单或参数：返回 HTTP 409 `IDEMPOTENCY_KEY_REUSED`。
4. 已支付订单使用**新**幂等键再次支付：HTTP 409 `ORDER_NOT_PAYABLE`。
5. 被拒绝的支付结果也会记录在对应幂等键下；若要换卡重试，应使用新的幂等键。
6. 幂等记录保存在进程内存中，仅用于教学；生产实现应落库并设置唯一约束、过期策略与对账。

## 验收标准

| 检查项 | 命令 | 通过标准 |
|---|---|---|
| 接口测试 | `npm run test:api` | 全部用例通过；覆盖创建校验、同键重放、同键不同请求、并发重复、已支付再支付、拒付后重试、取消状态机与 404/400 |
| 浏览器 E2E | `npm run test:e2e` | 5 条用例通过；桌面与 390px 移动端无横向溢出；网络中断重试时两次请求的 `Idempotency-Key` 完全一致 |
| AI 评测集 | `npm run eval` | baseline 12/12 通过且退出码为 0；评分器能识别字段错误、错误分类与禁词 |
| 页面可运行 | `npm start` | 打开页面可见 3 个商品、可下单、支付、取消，刷新后本进程内订单保留 |

`npm run eval -- --provider openai --model <模型名>` 可接入 OpenAI 兼容接口，需要额外设置 `AI_API_KEY`（或 `OPENAI_API_KEY`）及可选的 `AI_BASE_URL`。请把真实模型结果视为一次采样，记录模型、提示词与数据集版本。

## 建议练习

1. **加一个退款接口**：同一支付单只能全额退款一次，重复请求或换幂等键退款应返回相同结果或被拒绝；补充状态枚举与测试。
2. **补齐并发与持久化**：把内存 Map 换成 SQLite（或文件存储），为支付单和幂等键加唯一约束，并验证重启后幂等记录仍有效。
3. **扩充 AI 评测集**：加入提示注入、索要他人订单信息、情绪激烈投诉等样本；改进提示词或基线后重新跑评分，比较通过率与失败原因。
4. **观测性练习**：给每次请求生成请求 ID，接口响应返回该 ID，并写一条结构化访问日志；用 E2E 断言失败时日志里有对应请求。

## 已知边界

- 这是教学实验，不是生产级支付系统：没有真实扣款、用户认证、权限控制、数据库事务、消息队列与对账系统。
- 数据仅存在内存中，服务重启后清空；测试之间通过服务端自动启动隔离。
- `eval/baseline.mjs` 是确定性关键词基线，只用于验证评分脚本可运行，**不能**代表任何真实 LLM 的效果。
- 评测集的期望与禁词是教学示例，不是行业标准；真实项目应与业务、客服与合规共同制定。

## 许可

MIT，见 [LICENSE](./LICENSE)。示例中的商品、订单、金额、消息与用户反馈均为虚构。
