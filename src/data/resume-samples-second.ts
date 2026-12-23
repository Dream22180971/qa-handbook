/**
 * 10 份基础模板的第二套虚构示例（示例 B）。
 * 与每份模板的主示例（示例 A）保持同一人群，但经历侧重不同：
 * 无实习、研一在读、非科班理科、财务转行、运维转行、Java 自动化、金融业务线、中间件性能、Agent 评测、ToB SaaS 质量体系。
 * 全部姓名、学校、公司、项目与数字均为虚构教学数据，邮箱统一使用 example.com。
 */
import type { ResumeContent } from './resume-templates.ts';

export interface SecondSample {
  hint: string;
  content: ResumeContent;
}

export const SECOND_SAMPLES: Record<string, SecondSample> = {
  'resume-fresh-grad-qa': {
    hint: '无实习，开源 Issue 复现 + 课程项目',
    content: {
      basic: {
        name: '陈知远',
        target: '软件测试工程师（校招）',
        status: '2027 届应届生 · 可参加校招',
        phone: '137 0000 0000',
        email: 'chen.zhiyuan@example.com',
        city: '武汉',
        links: 'github.com/example-chen',
      },
      education: [
        {
          time: '2023.09 – 2027.06',
          org: '南湖理工大学',
          role: '计算机科学与技术 · 本科',
          detail:
            '主修课程：软件测试、操作系统、计算机网络、Java 程序设计\n校级程序设计竞赛二等奖（2025）\n担任软件测试课程助教，协助整理 2 轮实验用例模板',
        },
      ],
      projects: [
        {
          time: '2026.03 – 2026.08',
          org: '开源记账项目 Issue 复现与回归（个人贡献）',
          role: '测试贡献者',
          detail:
            '在小程序端复现 9 个用户反馈问题，补充最小复现步骤与设备信息\n提交 4 个修复后的回归验证记录，并整理 1 份常见问题排查清单\n用 Pytest 为 2 个接口补充 10 条异常参数用例',
        },
        {
          time: '2025.09 – 2026.01',
          org: '图书借阅系统（课程项目）',
          role: '测试与质量负责',
          detail:
            '依据需求拆分 64 条测试点，设计 45 条用例并完成冒烟与回归执行\n使用 JMeter 对登录接口做 20 并发验证，记录响应时间并说明测试环境限制',
        },
      ],
      work: [],
      skills: [
        '测试基础：等价类、边界值、场景法、缺陷生命周期',
        '工具：Postman、JMeter、Git、Linux 常用命令、MySQL 基础查询',
        '编程：Java 基础、Python 基础与 Pytest 用例编写',
        '协作：GitHub Issue 跟踪、Markdown 文档',
      ],
      awards: ['校级程序设计竞赛二等奖', '英语 CET-6（498 分）'],
      selfEval:
        '计算机专业应届生，通过开源项目贡献与课程项目积累了从复现、设计用例到回归验证的完整练习。可接受从功能测试做起，持续补强接口自动化。',
    },
  },
  'resume-intern-qa': {
    hint: '研一在读，实验室项目 + 测试助教',
    content: {
      basic: {
        name: '许清和',
        target: '测试实习生',
        status: '研一在读 · 每周可到岗 3 天，可实习 6 个月',
        phone: '136 0000 0000',
        email: 'xu.qinghe@example.com',
        city: '南京',
        links: 'github.com/example-xu',
      },
      education: [
        {
          time: '2025.09 – 2028.06',
          org: '钟山大学',
          role: '软件工程 · 硕士在读',
          detail:
            '研究方向：软件质量与测试\n本科：信息管理与信息系统（2021.09 – 2025.06）\n担任软件测试课程助教，协助批改 60 份实验报告并整理高频错误清单',
        },
      ],
      projects: [
        {
          time: '2025.10 – 2026.06',
          org: '在线判题系统（实验室项目）',
          role: '测试与文档',
          detail:
            '为题目提交与判题模块设计 58 条测试点，覆盖超时、编译错误、重复提交与权限\n使用 Pytest 编写 18 条接口用例，配合日志定位 5 个边界问题\n整理测试环境搭建步骤，供 3 位新同学复用',
        },
        {
          time: '2026.07 – 2026.09',
          org: 'Todo 应用 Web 自动化练习（个人）',
          role: '独立完成',
          detail:
            '用 Playwright 编写 12 条端到端用例，覆盖新增、编辑、删除与筛选\n将用例接入 GitHub Actions，了解失败截图与报告输出',
        },
      ],
      work: [],
      skills: [
        '测试基础：等价类、边界值、场景法、接口测试基础',
        '工具：Postman、Git、Linux 常用命令、MySQL、Playwright',
        '编程：Python（Pytest 参数化用例）、Java 基础',
        '文档：测试计划、用例表格、缺陷报告',
      ],
      awards: ['研究生一等学业奖学金（2025）'],
      selfEval:
        '软件工程硕士在读，有实验室项目测试与测试助教经历，习惯把测试点、结果和问题写成可复用的文档。希望找一份能参与真实项目与自动化建设的测试实习。',
    },
  },
  'resume-fresh-grad-non-cs': {
    hint: '数学专业，靠自学与数据核对练习',
    content: {
      basic: {
        name: '沈遥',
        target: '软件测试工程师（校招）',
        status: '2026 届毕业生 · 可立即到岗',
        phone: '135 0000 0000',
        email: 'shen.yao@example.com',
        city: '成都',
        links: 'github.com/example-shen',
      },
      education: [
        {
          time: '2022.09 – 2026.06',
          org: '锦城师范学院',
          role: '数学与应用数学 · 本科',
          detail:
            '主修课程：概率论、数理统计、Python 程序设计（选修）、数据库原理（选修）\n毕业论文：基于 Python 的成绩数据清洗与一致性核对',
        },
      ],
      projects: [
        {
          time: '2026.02 – 2026.05',
          org: '校园选课系统测试练习（自学）',
          role: '独立完成',
          detail:
            '按需求整理 40 条测试点，设计 36 条用例覆盖选课冲突、容量上限与退课重选\n使用 Postman 验证 10 个接口的参数与异常返回，记录 12 个问题及复现步骤\n用 SQL 核对课表与选课记录的一致性，整理 6 条核对 SQL',
        },
        {
          time: '2025.10 – 2025.12',
          org: '毕业设计数据核对脚本',
          role: '独立完成',
          detail:
            '用 Python 对 2,000 条成绩记录做缺失、重复与范围校验，输出差异清单\n编写 15 条校验规则及说明文档',
        },
      ],
      work: [],
      skills: [
        '测试基础：等价类、边界值、场景法、缺陷报告要素',
        '数据与工具：MySQL 查询、Postman、Git、Linux 基础命令',
        '编程：Python（读写文件、处理表格、Pytest 入门）',
        '通用：逻辑分析、文档整理、问题复现步骤描述',
      ],
      awards: ['校级数学建模竞赛二等奖（2024）', '普通话二级甲等'],
      selfEval:
        '数学专业应届生，通过自学与练习项目掌握功能测试、接口验证与 SQL 核对，擅长把数据问题拆成可验证的规则。希望从功能测试做起，用半年时间补齐自动化与项目经验。',
    },
  },
  'resume-career-transition-qa': {
    hint: '财务背景，参与过系统 UAT',
    content: {
      basic: {
        name: '顾安然',
        target: '软件测试工程师（功能测试）',
        status: '3 年财务经验 · 考虑转行 · 1 个月内到岗',
        phone: '134 0000 0000',
        email: 'gu.anran@example.com',
        city: '上海',
        links: 'github.com/example-gu',
      },
      education: [
        {
          time: '2019.09 – 2023.06',
          org: '华东财经学院',
          role: '会计学 · 本科',
          detail: '主修课程：会计学原理、财务管理、管理信息系统',
        },
      ],
      projects: [
        {
          time: '2026.06 – 2026.09',
          org: '报销审批系统测试练习（个人）',
          role: '独立完成',
          detail:
            '对照 3 个业务流程设计 48 条用例，覆盖金额校验、审批流转、重复提交与权限\n用 Postman 验证 12 个接口，提交 15 条缺陷记录（含复现步骤、预期与实际）\n用 SQL 核对报销单与审批流水状态一致',
        },
        {
          time: '2026.03 – 2026.05',
          org: '记账 App 探索式测试',
          role: '独立完成',
          detail: '按 Charter 执行 3 轮探索，记录 9 个交互与数据问题\n整理测试记录与优先级建议',
        },
      ],
      work: [
        {
          time: '2023.07 – 至今',
          org: '澄江物流',
          role: '财务专员 / 报销审核',
          detail:
            '负责每月 300+ 笔费用报销审核，按制度核对金额、票据与审批流程，累计发现 40+ 笔异常单据\n参与财务系统上线 UAT：编写 25 条业务场景用例，跟踪 12 个问题到关闭\n用 Excel 建立对账表，核对业务系统与总账数据差异',
        },
      ],
      skills: [
        '测试基础：等价类、边界值、场景法、缺陷生命周期',
        '工具：Postman、MySQL、Excel 数据核对、Git 基础命令',
        '业务：费用报销、对账、审批流程与财务内控',
        '协作：Issue 跟踪、测试记录与跨部门沟通',
      ],
      awards: ['初级会计职称（2020）'],
      selfEval:
        '3 年财务与报销审核经验，参与过财务系统 UAT，熟悉业务规则与对账口径。近半年完成系统测试练习并掌握用例设计与接口验证。希望转型功能测试，把业务严谨性转化为测试设计与数据核对能力。',
    },
  },
  'resume-dev-ops-to-qa': {
    hint: '运维转测试，强在环境与监控',
    content: {
      basic: {
        name: '梁辰',
        target: '测试工程师 / 测试开发（运维背景）',
        status: '6 年运维经验 · 考虑转行 · 1 个月内到岗',
        phone: '133 0000 0000',
        email: 'liang.chen@example.com',
        city: '杭州',
        links: 'github.com/example-liang',
      },
      education: [
        {
          time: '2016.09 – 2020.06',
          org: '东湖理工学院',
          role: '网络工程 · 本科',
          detail: '主修课程：计算机网络、操作系统、Linux 系统管理、数据库原理',
        },
      ],
      projects: [
        {
          time: '2026.05 – 2026.09',
          org: '订单服务稳定性测试实践（个人）',
          role: '独立完成',
          detail:
            '用 k6 模拟 100 并发下单，采集响应时间与错误率并做趋势对比\n通过日志与监控排查连接池耗尽与慢查询，整理问题定位记录\n用 Pytest 编写 15 条接口健康检查与参数校验用例',
        },
      ],
      work: [
        {
          time: '2020.07 – 至今',
          org: '云杉数科',
          role: '运维工程师',
          detail:
            '负责 60+ 台 Linux 服务器与 3 套业务环境的部署、监控与故障处理\n搭建 Prometheus + Grafana 监控与告警，整理 15 条核心告警规则\n编写部署与巡检脚本（Shell / Python），把日常巡检从 40 分钟缩短到 10 分钟\n参与 4 次发布保障与故障复盘，输出根因与改进项',
        },
      ],
      skills: [
        '测试能力：接口测试（Postman、Pytest）、性能压测（k6）、缺陷与问题定位',
        '环境与稳定性：Linux、Shell、Docker 基础、Prometheus/Grafana、日志排查',
        '编程：Python（脚本、Pytest）、SQL 基础',
        '协作：故障复盘、发布流程、变更与告警管理',
      ],
      awards: [],
      selfEval:
        '6 年运维经验，熟悉环境、监控与故障排查，近半年系统学习测试设计并完成接口与稳定性测试练习。希望转向测试 / 测试开发，用环境与定位能力切入接口测试与稳定性保障。',
    },
  },
  'resume-automation-qa': {
    hint: 'Java 技术栈，接口 + App UI 自动化',
    content: {
      basic: {
        name: '秦朗',
        target: '自动化测试工程师 / 测试开发工程师',
        status: '3 年经验 · 在职，考虑机会',
        phone: '138 0000 0000',
        email: 'qin.lang@example.com',
        city: '深圳',
        links: 'github.com/example-qin',
      },
      education: [
        {
          time: '2019.09 – 2023.06',
          org: '南粤工业大学',
          role: '软件工程 · 本科',
          detail: '主修课程：面向对象程序设计、数据库、软件测试、计算机网络',
        },
      ],
      projects: [
        {
          time: '2025.06 – 2025.12',
          org: '测试数据工厂（内部工具）',
          role: '设计与开发',
          detail:
            '为接口自动化提供可复用的测试数据生成与清理机制，支持 12 个业务接口\n将接口用例的平均准备时间从 15 分钟缩短到 3 分钟（示例测算）',
        },
      ],
      work: [
        {
          time: '2023.07 – 至今',
          org: '白鹭科技（移动业务）',
          role: '自动化测试工程师',
          detail:
            '负责客户端核心流程的接口与 UI 自动化建设，维护 180+ 条自动化用例\n基于 Java + TestNG + RestAssured 封装接口测试框架（请求封装、数据驱动、断言库）\n使用 Appium 覆盖 3 个核心流程的 Android UI 自动化，接入 Jenkins 每日构建\n推动失败用例分类与 Flaky 治理，自动化稳定通过率由 82% 提升到 95%（示例口径：连续 4 周统计）',
        },
      ],
      skills: [
        '自动化：Java、TestNG、RestAssured、Appium、Selenium 基础',
        '接口与协议：HTTP、Postman、Charles 抓包、JSON 校验',
        '工程化：Jenkins、GitLab CI、Git、Docker 基础、Maven',
        '测试基础：接口测试、UI 自动化、用例设计、缺陷分析',
      ],
      awards: [],
      selfEval:
        '3 年移动端自动化测试经验，熟悉 Java 测试栈与持续集成，关注用例稳定性与维护成本。希望继续在测开方向深入，补强服务端性能与服务治理实践。',
    },
  },
  'resume-qa-manual-1-3y': {
    hint: '金融业务线，批量与对账测试',
    content: {
      basic: {
        name: '罗青禾',
        target: '功能测试工程师',
        status: '2 年经验 · 在职，考虑机会',
        phone: '139 0000 0000',
        email: 'luo.qinghe@example.com',
        city: '南京',
        links: 'github.com/example-luo',
      },
      education: [
        {
          time: '2020.09 – 2024.06',
          org: '江北信息工程学院',
          role: '信息管理与信息系统 · 本科',
          detail: '主修课程：数据库原理、管理信息系统、软件测试基础、Python 程序设计',
        },
      ],
      projects: [
        {
          time: '2025.08 – 2025.11',
          org: '历史数据迁移验证',
          role: '测试执行与核对',
          detail:
            '对比迁移前后 20 万条样本的关键字段，编写 8 条 SQL 核对规则\n整理差异清单与修复复测记录',
        },
      ],
      work: [
        {
          time: '2024.07 – 至今',
          org: '安澜科技（金融业务线）',
          role: '功能测试工程师',
          detail:
            '负责保全与批处理模块的功能与回归测试，累计设计并维护 420+ 条用例\n针对月末批量任务设计 30 条场景，覆盖幂等、断点续跑与异常回滚\n使用 SQL 核对业务流水与汇总报表，定位 6 个数据不一致问题\n参与 12 次版本发布验证，输出测试报告与风险说明',
        },
      ],
      skills: [
        '测试基础：等价类、边界值、场景法、状态迁移、回归策略',
        '数据核对：MySQL 多表查询、Excel 对账、批量任务结果验证',
        '工具：Postman、Jira、Git、Linux 常用命令',
        '业务：保全流程、批处理调度与对账口径',
      ],
      awards: [],
      selfEval:
        '2 年金融业务线功能测试经验，熟悉批量任务、数据核对与版本验证。希望继续在复杂业务系统测试方向积累，并逐步补充接口自动化能力。',
    },
  },
  'resume-qa-performance': {
    hint: '微服务性能，GC 与慢 SQL 定位',
    content: {
      basic: {
        name: '唐予安',
        target: '性能测试工程师',
        status: '3 年经验 · 在职，考虑机会',
        phone: '135 0000 0000',
        email: 'tang.yuan@example.com',
        city: '广州',
        links: 'github.com/example-tang',
      },
      education: [
        {
          time: '2019.09 – 2023.06',
          org: '岭南理工大学',
          role: '计算机科学与技术 · 本科',
          detail: '主修课程：操作系统、计算机网络、数据库、Java 程序设计',
        },
      ],
      projects: [
        {
          time: '2025.03 – 2025.09',
          org: '消息推送服务长稳测试',
          role: '独立完成',
          detail:
            '设计 12 小时稳定性测试，监控内存、连接数与消息堆积\n注入下游超时与重启故障，验证重试、幂等与恢复时间\n输出容量建议与告警阈值',
        },
      ],
      work: [
        {
          time: '2023.07 – 至今',
          org: '远山科技',
          role: '性能测试工程师',
          detail:
            '负责网关与营销服务性能测试，输出 9 份含口径说明的测试报告\n使用 JMeter 与 k6 设计阶梯加压与混合场景，覆盖 200–2,000 并发\n结合 JFR、Arthas、慢 SQL 日志定位 5 处瓶颈（GC 停顿、线程池队列堆积、索引缺失）\n用 Python 汇总压测数据并自动生成 P95/P99 与错误率对比表',
        },
      ],
      skills: [
        '压测工具：JMeter、k6、wrk 基础',
        '定位与分析：JFR、Arthas、Prometheus/Grafana、日志检索、慢 SQL',
        '系统基础：Linux、Java 基础、MySQL、Redis、消息队列',
        '编程：Python 数据处理与报告生成',
      ],
      awards: [],
      selfEval:
        '3 年服务端性能测试经验，习惯先确认口径与环境，再用监控与日志证据定位瓶颈。希望在稳定性治理与性能工程方向继续深入。',
    },
  },
  'resume-ai-eval': {
    hint: 'Agent 与多轮对话评测、安全测试集',
    content: {
      basic: {
        name: '江叙白',
        target: 'AI 评测工程师 / Agent 评测',
        status: '2 年经验 · 在职，考虑机会',
        phone: '137 0000 0000',
        email: 'jiang.xubai@example.com',
        city: '北京',
        links: 'github.com/example-jiang',
      },
      education: [
        {
          time: '2020.09 – 2024.06',
          org: '北辰理工大学',
          role: '人工智能 · 本科',
          detail: '主修课程：机器学习、自然语言处理、Python 程序设计、概率论',
        },
      ],
      projects: [
        {
          time: '2025.11 – 2026.05',
          org: 'Agent 任务评测与安全测试集',
          role: '评测设计',
          detail:
            '设计 60 条只读工具任务与 25 条提示注入 / 越权测试用例\n建立评测报告模板，记录环境、输入、工具轨迹与判定依据\n对高风险用例增加人工复核与授权边界说明',
        },
      ],
      work: [
        {
          time: '2024.07 – 至今',
          org: '松果智能',
          role: 'AI 应用测试工程师',
          detail:
            '负责智能助手多轮对话与工具调用功能的测试与评测\n维护 200+ 条评测集，覆盖任务完成、多轮改写、拒答与越权请求\n设计任务完成率、工具调用准确率与步骤冗余度指标，并进行人工复核抽检\n整理失败样本归因（理解错误、参数错误、工具超时、循环调用），推动回归集更新',
        },
      ],
      skills: [
        '评测设计：评测集构建、评分规则、人工复核与一致性抽检',
        'Agent 评测：工具调用、轨迹分析、任务完成率、失败归因',
        '测试能力：Python、Pytest、接口测试、SQL',
        '安全边界：提示注入、越权与数据外泄的授权测试',
      ],
      awards: [],
      selfEval:
        '2 年 AI 应用测试经验，熟悉多轮对话与 Agent 工具调用评测，重视评测口径与人工复核。希望深耕 Agent 评测工程化与线上质量监控。',
    },
  },
  'resume-qa-lead': {
    hint: 'ToB SaaS，质量体系从 0 到 1',
    content: {
      basic: {
        name: '程景行',
        target: '测试经理 / 质量效能负责人',
        status: '9 年经验 · 在职，考虑机会',
        phone: '136 0000 0000',
        email: 'cheng.jingxing@example.com',
        city: '杭州',
        links: 'github.com/example-cheng',
      },
      education: [
        {
          time: '2012.09 – 2016.06',
          org: '钱塘理工大学',
          role: '软件工程 · 本科',
          detail: '主修课程：软件工程、数据库、计算机网络、项目管理',
        },
      ],
      projects: [
        {
          time: '2025.02 – 2025.10',
          org: '客户验收质量改进专项',
          role: '项目负责人',
          detail:
            '梳理 20 个高频客户问题，归类为配置、数据迁移与权限 3 类根因\n推动交付检查单与验收用例模板，减少重复问题；对例外场景明确责任人',
        },
      ],
      work: [
        {
          time: '2018.04 – 至今',
          org: '云帆软件（ToB SaaS）',
          role: '测试负责人 / QA Manager',
          detail:
            '负责 6 人测试团队与 4 条产品线的质量保障，覆盖 Web、移动端与开放接口\n从 0 搭建测试体系：需求评审准入、用例库分级、提测冒烟门禁与发布检查单\n推动接口自动化与 CI 集成，核心回归自动化覆盖从 0 提升到 60%+（示例口径）\n建立客户问题复盘与缺陷逃逸分析机制，季度复盘输出改进项并跟踪关闭\n参与团队招聘与培养，制定新人 30/60/90 天上手计划',
        },
      ],
      skills: [
        '测试管理：测试策略、计划与资源协调、风险管理、复盘改进',
        '质量效能：质量度量口径、发布门禁、自动化与 CI 落地',
        '技术基础：接口测试、SQL、基础性能测试与问题定位',
        '协作：跨团队推动、客户问题处理、团队培养',
      ],
      awards: [],
      selfEval:
        '9 年测试经验、其中 5 年团队与质量体系建设经验，擅长在 ToB 复杂交付场景中把质量要求落到流程与检查单。希望继续在测试管理与质量效能方向发展。',
    },
  },
};
