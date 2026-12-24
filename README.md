# 软件测试入门手册（QA Handbook）

[![Website](https://img.shields.io/badge/website-qatest.seanwalter.cn-1f2937)](https://qatest.seanwalter.cn/) [![Astro](https://img.shields.io/badge/Astro-5.18-bc52ee)](https://astro.build/) [![License: MIT](https://img.shields.io/badge/license-MIT-22c55e)](LICENSE) [![Content: CC BY-NC-SA 4.0](https://img.shields.io/badge/content-CC%20BY--NC--SA%204.0-f59e0b)](CONTENT-LICENSE.md)

面向零基础到中级测试工程师的软件测试教材与资料站：八卷四十一章，配套在线阅读资料、示例、本地工具箱、可下载模板、术语表、能力矩阵、岗位转岗指南、场景面试题、业务场景专题与可运行开源实验项目。学术纸面风格，全站静态公开、可索引。

- 线上站点：<https://qatest.seanwalter.cn>
- 开源仓库：<https://github.com/Dream22180971/qa-handbook>
- 代码许可：[MIT](LICENSE)；教材与资料内容许可：[CC BY-NC-SA 4.0](CONTENT-LICENSE.md)

## 当前版本（v0.11）

- 教材：8 卷 41 章（`/learn/`），含学习目标、正文、图示、练习题与参考答案、参考来源
- 示例库：`/examples/`（4 个按章索引的代码示例）
- 岗位与转岗指南：`/career/`（岗位日常、六个方向、三条路径、五类转岗路线、招聘信息怎么看）
- 能力矩阵：`/skills/`（4 级 × 6 维 + 三条发展路径）
- 术语表：`/glossary/`（46 条，中英对照，可实时筛选）
- 工具箱：`/tools/`（10 个浏览器本地工具）
- 资料中心：`/resources/`（52 份规范、检查清单、提示词、模板、简历模板、测试数据、配置与实验项目，均可在线阅读、复制、下载和切换；4 份文档模板提供 Markdown + Word + Excel，`python scripts/build-resource-docx.py` 可从 Markdown 重新生成 Word）
- 简历模板与在线编辑器：`/resume/`（33 份测试岗简历模板：应届生 3、转行 2、社招 1–3 年 4、进阶 3–5 年 2、资深 5–10 年 3、专项 2（安全 / 数据）、行业 16（游戏 / 金融 / 支付 / 电商 / 直播 / 车载 / 医疗 / 物联网 / ToB SaaS / 物流 / 政企信创 / 在线教育 / 社交内容 / 通信 / 工业能源 / 航空航天）、英文 1，每份附 2 套虚构示例共 66 套，均提供 Markdown 在线阅读与 Word 空白模板下载）；`/resume/editor/` 可切换模板、3 种版式与 5 种配色、调整区块顺序与显示、实时 A4 预览与投递前自查、可选本机照片，草稿只存本机浏览器，支持打印/另存 PDF、下载 Markdown（不提供账号、云同步与 JSON 导入导出）；模板由 `npm run build:resumes` 从 `src/data/resume-templates.ts`、`resume-templates-extra.ts`、`resume-samples-second.ts` 生成 Markdown 与 Word
- 按任务找方法：`/tasks/`（8 个高频测试任务：需求评审、用例设计、接口自动化、缺陷回归、提测报告、多端测试、AI 产品/Agent 评测与安全、性能稳定性；每项附步骤、交付物、自查清单及相关章节/提示词/工具/资料/案例）
- 按背景学习路线：`/learn/` 顶部 3 条路线（零基础转行、在职功能测试补强、开发/后端转测开与 AI；约 78 / 69 / 123 学时的线路章节累加，含阶段产出与已有基础提醒）
- 章节过关自查：41 章每章 3 条折叠式自查问题（共 123 条），独立于练习题；检查能否脱离正文解释、识别误区并迁移到新场景
- 实训中心：`/practice/`（面试自测、业务场景与实验项目三个入口）
  - 场景面试题与自评：`/interview/`（36 道场景题，6 类能力，附参考思路、追问、扣分点与章节；10 题本地自评只存当前浏览器，支持分类/难度/关键词筛选与锚点直达）
  - 业务场景测试专题：`/business/`（支付与订单、IM 与消息、SaaS 多租户；每篇含业务链路、风险地图、可勾选检查表、场景推演、章节/面试/任务/案例关联与参考来源；勾选只存当前浏览器）
  - 可运行实验项目：`/lab/`（Mini Order Lab：Node 接口服务、9 条接口测试、5 条 Playwright E2E、12 条 AI 工单分诊评测样本；公开仓库 `https://github.com/Dream22180971/mini-order-lab` 与 ZIP `/resources/mini-order-lab.zip`；源码在 `labs/mini-order-lab/`，`npm run build` 的 `prebuild` 自动重新打包 ZIP）
- 实战案例：`/cases/`（3 份脱敏项目复盘：单人全流程测试、第三方渠道数据透传反假通过、QA Agent 协作与证据门禁；附数据口径、适用边界与检查表，关联 20 个章节页脚）
- 访问统计：Cloudflare Web Analytics 汇总统计（不关联账号、不用于跨站画像）；可选配置 Umami Cloud 统计来源与 UTM（设置 `PUBLIC_UMAMI_WEBSITE_ID`，见 `.env.example`）；章节阅读/点赞由 Pages Function（同域 `/api/chapter-stats`）+ Cloudflare D1 累计，备用 Worker 同步提供同域接口；D1 中保留历史导入时的 1024 基线，接口对外返回扣除基线后的真实计数
- 站内搜索：`/search/`（含 41 章、8 个任务、3 条学习路线、36 道面试题、3 个业务专题、52 份资料、10 个工具、46 条术语与 3 份案例）
- SEO/GEO：sitemap、JSON-LD、`llms.txt`、`llms-full.txt`、`robots.txt`、IndexNow

## 技术栈

- Astro 5 + MDX（静态输出）
- 自托管 Noto Serif SC 字体（`@fontsource/noto-serif-sc`，不依赖 Google Fonts）
- 工具页使用原生 TypeScript 脚本，纯浏览器本地运行，无账号系统；Pages Function 与备用 Worker 提供同域章节统计接口（Cloudflare D1）
- 章节统计表结构在 `worker/schema.sql`：`chapter_stats(slug, views, likes_base)` + `chapter_likes(slug, visitor_id)`；点赞按 `(slug, visitor_id)` 主键幂等去重

## 本地开发

```bash
npm install
npm run dev      # http://localhost:4321
npm run check    # astro check
npm run build    # 输出到 dist/
 npm run preview  # 预览构建产物
 npm run deploy   # check + build + Cloudflare Pages + 备用 Worker + D1 快照到 KV + IndexNow
 npm run backup   # 单独把当前 D1 统计快照写入 KV
 npm run build:resumes  # 从 src/data/resume-templates.ts 等重新生成 33 份简历 Markdown 与 Word
 ```
 
 ### 可选：本机环境变量

- `PUBLIC_UMAMI_WEBSITE_ID`：在 [Umami Cloud](https://cloud.umami.is/) 创建站点后填入；未设置时不加载 Umami 脚本，关于页隐私说明只展示 Cloudflare Web Analytics
- `PUBLIC_UMAMI_SCRIPT_URL`：可选，默认 `https://cloud.umami.is/script.js`；自托管 Umami 时可覆盖
- `PUBLIC_ASSET_PREFIX`：可选，独立静态资源域名前缀（如 `https://static.example.com`）；设置后 `_astro/*` 资源改从该域名加载并在页面中自动添加 `preconnect`，留空则与主站同域

### D1 初始化与统计迁移

```bash
# 新环境首次建库（已有数据库可跳过）
wrangler d1 create qa-handbook-stats
wrangler d1 execute qa-handbook-stats --remote --file=worker/schema.sql

# 本地开发库
wrangler d1 execute qa-handbook-stats --local --file=worker/schema.sql
```

本地开发无需 KV；`QA_HANDBOOK_KV` 现在只作为统计快照备份的冷存储，由备用 Worker 的定时任务每周一写入 `qa:backup:stats:YYYY-MM-DD`（保留 90 天）和 `qa:backup:stats:latest`；每次 `npm run deploy` 结束前也会用 `scripts/backup-stats.mjs` 写一份快照。

## 目录结构

```
src/
  config.ts              站点名称、描述、域名、版本（部署换域名改这里）
  content/book/*.mdx     教材正文（文件名 = 章节注册表的 slug）
  data/
    chapters.ts          卷章单一注册表（驱动卷数/章数、折叠卷卡、封面、搜索与 llms.txt）
    glossary.ts          术语
    skills.ts            能力矩阵与职业路径
    career.ts            岗位说明、转岗路线、FAQ
    tools.ts             工具注册表
    resources.ts         资料注册表
    examples.ts          示例代码
    changelog.ts         更新记录与路线图
  components/            插图、图标、Callout、练习题等组件
  layouts/               基础布局、内页布局、教材阅读布局、工具布局
  pages/                 所有页面与端点（search-index.json、robots.txt、llms.txt）
  styles/                学习工作台 / 荧光标记样式（含深色模式与统一章节封面）
public/resources/        可下载的模板、测试数据与配置
```

## 新增一章 / 新增一卷

卷数和章数没有写死：`src/config.ts`、首页、页脚、教材地图与页面对话都读取 `VOLUMES / CHAPTERS` 自动计算，后续可以继续追加新卷或新章节。

- **新增章节**：在 `src/data/chapters.ts` 的 `CHAPTERS` 添加条目（`number` 连续、`volume` 指向所属卷、`slug`、标题、简介、层级、学时、先修、产出、`published: true`），再补对应 MDX 正文。
- **新增整卷**：在 `VOLUMES` 追加新卷（`id` 递增、`numeral`、`name`、`lead`、`level`）。新卷会自动进入首页折叠卷卡、教材地图、学习路线图、搜索索引与 llms 文件；当前 1–8 卷在 `src/styles/global.css` 中配置了独立配色与封面图案，`ChapterCover.astro` 按卷号循环取色。
- `published: false` 的章节会显示「编写中」且不生成文章页；`published: true` 后才出现在首页、搜索、sitemap 与 `llms-full.txt`。
- 分享图 `public/og.png` 与更新计划 `ROADMAP` 是静态快照，增章或发布新批次后记得同步更新。

正文编写步骤：

1. 在 `CHAPTERS` 登记章节后，新建 `src/content/book/<slug>.mdx`，在开头导入组件：

```mdx
---
title: 章节标题
---
import Callout from '../../components/Callout.astro';
import Problem from '../../components/Problem.astro';
import Answer from '../../components/Answer.astro';
```

3. 推荐结构：`Callout type="conclusion"` 结论先行 → 带编号的 `## 1.1` 小节 → 图（`figure-scroll` + SVG，按章编号）→ 练习题（`Problem` + `Answer`）→ 参考来源。
4. 运行 `npm run check && npm run build`，章节会自动出现在首页（默认收起的卷卡内）、教材地图、搜索、sitemap、`llms.txt` 与 AI 教学提示词中。

## 编辑原则

- 面向零基础：先给结论，示例和练习优先；术语首次出现给解释。
- 可核验：概念表述参照公开标准/官方文档，标注修订日期；不编造数据、条款号或案例。
- 中立：不承诺排名与就业结果，不导向任何机构或厂商。
- 工具生成内容仅用于测试环境；安全内容仅限授权或靶场环境。

## 开源与许可

- 源码已开源：<https://github.com/Dream22180971/qa-handbook>（`master` 分支）。
- **代码**（`worker/`、`scripts/`、`src/` 程序代码与配置等）：MIT License，全文见 [LICENSE](LICENSE)。
- **教材与资料内容**（章节正文、图示、题目、术语、案例文案、模板与测试数据等）：CC BY-NC-SA 4.0，详见 [CONTENT-LICENSE.md](CONTENT-LICENSE.md)。
- `labs/mini-order-lab/` 实验项目代码按其自带的 MIT License；第三方商标、标准名称与引用来源归原权利人。
- 欢迎在修复代码、链接或排版问题的 PR 中说明改动范围；内容纠错与站点建议可继续提交到反馈仓库。提交前请遵守 `src/content/book/` 的编辑原则：可核验、不编造、不泄露真实客户与内部信息。

## 纠错与反馈

- 源码仓库公开：`https://github.com/Dream22180971/qa-handbook`（MIT）；教材与资料内容采用 CC BY-NC-SA 4.0（非商业使用，详见 `CONTENT-LICENSE.md`）。
- 站点公开纠错入口使用独立反馈仓库（只放 Issue 模板）：`https://github.com/Dream22180971/qa-handbook-feedback/issues`。每章页脚的纠错链接会自动预填章节标题、链接与修订日期。
- 相关地址集中在 `src/config.ts` 的 `repoUrl`、`feedbackIssuesUrl`、`newFeedbackIssueUrl`。
- 公开仓库不包含任何部署密钥或 `.env` 文件；本地配置请复制 `.env.example`，Wrangler 登录信息由本机凭证管理。

## 部署

`astro.config.mjs` 中的 `site` 为 `https://qatest.seanwalter.cn`（`src/config.ts` 同步配置）。构建产物为纯静态目录 `dist/`。当前正式站点部署在 Cloudflare Pages 项目 `qatest-handbook`，阿里云云解析添加了 `qatest` CNAME → `qatest-handbook.pages.dev`；备用地址为 Cloudflare Workers 静态资源 `qa-handbook-site.seanwalter.workers.dev`。

## 线上部署

当前线上静态站点由 Cloudflare Pages 托管，Cloudflare Workers Static Assets 作为备用：

- 正式地址：`https://qatest.seanwalter.cn`（Cloudflare Pages 项目 `qatest-handbook`，已验证 active）
- 备用地址：`https://qa-handbook-site.seanwalter.workers.dev`（Cloudflare Worker 静态资源；随 `npm run deploy` 一并部署，使用仓库根目录 `wrangler.jsonc`）
- DNS：阿里云云解析 `qatest` CNAME → `qatest-handbook.pages.dev`；canonical、OG、sitemap 与配置均使用 `https://qatest.seanwalter.cn`
- 章节阅读量与点赞：`worker/index.js` 同时作为 Pages `_worker.js` 部署，正式站同域调用 `POST /api/chapter-stats`（不再依赖 workers.dev 域名）；备用 Worker 也提供同域接口；计数保存在 Cloudflare D1 `qa-handbook-stats`（绑定 `DB`，历史 KV 计数导入时带入了 1024 基线，D1 原始值以 1024 起算，接口返回时扣除该基线，所以页面显示的是真实累计；点赞按浏览器 localStorage 的 visitorId 幂等，可取消）
- 健康检查：`GET /api/health` 检查 D1 可查询后返回 `{"ok":true,"db":"ok","service":"qa-handbook-stats"}`（200），D1 不可用时返回 503；用于 UptimeRobot 等外部监控
- 一键部署与索引提交：`npm run deploy` 依次执行检查、构建、生成带 `_worker.js` 与 D1/KV 绑定的 Pages 生产部署、备用 Worker 部署（同时注册每周一定时备份触发器）、`scripts/backup-stats.mjs` 把 D1 统计快照写入 KV，再运行 `scripts/indexnow.mjs` 把 `dist/sitemap-0.xml` 中全部地址提交至 IndexNow（需要本机 Wrangler 已登录；可用 `WRANGLER_JS` 指定 Wrangler 入口路径）
- 缓存策略：HTML 由 `worker/index.js` 添加 300 秒浏览器缓存（`stale-while-revalidate=86400`）；`/search-index*.json`、`/llms*.txt`、`/resume/editor-samples.json` 为 600 秒；`/_astro/*` 与带日期的二维码图片为 1 年 immutable；其余规则见 `public/_headers`
- 统计备份：根目录 `wrangler.jsonc` 的 Cron Trigger `15 3 * * 1` 让备用 Worker 每周一导出 D1 统计快照到 KV `QA_HANDBOOK_KV`（`qa:backup:stats:YYYY-MM-DD` 保留 90 天 + `qa:backup:stats:latest`）；定时任务先写快照再清理过期去重与限流记录，清理失败不影响备份；每次部署也会通过 `npm run backup` 写一份快照；可选配置 `HEALTHCHECKS_PING_URL` 让定时任务完成后 ping Healthchecks.io
- 运维监控建议：UptimeRobot 免费档监控 `/`、`/learn/`、`/api/health`、`/sitemap-index.xml`（5 分钟间隔）；Cloudflare 控制台查看 Workers/Pages/D1 用量
