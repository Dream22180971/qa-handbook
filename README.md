# 测试新人手册（QA Handbook）

面向零基础的软件测试教材与资料站：四卷十九章，配套示例、本地工具箱、可下载模板、术语表、能力矩阵与岗位转岗指南。学术纸面风格，全站静态公开、可索引。

## 当前版本（v0.1 · MVP）

- 教材：第 1–4 章（`/learn/`），含学习目标、正文、图示、练习题与参考答案、参考来源
- 示例库：`/examples/`（4 个按章索引的代码示例）
- 岗位与转岗指南：`/career/`（岗位日常、六个方向、三条路径、五类转岗路线、招聘信息怎么看）
- 能力矩阵：`/skills/`（4 级 × 6 维 + 三条发展路径）
- 术语表：`/glossary/`（46 条，中英对照，可实时筛选）
- 工具箱：`/tools/`（10 个浏览器本地工具）
- 资料下载：`/resources/`（9 份模板/测试数据/CI 配置，含 4 份 Markdown + Excel 文档模板）
- 站内搜索：`/search/`
- SEO/GEO：sitemap、JSON-LD、`llms.txt`、`robots.txt`

## 技术栈

- Astro 5 + MDX（静态输出）
- 自托管 Noto Serif SC 字体（`@fontsource/noto-serif-sc`，不依赖 Google Fonts）
- 工具页使用原生 TypeScript 脚本，纯浏览器本地运行，无后端、无账号

## 本地开发

```bash
npm install
npm run dev      # http://localhost:4321
npm run check    # astro check
npm run build    # 输出到 dist/
npm run preview  # 预览构建产物
```

## 目录结构

```
src/
  config.ts              站点名称、描述、域名、版本（部署换域名改这里）
  content/book/*.mdx     教材正文（文件名 = 章节注册表的 slug）
  data/
    chapters.ts          四卷十九章单一注册表（驱动目录、导航、搜索、llms.txt）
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
  styles/                学术风格样式（含深色模式）
public/resources/        可下载的模板、测试数据与配置
```

## 新增一章

1. 在 `src/data/chapters.ts` 对应卷下添加章节条目（`slug`、标题、简介、层级、学时、先修、产出、`published: true`）。
2. 新建 `src/content/book/<slug>.mdx`，在开头导入组件：

```mdx
---
title: 章节标题
---
import Callout from '../../components/Callout.astro';
import Problem from '../../components/Problem.astro';
import Answer from '../../components/Answer.astro';
```

3. 推荐结构：`Callout type="conclusion"` 结论先行 → 带编号的 `## 1.1` 小节 → 图（`figure-scroll` + SVG，按章编号）→ 练习题（`Problem` + `Answer`）→ 参考来源。
4. 运行 `npm run check && npm run build`，章节会自动出现在首页、教材地图、搜索、sitemap 与 `llms.txt`。

## 编辑原则

- 面向零基础：先给结论，示例和练习优先；术语首次出现给解释。
- 可核验：概念表述参照公开标准/官方文档，标注修订日期；不编造数据、条款号或案例。
- 中立：不承诺排名与就业结果，不导向任何机构或厂商。
- 工具生成内容仅用于测试环境；安全内容仅限授权或靶场环境。

## 部署

`astro.config.mjs` 中的 `site` 暂定为 `https://qa.seanwalter.top`（`src/config.ts` 同步配置）。构建产物为纯静态目录 `dist/`，可部署到 Vercel、Cloudflare Pages 或任意静态托管。若更换域名，需同时更新这两处配置后重新构建。
