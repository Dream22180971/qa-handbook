/**
 * 5 份新增模板（专项 3 + 管理 1 + 英文 1），每份带 2 套虚构示例。
 * 与 resume-templates.ts 的 10 份基础模板合并为 15 份完整模板。
 * 全部姓名、学校、公司、项目与数字均为虚构教学数据，邮箱统一使用 example.com。
 */
import type { ResumeTemplate } from './resume-templates.ts';

export const EXTRA_TEMPLATES: ResumeTemplate[] = [
  {
    id: 'resume-game-qa',
    name: '游戏测试工程师简历模板',
    shortName: '游戏测试工程师',
    audience: '行业',
    stage: '游戏 / 功能与兼容',
    summary: '面向游戏功能、兼容性与体验测试岗位：写清品类与平台、测试点设计、Bug 复现证据与版本回归。',
    description:
      '面向游戏测试工程师的简历模板：突出游戏品类与平台、功能与兼容性测试、数值核对、弱网与版本回归，附 2 套虚构示例与 Word 空白模板。',
    layout: 'compact',
    theme: 'indigo',
    sections: [
      { id: 'work', label: '工作经历' },
      { id: 'projects', label: '项目经历' },
      { id: 'skills', label: '专业技能' },
      { id: 'education', label: '教育背景' },
      { id: 'selfEval', label: '自我评价' },
    ],
    tips: [
      '注明你测试过的游戏品类、平台与版本节奏（研发版本 / 运营活动 / 热更）；不同品类差异很大。',
      'Bug 描述写清复现步骤、频率、机型与系统版本、视频或日志；兼容性问题列出机型矩阵。',
      '弱网、性能、数值与支付相关经历要写清工具、口径与结论；外包或项目制经历注明项目边界。',
    ],
    updated: '2026-12-23',
    samples: [
      {
        label: '示例 A',
        hint: '2 年卡牌手游功能 + 兼容性',
        content: {
          basic: {
            name: '陆星野',
            target: '游戏测试工程师',
            status: '2 年经验 · 在职，考虑机会',
            phone: '132 0000 0000',
            email: 'lu.xingye@example.com',
            city: '上海',
            links: 'github.com/example-lu',
          },
          education: [
            {
              time: '2020.09 – 2024.06',
              org: '东海数字艺术学院',
              role: '数字媒体技术 · 本科',
              detail: '主修课程：游戏设计基础、数据库、Python 程序设计、软件测试基础',
            },
          ],
          projects: [
            {
              time: '2025.10 – 2025.12',
              org: '战斗数值回归清单（团队内部）',
              role: '维护者',
              detail:
                '整理技能伤害与掉落概率的 40 条核对点，配合表格工具做批量校验\n把重复回归的检查步骤整理成可复用清单',
            },
          ],
          work: [
            {
              time: '2024.07 – 至今',
              org: '清河互娱',
              role: '游戏测试工程师',
              detail:
                '负责卡牌 RPG 手游日常版本与活动版本的功能测试，维护 300+ 条用例\n设计新英雄技能、活动奖励与商城购买测试点，覆盖数值校验、状态同步与异常重连\n在 12 款 Android / iOS 主流机型上执行兼容性测试，记录机型、系统版本与复现视频\n提交 120+ 个缺陷，跟进修复验证与版本回归，输出测试报告',
            },
          ],
          skills: [
            '游戏测试：功能测试、兼容性测试、数值核对、版本回归、缺陷复现',
            '工具：Charles 抓包、Jenkins 构建查看、Bug 管理平台、日志查看',
            '基础能力：SQL 基础查询、Python 简单脚本、Excel 数据比对',
            '游戏理解：卡牌 RPG 玩法、活动运营节奏、常见异常场景',
          ],
          awards: [],
          selfEval:
            '2 年手游功能测试经验，熟悉卡牌 RPG 版本节奏、兼容性与数值核对，习惯用视频与日志把问题描述清楚。希望继续积累多品类测试经验。',
        },
      },
      {
        label: '示例 B',
        hint: '4 年竞技手游匹配、弱网与结算',
        content: {
          basic: {
            name: '宋清让',
            target: '游戏测试工程师',
            status: '4 年经验 · 在职，考虑机会',
            phone: '136 0000 0000',
            email: 'song.qingrang@example.com',
            city: '广州',
            links: 'github.com/example-song',
          },
          education: [
            {
              time: '2018.09 – 2022.06',
              org: '南粤理工学院',
              role: '软件工程 · 本科',
              detail: '主修课程：计算机网络、数据库、软件工程、数据结构',
            },
          ],
          projects: [
            {
              time: '2025.06 – 2025.09',
              org: '匹配耗时体验优化验证',
              role: '测试执行',
              detail:
                '对比 3 种匹配策略下 200 局模拟数据，整理匹配时长分布与异常对局样本\n协助策划与研发确认放宽条件与取消匹配的边界',
            },
          ],
          work: [
            {
              time: '2022.07 – 至今',
              org: '星海互娱',
              role: '游戏测试工程师',
              detail:
                '负责竞技手游匹配、房间与对局结算模块的测试，维护 400+ 条用例\n设计弱网（丢包 / 延迟 / 断线重连）场景，使用 Charles 与网络模拟工具验证表现\n配合服务端排查结算数据不一致问题，通过日志与抓包定位 5 个时序类缺陷\n参与版本发布检查与线上问题复盘，整理高频问题回归清单',
            },
          ],
          skills: [
            '游戏测试：匹配与对局流程、状态同步、弱网与重连、结算数据核对',
            '工具：Charles / Fiddler 抓包、网络模拟、日志检索、SQL 基础',
            '性能基础：客户端帧率与内存观察、JMeter 接口基础',
            '协作：版本节奏管理、缺陷分级、复盘与回归清单',
          ],
          awards: [],
          selfEval:
            '4 年竞技类手游测试经验，熟悉匹配、对局与弱网场景，能从日志和抓包中整理时序证据。希望深耕游戏测试，补齐自动化与性能分析能力。',
        },
      },
    ],
  },
  {
    id: 'resume-security-qa',
    name: '安全测试 / 渗透测试工程师简历模板',
    shortName: '安全测试 / 渗透测试',
    audience: '专项',
    stage: '应用安全 / 渗透',
    summary: '面向应用安全测试与渗透测试岗位：突出授权范围、漏洞验证与复测、工具使用与报告能力。',
    description:
      '面向安全测试与渗透测试工程师的简历模板：强调授权测试与合规边界、漏洞复现与修复复测、工具与报告能力，附 2 套虚构示例与 Word 空白模板。',
    layout: 'sidebar',
    theme: 'rust',
    sections: [
      { id: 'skills', label: '专业技能' },
      { id: 'work', label: '工作经历' },
      { id: 'projects', label: '项目经历' },
      { id: 'education', label: '教育背景' },
      { id: 'awards', label: '证书与奖项' },
      { id: 'selfEval', label: '自我评价' },
    ],
    tips: [
      '只写获得授权的测试与漏洞验证经历；注明授权范围（项目 / 靶场 / SRC），不要写未授权渗透。',
      '写清漏洞类型、成因、复现与修复复测，不只列工具名或漏洞数量。',
      '工具熟练度要真实：Burp Suite、nmap、AWVS 等用到什么程度；证书只在真实取得时写。',
    ],
    updated: '2026-12-23',
    samples: [
      {
        label: '示例 A',
        hint: '3 年甲方应用安全测试（Web / 小程序）',
        content: {
          basic: {
            name: '秦墨',
            target: '应用安全测试工程师',
            status: '3 年经验 · 在职，考虑机会',
            phone: '135 0000 0000',
            email: 'qin.mo@example.com',
            city: '杭州',
            links: 'github.com/example-qinmo',
          },
          education: [
            {
              time: '2019.09 – 2023.06',
              org: '江南应用技术学院',
              role: '信息安全 · 本科',
              detail: '主修课程：网络安全、Web 安全、操作系统、数据库原理、密码学基础',
            },
          ],
          projects: [
            {
              time: '2025.04 – 2025.08',
              org: '权限越权专项检查',
              role: '测试执行',
              detail:
                '梳理 18 个接口的横向与纵向越权测试点，发现 6 个信息泄露与权限校验问题\n编写复测用例与回归清单',
            },
          ],
          work: [
            {
              time: '2023.07 – 至今',
              org: '远山安全',
              role: '应用安全测试工程师',
              detail:
                '负责公司内部 Web 与小程序系统的安全测试（授权范围：公司业务系统）\n按 OWASP Top 10 设计测试用例，覆盖注入、越权、认证与会话、文件上传等风险\n使用 Burp Suite 手工验证并复现 30+ 个有效漏洞，编写 PoC 与修复建议\n跟进研发修复并完成复测，整理安全测试报告与常见问题清单\n参与需求评审，补充安全需求与上线前检查项',
            },
          ],
          skills: [
            'Web 安全：OWASP Top 10、越权、认证与会话、上传与 SSRF 基础',
            '工具：Burp Suite、sqlmap、nmap、浏览器开发者工具',
            '基础：HTTP、SQL、Linux 常用命令、Python 脚本',
            '协作：安全报告、漏洞复测、与研发沟通修复方案',
          ],
          awards: [],
          selfEval:
            '3 年应用安全测试经验，熟悉 Web 常见风险与手工验证，重视授权范围、复现证据与修复复测。希望继续做应用安全与 SDL 方向。',
        },
      },
      {
        label: '示例 B',
        hint: '5 年乙方安服 / 渗透测试（授权项目）',
        content: {
          basic: {
            name: '罗一鸣',
            target: '渗透测试工程师',
            status: '5 年经验 · 在职，考虑机会',
            phone: '137 0000 0000',
            email: 'luo.yiming@example.com',
            city: '深圳',
            links: 'github.com/example-luoym',
          },
          education: [
            {
              time: '2017.09 – 2021.06',
              org: '南粤信息工程学院',
              role: '网络工程 · 本科',
              detail: '主修课程：计算机网络、Linux 系统、信息安全基础、数据库原理',
            },
          ],
          projects: [
            {
              time: '2025.05 – 2025.08',
              org: '某企业内网安全检查（授权项目）',
              role: '测试成员',
              detail:
                '在已授权边界主机范围内做内网信息收集与端口服务识别\n发现 3 类配置与权限问题，输出修复建议并完成复测',
            },
          ],
          work: [
            {
              time: '2021.07 – 至今',
              org: '松柏安服',
              role: '渗透测试工程师',
              detail:
                '参与 20+ 个授权项目的渗透测试（客户书面授权范围内）\n负责 Web 与小程序的黑盒 / 灰盒测试，验证漏洞并按风险等级输出报告与修复建议\n参与 2 次护网防守与整改复测，协助客户定位暴露面与弱口令问题\n整理项目复盘与知识库（常见漏洞、复测步骤）',
            },
          ],
          skills: [
            '渗透测试：信息收集、Web 常见漏洞、内网基础、权限提升基础',
            '工具：Burp Suite、nmap、sqlmap、Metasploit 基础使用',
            '脚本与系统：Python、Linux、Shell 基础',
            '流程：授权与范围确认、报告编写、复测与整改建议',
          ],
          awards: [],
          selfEval:
            '5 年渗透测试与安全服务经验，习惯先确认授权边界，再按漏洞验证、报告与复测闭环推进。希望转向甲方应用安全或继续深耕渗透方向。',
        },
      },
    ],
  },
  {
    id: 'resume-data-qa',
    name: '数据测试 / 大数据测试工程师简历模板',
    shortName: '数据测试 / 大数据测试',
    audience: '专项',
    stage: 'SQL / 数仓 / 报表',
    summary: '面向数据测试与大数据测试岗位：突出 SQL 核对、指标口径、数仓分层、批量调度与数据质量规则。',
    description:
      '面向数据测试与大数据测试工程师的简历模板：突出 SQL 核对、指标口径、数仓分层、批量调度异常与数据质量规则，附 2 套虚构示例与 Word 空白模板。',
    layout: 'compact',
    theme: 'ink',
    sections: [
      { id: 'work', label: '工作经历' },
      { id: 'projects', label: '项目经历' },
      { id: 'skills', label: '专业技能' },
      { id: 'education', label: '教育背景' },
      { id: 'selfEval', label: '自我评价' },
    ],
    tips: [
      '数据测试的核心是口径与核对：写清数据量、抽样 / 全量、核对规则与差异处理。',
      '注明数仓分层（ODS / DWD / ADS）、调度工具、SQL 引擎与数据来源。',
      '不要只写「会 SQL」；举出你发现的数据问题类型（重复、漏数、口径不一致、延迟）。',
    ],
    updated: '2026-12-23',
    samples: [
      {
        label: '示例 A',
        hint: '3 年数仓报表与指标口径测试',
        content: {
          basic: {
            name: '叶云舒',
            target: '数据测试工程师',
            status: '3 年经验 · 在职，考虑机会',
            phone: '135 0000 0000',
            email: 'ye.yunshu@example.com',
            city: '北京',
            links: 'github.com/example-ye',
          },
          education: [
            {
              time: '2019.09 – 2023.06',
              org: '华北信息学院',
              role: '信息管理与信息系统 · 本科',
              detail: '主修课程：数据库原理、统计学、Python 程序设计、管理信息系统',
            },
          ],
          projects: [
            {
              time: '2025.06 – 2025.09',
              org: '用户增长指标口径梳理',
              role: '测试与核对',
              detail:
                '梳理 12 个核心指标的来源表、过滤条件与去重口径\n对比新旧口径差异并输出验算样例',
            },
          ],
          work: [
            {
              time: '2023.07 – 至今',
              org: '云杉数科',
              role: '数据测试工程师',
              detail:
                '负责营销与经营报表的数据测试，核对 60+ 张报表与 30+ 个指标口径\n基于 Hive / Spark SQL 编写核对 SQL，校验完整性、唯一性、一致性与及时性\n针对调度任务（Airflow）设计 20+ 条异常场景：重跑幂等、依赖延迟、空分区\n累计发现 40+ 个数据问题，推动上游修复并沉淀数据质量规则',
            },
          ],
          skills: [
            '数据测试：数仓分层、指标口径核对、数据质量规则（完整性/唯一性/一致性/准确性/及时性）',
            '工具与引擎：SQL、Hive、Spark SQL 基础、Airflow 基础、Excel',
            '编程：Python 数据比对脚本基础',
            '基础：数据库原理、Linux 常用命令',
          ],
          awards: [],
          selfEval:
            '3 年数仓与报表数据测试经验，关注指标口径、数据质量规则与批量任务异常。希望继续在数据测试与数据质量方向深入。',
        },
      },
      {
        label: '示例 B',
        hint: '4 年数据迁移与对账测试（百万级）',
        content: {
          basic: {
            name: '方清和',
            target: '数据测试工程师',
            status: '4 年经验 · 在职，考虑机会',
            phone: '133 0000 0000',
            email: 'fang.qinghe@example.com',
            city: '南京',
            links: 'github.com/example-fang',
          },
          education: [
            {
              time: '2018.09 – 2022.06',
              org: '江东信息工程学院',
              role: '信息管理与信息系统 · 本科',
              detail: '主修课程：数据库原理、管理信息系统、统计学、Python 程序设计',
            },
          ],
          projects: [
            {
              time: '2025.02 – 2025.06',
              org: '订单库重构数据迁移验证',
              role: '核对负责人',
              detail:
                '梳理迁移字段映射 60+ 项，明确默认值与转换规则\n组织 3 轮全量校验与 5 轮差异复测，整理最终核对报告',
            },
          ],
          work: [
            {
              time: '2022.07 – 至今',
              org: '安澜科技',
              role: '数据测试工程师',
              detail:
                '负责数据迁移与对账项目的数据验证，单次迁移数据量约 500 万条\n设计全量 + 抽样校验方案，按字段制定 25 条核对规则（金额、状态、时间、主键唯一）\n使用 Python + SQL 比对迁移前后数据，输出差异明细并跟踪修复复测\n配合开发验证 ETL 任务重跑、断点恢复与空值处理',
            },
          ],
          skills: [
            '数据核对：全量与抽样校验、字段映射核对、差异分析与复测',
            'SQL 与脚本：SQL（MySQL / Oracle）、Python（pandas 基础）、Excel',
            '迁移与 ETL：数据迁移流程、ETL 任务、重跑与幂等验证',
            '基础：Linux 常用命令、Git、测试用例设计',
          ],
          awards: [],
          selfEval:
            '4 年数据迁移与对账测试经验，熟悉字段映射、全量校验与差异复测。希望继续深耕数据质量与数据测试工程。',
        },
      },
    ],
  },
  {
    id: 'resume-qa-manager',
    name: '测试管理 / QA Manager 简历模板',
    shortName: '测试管理 / QA Manager',
    audience: '资深',
    stage: '5–10 年 / 管理',
    summary: '面向测试负责人、测试经理与质量效能岗位：团队管理、测试策略、发布门禁与跨团队推动，可写 1–2 页。',
    description:
      '面向测试管理与 QA Manager 的简历模板：突出团队规模与管理职责、测试策略与质量度量、发布门禁、跨团队项目与培养经验，附 2 套虚构示例与 Word 空白模板。',
    layout: 'classic',
    theme: 'violet',
    sections: [
      { id: 'work', label: '工作经历' },
      { id: 'projects', label: '代表项目' },
      { id: 'skills', label: '管理与专业能力' },
      { id: 'education', label: '教育背景' },
      { id: 'selfEval', label: '自我评价' },
    ],
    tips: [
      '管理岗可写 1–2 页：先写团队规模、职责范围与可量化结果，再写代表项目。',
      '质量度量要写口径与用途，避免只列漂亮数字；说明如何避免指标失真。',
      '保留少量一线技术证据（测试策略、门禁、自动化、复盘），证明不是纯行政。',
    ],
    updated: '2026-12-23',
    samples: [
      {
        label: '示例 A',
        hint: '10 年经验，12 人测试团队与电商大促',
        content: {
          basic: {
            name: '何景明',
            target: '测试经理 / QA Manager',
            status: '10 年经验 · 在职，考虑机会',
            phone: '139 0000 0000',
            email: 'he.jingming@example.com',
            city: '上海',
            links: 'github.com/example-hejm',
          },
          education: [
            {
              time: '2011.09 – 2015.06',
              org: '华亭理工大学',
              role: '软件工程 · 本科',
              detail: '主修课程：软件工程、数据库、计算机网络、项目管理',
            },
          ],
          projects: [
            {
              time: '2024.06 – 2024.10',
              org: '大促全链路演练专项',
              role: '牵头人',
              detail:
                '组织 5 个团队完成 3 轮全链路演练，覆盖限流、降级与依赖超时\n输出问题清单与预案，演练发现 8 个隐患并在大促前关闭',
            },
          ],
          work: [
            {
              time: '2020.03 – 至今',
              org: '青禾电商',
              role: '测试经理（12 人，2 个小组）',
              detail:
                '负责交易、营销与中台 3 条业务线的测试管理与发布质量\n制定年度测试策略与资源规划，管理 12 人团队的分工、绩效与培养\n建立大促保障机制：容量评估、全链路演练、值班与应急预案，连续 4 次大促无 P0 故障（示例口径）\n推动质量度量看板（缺陷逃逸、需求交付周期、自动化通过率），季度复盘并跟踪改进项\n与研发、产品建立提测准入与发布门禁规则，明确例外审批流程',
            },
            {
              time: '2016.07 – 2020.02',
              org: '衡石科技',
              role: '高级测试工程师 / 测试组长',
              detail: '负责支付与结算模块测试，参与自动化框架建设与团队带教',
            },
          ],
          skills: [
            '管理与规划：测试策略、团队管理、资源与风险管理、跨团队协作',
            '质量体系：发布门禁、提测准入、质量度量、缺陷逃逸分析、复盘机制',
            '工程实践：接口自动化、CI/CD 流程、性能与稳定性测试基础',
            '业务与沟通：电商交易链路、大促保障、向上汇报与项目推进',
          ],
          awards: [],
          selfEval:
            '10 年测试经验，其中 6 年团队与质量体系管理，经历多轮大促保障与跨团队项目。擅长把质量目标拆解成可执行的规则与度量，希望继续在测试管理与质量效能方向发展。',
        },
      },
      {
        label: '示例 B',
        hint: '10 年经验，质量效能负责人与 CI 门禁',
        content: {
          basic: {
            name: '唐砚',
            target: '质量效能负责人 / QA Lead',
            status: '10 年经验 · 在职，考虑机会',
            phone: '138 0000 0000',
            email: 'tang.yan@example.com',
            city: '北京',
            links: 'github.com/example-tangyan',
          },
          education: [
            {
              time: '2012.09 – 2016.06',
              org: '北河理工大学',
              role: '计算机科学与技术 · 本科',
              detail: '主修课程：数据结构、操作系统、数据库、计算机网络',
            },
          ],
          projects: [
            {
              time: '2023.03 – 2023.12',
              org: '测试环境治理专项',
              role: '负责人',
              detail:
                '梳理 40+ 套环境与依赖冲突，推动环境自助申请与数据隔离\n将环境准备时间从 2 天缩短到 2 小时（示例口径）',
            },
          ],
          work: [
            {
              time: '2019.08 – 至今',
              org: '松果科技',
              role: '质量效能负责人',
              detail:
                '负责 3 条业务线质量效能建设，带领 8 人团队（测试开发 + 测试）\n设计并落地 CI/CD 质量门禁：单测覆盖、接口自动化、安全扫描与冒烟必须项\n建设接口自动化平台与测试环境治理，回归自动化覆盖 500+ 条核心用例\n定义质量度量指标（需求交付时长、自动化发现缺陷占比、线上缺陷逃逸率）并定期复盘\n推动测试左移：需求评审加入可测性与风险评估清单',
            },
            {
              time: '2016.07 – 2019.07',
              org: '白鹭科技',
              role: '测试开发工程师',
              detail: '负责接口自动化框架与持续集成建设',
            },
          ],
          skills: [
            '质量效能：质量门禁、CI/CD、度量体系、测试左移',
            '技术：接口自动化、测试平台设计、性能测试基础、Linux、Docker',
            '管理：8 人团队管理、跨团队推动、目标拆解与复盘',
            '协作：研发 / 运维 / 产品多方协调，改进项跟踪与交付',
          ],
          awards: [],
          selfEval:
            '10 年测试与质量效能经验，6 年测试开发、3 年带队，擅长用工程手段把质量门禁落到日常交付流程。希望继续在质量效能与测试管理复合方向发展。',
        },
      },
    ],
  },
  {
    id: 'resume-english-qa',
    name: 'English Resume · QA / SDET Template',
    shortName: '英文简历 · QA / SDET',
    audience: '英文',
    stage: '外企 / 海外投递',
    summary: 'English one-page resume for QA / SDET roles at multinational or remote companies: impact-first bullets, skills, projects and education.',
    description:
      '面向外企、海外或远程 QA / SDET 岗位的英文一页简历模板：按 Summary、Skills、Experience、Projects、Education、Certifications 组织，附 2 套英文虚构示例与 Word 空白模板。',
    layout: 'compact',
    theme: 'violet',
    sections: [
      { id: 'selfEval', label: 'Summary' },
      { id: 'skills', label: 'Skills' },
      { id: 'work', label: 'Experience' },
      { id: 'projects', label: 'Projects' },
      { id: 'education', label: 'Education' },
      { id: 'awards', label: 'Certifications' },
    ],
    tips: [
      '英文简历不是中文简历逐句翻译：每条用主动动词开头，写清动作、方法与结果。',
      '一页为佳；时态统一（当前岗位用现在时，过去经历用过去时），拼写与大小写一致。',
      '外企 / 海外投递不需要照片、年龄、性别与婚姻状况；如需工作授权或远程偏好，在基本信息里一句话写清。',
    ],
    updated: '2026-12-23',
    samples: [
      {
        label: 'Example A',
        hint: 'QA Engineer · 4 years · e-commerce SaaS',
        content: {
          basic: {
            name: 'Yuchen Lin',
            target: 'QA Engineer (Manual + Automation)',
            status: '4 years experience · Open to remote · Available in 4 weeks',
            phone: '+86 138 0000 0000',
            email: 'yuchen.lin@example.com',
            city: 'Shanghai, China (Remote OK)',
            links: 'github.com/example-yuchen',
          },
          education: [
            {
              time: '2018.09 – 2022.06',
              org: 'Harborview University',
              role: 'B.Eng. in Software Engineering',
              detail:
                'Coursework: Software Testing, Databases, Computer Networks, Python Programming\nTeaching assistant for the software testing lab (2 semesters)',
            },
          ],
          projects: [
            {
              time: '2024.03 – 2024.08',
              org: 'Subscription Billing Test Automation (personal project)',
              role: 'Author',
              detail:
                'Built a Pytest + requests framework for 25 billing scenarios with data-driven test cases\nAdded fixture-based test data cleanup and HTML reports; documented setup steps in README',
            },
          ],
          work: [
            {
              time: '2022.07 – Present',
              org: 'Northwind Commerce (B2B SaaS)',
              role: 'QA Engineer',
              detail:
                'Owned functional and regression testing for checkout and subscription modules (400+ test cases)\nDesigned API tests with Postman and automated 60 regression checks in Pytest, integrated into GitHub Actions\nTriaged and tracked 150+ defects in Jira; reproduced production issues with logs and screenshots\nPartnered with developers on release readiness checklists, reducing escaped defects in two consecutive releases',
            },
          ],
          skills: [
            'Testing: test design (equivalence partitioning, boundary values, state transition), regression planning, defect lifecycle',
            'Automation: Python, Pytest, requests, Playwright basics; CI with GitHub Actions',
            'API & Tools: Postman, Charles, SQL (MySQL), Git, Linux',
            'Collaboration: Jira, Confluence, clear written bug reports',
          ],
          awards: ['ISTQB Certified Tester Foundation Level (2023)', 'CET-6 (560)'],
          selfEval:
            'QA engineer with 4 years of experience testing checkout and subscription flows in a B2B SaaS product. Strong in test design and API regression automation; looking for a QA / SDET role with more automation ownership.',
        },
      },
      {
        label: 'Example B',
        hint: 'SDET · 8 years · fintech · Java',
        content: {
          basic: {
            name: 'Mei Zhang',
            target: 'Software Development Engineer in Test (SDET)',
            status: '8 years experience · Open to relocation',
            phone: '+86 139 0000 0000',
            email: 'mei.zhang@example.com',
            city: 'Shenzhen, China',
            links: 'github.com/example-mei',
          },
          education: [
            {
              time: '2014.09 – 2018.06',
              org: 'Riverstone University',
              role: 'B.Sc. in Computer Science',
              detail: 'Coursework: Data Structures, Algorithms, Databases, Operating Systems',
            },
          ],
          projects: [
            {
              time: '2023.05 – 2023.11',
              org: 'Flaky Test Dashboard (internal tool)',
              role: 'Designer & Developer',
              detail:
                'Parsed CI results to classify flaky tests by failure signature and rerun history\nHelped the team cut flaky failures by about 40% over two months (example metric)',
            },
          ],
          work: [
            {
              time: '2018.07 – Present',
              org: 'Bluepeak Fintech',
              role: 'SDET / Senior QA Engineer',
              detail:
                'Designed and maintained 300+ API and UI automation tests in Java (TestNG, RestAssured, Selenium)\nBuilt a test data service and CI pipelines (Jenkins) that run regression suites on every merge\nLed performance testing for payment APIs with k6 (200–1,000 VUs), analyzing P95 latency and error rates\nMentored 2 junior engineers and reviewed test cases and automation pull requests',
            },
          ],
          skills: [
            'Languages: Java, Python, SQL',
            'Test frameworks: TestNG, JUnit, RestAssured, Selenium, Pytest',
            'Engineering: Jenkins, GitHub Actions, Docker, Git, Linux; Performance: k6, JMeter basics',
            'Testing: API testing, UI automation, test data management, risk-based regression',
            'Communication: Cross-functional collaboration, mentoring, design reviews',
          ],
          awards: ['ISTQB Advanced Level – Test Automation Engineer (2021)'],
          selfEval:
            'SDET with 8 years of experience building reliable API and UI automation for fintech products. Focused on test reliability, fast feedback in CI, and practical performance testing.',
        },
      },
    ],
  },
  {
    id: 'resume-senior-qa-3-5y',
    name: '高级测试工程师简历模板（3–5 年）',
    shortName: '高级测试工程师 · 3–5 年',
    audience: '进阶',
    stage: '3–5 年 / 业务或项目负责',
    summary: '3–5 年从执行走向负责：写清负责的业务线、测试方案、自动化落地、质量改进与新人带教。',
    description:
      '面向 3–5 年经验高级测试工程师的简历模板：突出独立负责模块或业务线、测试策略与方案、接口自动化落地、缺陷根因分析与跨团队推动，附 2 套虚构示例与 Word 空白模板。',
    layout: 'classic',
    theme: 'pine',
    sections: [
      { id: 'work', label: '工作经历' },
      { id: 'projects', label: '代表项目' },
      { id: 'skills', label: '专业技能' },
      { id: 'education', label: '教育背景' },
      { id: 'selfEval', label: '自我评价' },
    ],
    tips: [
      '3–5 年的分水岭是「负责范围」：写清你负责的业务线、模块边界、测试方案与结果，而不是堆工具名。',
      '用 1–2 个代表项目讲清目标、你的方案、落地过程、可验证的结果与复盘。',
      '带新人、带项目也写清规模（新人、外包、跨团队协作）与产出，为晋升或转管理铺垫。',
    ],
    updated: '2026-12-23',
    samples: [
      {
        label: '示例 A',
        hint: '4 年电商业务测试 + 接口自动化落地',
        content: {
          basic: {
            name: '顾行舟',
            target: '高级测试工程师',
            status: '4 年经验 · 在职，考虑机会',
            phone: '138 0000 0000',
            email: 'gu.xingzhou@example.com',
            city: '上海',
            links: 'github.com/example-guxz',
          },
          education: [
            {
              time: '2018.09 – 2022.06',
              org: '华东信息工程学院',
              role: '软件工程 · 本科',
              detail: '主修课程：软件测试、数据库原理、计算机网络、Python 程序设计',
            },
          ],
          projects: [
            {
              time: '2024.05 – 2024.09',
              org: '退款流程重构测试方案',
              role: '测试负责人',
              detail:
                '梳理 5 类退款场景与 18 个状态流转，设计 120 条测试点\n协调产品与开发确认边界，推动建立回归清单并在 3 个版本中复用',
            },
            {
              time: '2023.08 – 2023.12',
              org: '测试环境与数据治理',
              role: '参与人',
              detail: '整理 20 套常用测试数据与初始化脚本，减少重复造数与环境冲突',
            },
          ],
          work: [
            {
              time: '2022.07 – 至今',
              org: '澄江科技（电商平台）',
              role: '高级测试工程师',
              detail:
                '独立负责订单与售后 2 个模块的测试，覆盖需求评审、方案设计、执行与上线验证\n主导接口自动化建设：用 Pytest + requests 维护 150+ 条用例并接入 CI，核心回归从 1.5 天缩短到 2 小时（示例口径）\n针对大促设计 30 条异常与幂等场景，推动修复 4 个时序问题，输出风险清单\n带 2 名新人熟悉业务流程与用例写法，组织每周用例评审',
            },
          ],
          skills: [
            '测试设计与策略：等价类、边界值、状态迁移、场景法、风险分析',
            '自动化与工程：Python、Pytest、requests、Postman、Git、Jenkins',
            '数据与定位：MySQL、Redis 基础查询、日志排查、Charles 抓包',
            '协作与带教：需求评审、缺陷分级、跨团队推动、新人带教',
          ],
          awards: [],
          selfEval:
            '4 年测试经验，从执行走向负责，能独立承担业务线测试方案与接口自动化落地。希望继续在高级测试与质量改进方向发展。',
        },
      },
      {
        label: '示例 B',
        hint: '5 年金融清结算业务线负责与对账专项',
        content: {
          basic: {
            name: '孟清川',
            target: '高级测试工程师',
            status: '5 年经验 · 在职，考虑机会',
            phone: '137 0000 0000',
            email: 'meng.qingchuan@example.com',
            city: '杭州',
            links: 'github.com/example-mengqc',
          },
          education: [
            {
              time: '2017.09 – 2021.06',
              org: '南湖理工学院',
              role: '计算机科学与技术 · 本科',
              detail: '主修课程：数据库系统、操作系统、计算机网络、Java 程序设计',
            },
          ],
          projects: [
            {
              time: '2024.02 – 2024.08',
              org: '清结算链路一致性专项',
              role: '测试负责人',
              detail:
                '梳理 12 个上下游系统接口与对账口径\n设计 40 条一致性检查点，发现 7 个数据延迟与重复入账问题并完成复测',
            },
          ],
          work: [
            {
              time: '2021.07 – 至今',
              org: '清源金科',
              role: '高级测试工程师',
              detail:
                '负责支付清结算业务线测试，覆盖需求评审、测试方案、回归与发布检查，主导 20+ 次版本上线\n设计对账与批次任务测试方案：覆盖 8 类数据不一致场景，推动建立自动核对脚本（Python + SQL）\n推动缺陷分析例会与根因分类，季度重复缺陷占比下降约 30%（示例口径）\n指导 2 名测试同事负责子模块，维护团队用例规范与回归清单',
            },
          ],
          skills: [
            '业务测试：支付清结算、对账、批次任务、账务数据核对',
            '技术能力：SQL（MySQL / Oracle）、Python、Postman、Linux、日志排查',
            '自动化：Pytest 接口自动化、Jenkins CI、Git',
            '协作：测试方案评审、缺陷根因分析、新人指导',
          ],
          awards: [],
          selfEval:
            '5 年金融业务测试经验，熟悉清结算与对账场景，能独立制定测试方案并推动质量改进。希望向资深测试或质量负责人方向发展。',
        },
      },
    ],
  },
  {
    id: 'resume-sdet-3-5y',
    name: '测试开发工程师 / 质量效能简历模板（3–5 年）',
    shortName: '测试开发 / 质量效能 · 3–5 年',
    audience: '进阶',
    stage: '3–5 年 / 测开与效能',
    summary: '3–5 年测试开发：测试平台与框架设计、CI/CD 质量门禁、效能度量与稳定性治理，写清架构取舍与落地效果。',
    description:
      '面向 3–5 年测试开发工程师的简历模板：突出接口自动化框架、测试平台设计、CI/CD 质量门禁、效能度量与线上问题闭环，附 2 套虚构示例与 Word 空白模板。',
    layout: 'sidebar',
    theme: 'indigo',
    sections: [
      { id: 'skills', label: '专业技能' },
      { id: 'work', label: '工作经历' },
      { id: 'projects', label: '代表项目' },
      { id: 'education', label: '教育背景' },
      { id: 'selfEval', label: '自我评价' },
    ],
    tips: [
      '不要只写「会写脚本」：写清框架或平台的架构、规模、稳定性和维护成本，以及为什么这样设计。',
      '效能类项目必须写前后对比指标与口径（回归时长、自动化覆盖、环境准备时间、Flaky 率）。',
      '写清与研发、测试、运维的协作和推广情况；工具只有被真正使用才算成果。',
    ],
    updated: '2026-12-23',
    samples: [
      {
        label: '示例 A',
        hint: '5 年接口自动化平台与 CI 质量门禁',
        content: {
          basic: {
            name: '江知寒',
            target: '测试开发工程师',
            status: '5 年经验 · 在职，考虑机会',
            phone: '136 0000 0000',
            email: 'jiang.zhihan@example.com',
            city: '北京',
            links: 'github.com/example-jiangzh',
          },
          education: [
            {
              time: '2017.09 – 2021.06',
              org: '北河理工大学',
              role: '软件工程 · 本科',
              detail: '主修课程：数据结构、数据库、计算机网络、软件工程',
            },
          ],
          projects: [
            {
              time: '2024.03 – 2024.10',
              org: '测试环境治理',
              role: '开发负责人',
              detail:
                '推动环境配置模板化与数据隔离，覆盖 12 套测试环境\n将环境准备与数据初始化时间从 2 小时缩短到 15 分钟（示例口径）',
            },
          ],
          work: [
            {
              time: '2021.07 – 至今',
              org: '松果科技',
              role: '测试开发工程师',
              detail:
                '负责接口自动化平台建设：支持用例编排、数据驱动、环境隔离与报告，覆盖 4 条业务线 1,200+ 条用例\n设计 CI 质量门禁：合并前自动执行接口回归、单测与静态检查，平均反馈时间控制在 10 分钟内\n维护 300+ 条核心用例并将 Flaky 率从 8% 降到 2% 以内（示例口径：近 4 周统计）\n开发测试数据服务与 Mock 能力，替代 5 套手工造数脚本，减少环境依赖',
            },
          ],
          skills: [
            '框架与平台：Python、Pytest、FastAPI、Vue 基础、Redis、MySQL',
            '工程化：Git、Jenkins、GitLab CI、Docker、Kubernetes 基础',
            '测试能力：接口测试、Mock、测试数据管理、性能测试基础（k6）',
            '软技能：方案设计、跨团队推广、文档与培训',
          ],
          awards: [],
          selfEval:
            '5 年测试开发经验，关注工具的实际使用率与维护成本，能用平台与门禁把质量要求落到交付流程中。希望继续深入测试平台与效能工程。',
        },
      },
      {
        label: '示例 B',
        hint: '5 年移动端自动化框架与质量度量',
        content: {
          basic: {
            name: '沈星澜',
            target: '测试开发工程师 / 质量效能',
            status: '5 年经验 · 在职，考虑机会',
            phone: '139 0000 0000',
            email: 'shen.xinglan@example.com',
            city: '深圳',
            links: 'github.com/example-shenxl',
          },
          education: [
            {
              time: '2017.09 – 2021.06',
              org: '南粤工业大学',
              role: '软件工程 · 本科',
              detail: '主修课程：面向对象程序设计、数据库、软件测试、计算机网络',
            },
          ],
          projects: [
            {
              time: '2025.01 – 2025.06',
              org: '移动端稳定性测试体系',
              role: '负责人',
              detail:
                '接入 Monkey 与崩溃日志归集，建立崩溃 TOP 问题跟踪机制\n推动 6 个高频崩溃在 2 个版本内修复并复测',
            },
          ],
          work: [
            {
              time: '2021.07 – 至今',
              org: '云帆移动',
              role: '高级测试开发工程师',
              detail:
                '负责移动端自动化与质量度量建设，覆盖 Android / iOS 核心流程 220+ 条用例\n基于 Java + Appium 设计稳定执行框架：设备管理、失败重试、截图与日志归档，日构建通过率提升到 92%（示例口径）\n搭建质量看板（构建成功率、自动化覆盖、崩溃率、发布质量），同步研发与产品周会\n推动线上问题回灌为自动化用例，季度回归覆盖率提升 25%（示例口径）',
            },
          ],
          skills: [
            '移动自动化：Java、Appium、Selenium、ADB、Charles',
            '工程化：Jenkins、Git、Docker、Linux、Python 脚本',
            '质量度量：指标口径设计、看板搭建、Flaky 治理',
            '协作：跨端协作、测试方案评审、培训分享',
          ],
          awards: [],
          selfEval:
            '5 年移动端测开经验，熟悉自动化框架、稳定性治理与质量度量。希望继续在质量效能与测试平台方向深耕。',
        },
      },
    ],
  },
  {
    id: 'resume-senior-qa-5-10y',
    name: '资深测试工程师 / 测试专家简历模板（5–10 年）',
    shortName: '资深测试 / 测试专家 · 5–10 年',
    audience: '资深',
    stage: '5–10 年 / 技术专家',
    summary: '5–10 年资深测试专家路线：复杂系统质量方案、稳定性与容量治理、技术影响力与跨团队推动，不转管理也能立住。',
    description:
      '面向 5–10 年资深测试工程师与测试专家的简历模板：突出复杂业务与系统质量方案、稳定性与容量治理、测试技术建设、跨团队影响与人才培养，附 2 套虚构示例与 Word 空白模板。',
    layout: 'classic',
    theme: 'indigo',
    sections: [
      { id: 'skills', label: '专业能力' },
      { id: 'work', label: '工作经历' },
      { id: 'projects', label: '代表项目' },
      { id: 'education', label: '教育背景' },
      { id: 'selfEval', label: '自我评价' },
    ],
    tips: [
      '资深岗看「解决过什么复杂问题 + 影响范围」：写清系统复杂度、你的判断与方案、最终结果与沉淀。',
      '专家路线与管理路线区分开：强调技术方案、标准与影响力；带过团队或导师，写清规模与产出。',
      '避免罗列所有用过的工具，保留 3–4 个能讲 30 分钟的核心项目或领域。',
    ],
    updated: '2026-12-23',
    samples: [
      {
        label: '示例 A',
        hint: '7 年交易系统稳定性与全链路压测专家',
        content: {
          basic: {
            name: '傅清和',
            target: '资深测试工程师 / 测试专家',
            status: '7 年经验 · 在职，考虑机会',
            phone: '138 0000 0000',
            email: 'fu.qinghe@example.com',
            city: '北京',
            links: 'github.com/example-fuqh',
          },
          education: [
            {
              time: '2015.09 – 2019.06',
              org: '北岭理工大学',
              role: '计算机科学与技术 · 本科',
              detail: '主修课程：操作系统、计算机网络、数据库系统、分布式系统基础',
            },
          ],
          projects: [
            {
              time: '2024.06 – 2024.10',
              org: '大促全链路稳定性专项',
              role: '技术负责人',
              detail:
                '组织 5 个团队完成 3 轮全链路演练与 2 轮故障注入\n发现并闭环 12 个容量与降级隐患，形成可复用的演练手册',
            },
          ],
          work: [
            {
              time: '2019.07 – 至今',
              org: '衡远科技（交易平台）',
              role: '测试专家 / 资深测试工程师',
              detail:
                '负责交易履约链路的质量方案与稳定性保障，覆盖 30+ 个服务、日均千万级订单（示例口径）\n主导全链路压测与容量评估：建立流量模型与降级预案，支撑 4 次大促平稳运行\n推动混沌演练与故障复盘机制，验证限流、熔断与重试策略，年度 P0 故障数下降（示例口径）\n输出测试技术标准与质量门禁清单，在 3 个团队推广并被研发纳入发布流程\n指导 6 名测试工程师成长，其中 2 人晋升高级',
            },
          ],
          skills: [
            '稳定性与性能：全链路压测、容量评估、混沌演练、降级与限流验证',
            '技术能力：Java、Python、SQL、Linux、Redis、消息队列、链路追踪',
            '质量体系：测试策略、发布门禁、质量度量、缺陷根因与复盘',
            '影响力：技术方案评审、标准制定、跨团队推动、导师带教',
          ],
          awards: [],
          selfEval:
            '7 年测试经验，专注交易系统稳定性与质量方案，习惯用数据与演练验证结论。希望继续走测试专家路线，在复杂系统质量治理上创造更大影响。',
        },
      },
      {
        label: '示例 B',
        hint: '9 年数据平台与计费系统质量专家',
        content: {
          basic: {
            name: '齐知远',
            target: '资深测试工程师 / 质量专家',
            status: '9 年经验 · 在职，考虑机会',
            phone: '137 0000 0000',
            email: 'qi.zhiyuan@example.com',
            city: '深圳',
            links: 'github.com/example-qizy',
          },
          education: [
            {
              time: '2013.09 – 2017.06',
              org: '南粤信息工程学院',
              role: '软件工程 · 本科',
              detail: '主修课程：数据库原理、操作系统、计算机网络、软件工程',
            },
          ],
          projects: [
            {
              time: '2024.01 – 2024.08',
              org: '核心数据迁移与灾备演练',
              role: '测试负责人',
              detail:
                '梳理 60+ 字段映射与 25 条核对规则，组织 4 轮全量与抽样校验\n设计主备切换演练场景，验证切换窗口与数据一致性，输出风险与回退预案',
            },
          ],
          work: [
            {
              time: '2017.07 – 至今',
              org: '远山科技',
              role: '资深测试工程师',
              detail:
                '负责数据平台与计费系统的质量保障，覆盖离线链路、实时链路与对账报表\n主导数据质量体系建设：定义 40+ 条质量规则与监控告警，覆盖完整性、唯一性、一致性与及时性\n设计数据迁移与灾备切换测试方案，完成 500 万级数据核对与 3 次演练验证\n推动测试左移：需求评审引入可测性与数据影响评估清单\n担任内部测试技术分享讲师，累计分享 12 场，沉淀团队知识库',
            },
          ],
          skills: [
            '数据与系统：SQL、Hive / Spark SQL 基础、ETL 调度、数据质量规则、对账',
            '技术能力：Python、Linux、Docker、监控与日志排查',
            '测试体系：测试策略、迁移与灾备验证、风险评审、质量度量',
            '影响力：跨团队协作、标准与知识沉淀、技术分享与带教',
          ],
          awards: [],
          selfEval:
            '9 年测试经验，覆盖互联网数据与金融计费系统，擅长把复杂数据与迁移风险转化为可验证方案。希望继续深耕资深测试与质量专家方向。',
        },
      },
    ],
  },
  {
    id: 'resume-finance-qa',
    name: '金融业务测试工程师简历模板',
    shortName: '金融业务测试',
    audience: '行业',
    stage: '金融 / 银行·保险·证券',
    summary: '对口金融行业：信贷、核心账务、保险承保理赔、计息对账、日终批量、监管口径与数据核对，强调合规与脱敏。',
    description:
      '面向银行、保险、证券等金融业务系统的测试工程师简历模板：突出业务模块、计息与账务核对、日终批量、数据脱敏与合规流程，附 2 套虚构示例与 Word 空白模板。',
    layout: 'classic',
    theme: 'indigo',
    sections: [
      { id: 'work', label: '工作经历' },
      { id: 'projects', label: '代表项目' },
      { id: 'skills', label: '专业能力' },
      { id: 'education', label: '教育背景' },
      { id: 'awards', label: '证书与奖项' },
      { id: 'selfEval', label: '自我评价' },
    ],
    tips: [
      '金融岗要先写业务模块（信贷、账务、承保、理赔、保全、证券交易等），再写测试方法；行业理解比工具名单重要。',
      '计息、费用、账务与报表口径必须写清核对方式（SQL 逐笔 / 抽样 / 总账对账）与数据量。',
      '强调合规意识：测试数据脱敏、生产数据不落地、投产核验与变更流程；不要写真实客户信息或内部账号。',
    ],
    updated: '2026-12-23',
    samples: [
      {
        label: '示例 A',
        hint: '4 年银行信贷与账务系统测试',
        content: {
          basic: {
            name: '沈砚舟',
            target: '金融业务测试工程师',
            status: '4 年经验 · 在职，考虑机会',
            phone: '135 0000 0000',
            email: 'shen.yanzhou@example.com',
            city: '杭州',
            links: 'github.com/example-shenyz',
          },
          education: [
            {
              time: '2018.09 – 2022.06',
              org: '华东财经学院',
              role: '金融科技 · 本科',
              detail: '主修课程：金融学基础、数据库原理、软件测试、Python 程序设计',
            },
          ],
          projects: [
            {
              time: '2024.03 – 2024.08',
              org: '利率调整改造测试',
              role: '核心成员',
              detail:
                '梳理 3 类利率调整规则与 18 个计息边界场景\n对比新旧逻辑差异 300+ 笔样本，输出核对报告与回归清单',
            },
          ],
          work: [
            {
              time: '2022.07 – 至今',
              org: '澄江银行',
              role: '金融业务测试工程师',
              detail:
                '负责信贷审批与放款还款模块的功能与回归测试，维护 450+ 条用例\n设计提前还款、逾期罚息、利率调整等 40 条计息核对场景，用 SQL 逐笔核对账务与利息结果\n验证日终批量任务 25 次，覆盖断点续跑、重跑幂等与异常回滚\n配合监管报表口径核对，整理 15 条数据校验 SQL，参与 12 次版本投产验证',
            },
          ],
          skills: [
            '金融业务：信贷、放款还款、计息、日终批量、监管报表口径',
            '数据核对：SQL（MySQL / Oracle）、Excel 对账、数据差异分析',
            '测试能力：等价类、边界值、状态迁移、接口测试（Postman）、回归策略',
            '合规意识：测试数据脱敏、生产变更与投产核验流程',
          ],
          awards: ['银行业专业人员职业资格（初级）'],
          selfEval:
            '4 年银行信贷与账务系统测试经验，熟悉计息、批量与数据核对口径，重视测试数据脱敏与投产验证。希望继续深耕金融业务测试。',
        },
      },
      {
        label: '示例 B',
        hint: '5 年保险核心承保、理赔与保全',
        content: {
          basic: {
            name: '温以宁',
            target: '金融业务测试工程师（保险核心）',
            status: '5 年经验 · 在职，考虑机会',
            phone: '138 0000 0000',
            email: 'wen.yining@example.com',
            city: '上海',
            links: 'github.com/example-wenyn',
          },
          education: [
            {
              time: '2017.09 – 2021.06',
              org: '申城金融信息学院',
              role: '保险学 · 本科',
              detail: '主修课程：保险学原理、会计学基础、数据库原理、管理信息系统',
            },
          ],
          projects: [
            {
              time: '2024.05 – 2024.10',
              org: '理赔规则引擎升级验证',
              role: '测试负责人',
              detail:
                '梳理 12 类理赔规则与 40 个优先级组合\n使用决策表设计 90 条用例，推动规则冲突问题在投产前关闭',
            },
          ],
          work: [
            {
              time: '2021.07 – 至今',
              org: '青禾保险',
              role: '金融业务测试工程师',
              detail:
                '负责承保、理赔与保全核心模块的功能与回归测试，累计维护 600+ 条用例\n针对理赔金额计算、免赔额与责任免除设计 60+ 条边界用例，用 SQL 核对赔付结果\n设计保全批改与批处理任务异常场景（幂等、重跑、冲正），参与 18 次版本验证\n梳理历史数据迁移映射关系，完成 10 万条抽样比对与差异跟踪',
            },
          ],
          skills: [
            '保险业务：承保、理赔、保全、批处理与对账',
            '数据核对：SQL、Excel 比对、字段映射与差异分析',
            '测试方法：决策表、边界值、状态迁移、接口测试',
            '工具：Postman、Jira、Git、Linux 常用命令',
          ],
          awards: [],
          selfEval:
            '5 年保险核心系统测试经验，熟悉承保、理赔与保全业务规则，擅长用决策表梳理复杂规则并做数据核对。希望继续在金融保险测试方向积累。',
        },
      },
    ],
  },
  {
    id: 'resume-payment-qa',
    name: '支付 / 清结算测试工程师简历模板',
    shortName: '支付 / 清结算测试',
    audience: '行业',
    stage: '支付 / 交易与清结算',
    summary: '对口支付与清结算：收单退款、渠道对接、幂等与防重、对账、计费与资金一致性，强调资金安全与异常处理。',
    description:
      '面向支付与清结算测试工程师的简历模板：突出收单退款、渠道对接、幂等与异常回调、对账差异、计费规则与资金一致性验证，附 2 套虚构示例与 Word 空白模板。',
    layout: 'sidebar',
    theme: 'rust',
    sections: [
      { id: 'skills', label: '专业能力' },
      { id: 'work', label: '工作经历' },
      { id: 'projects', label: '代表项目' },
      { id: 'education', label: '教育背景' },
      { id: 'selfEval', label: '自我评价' },
    ],
    tips: [
      '支付类简历的核心是资金安全与一致性：写清幂等、防重、对账、异常回滚、金额精度与渠道差异。',
      '写明你验证过的支付链路环节（收单 / 退款 / 代付 / 清结算 / 对账）与数据核对方式。',
      '不要写真实商户名、通道密钥或生产数据；示例数字要能说明统计口径。',
    ],
    updated: '2026-12-23',
    samples: [
      {
        label: '示例 A',
        hint: '4 年支付网关、收单退款与渠道对接',
        content: {
          basic: {
            name: '梁知行',
            target: '支付测试工程师',
            status: '4 年经验 · 在职，考虑机会',
            phone: '136 0000 0000',
            email: 'liang.zhixing@example.com',
            city: '深圳',
            links: 'github.com/example-liangzx',
          },
          education: [
            {
              time: '2018.09 – 2022.06',
              org: '南粤数字科技学院',
              role: '软件工程 · 本科',
              detail: '主修课程：数据库原理、计算机网络、软件测试、Java 程序设计',
            },
          ],
          projects: [
            {
              time: '2024.02 – 2024.06',
              org: '支付回调幂等专项',
              role: '测试负责人',
              detail:
                '梳理 8 类重复通知与乱序回调场景\n设计 30 条接口用例，推动 3 个幂等缺陷在上线前修复',
            },
          ],
          work: [
            {
              time: '2022.07 – 至今',
              org: '白鹭支付',
              role: '支付测试工程师',
              detail:
                '负责收单、退款与渠道对接的测试，覆盖 6 个支付渠道的签约、支付、退款与查询流程\n设计幂等、重复回调、超时重试与渠道异常场景 50+ 条，核对订单与资金流水一致性\n用 SQL 核对交易、清算与手续费数据，累计发现 20+ 个金额精度与状态流转问题\n参与大促支付保障与线上问题复盘，维护渠道差异回归清单',
            },
          ],
          skills: [
            '支付业务：收单、退款、对账、渠道差异、异常重试与幂等',
            '测试能力：接口测试（Postman）、状态机、边界与异常场景设计',
            '数据核对：SQL、交易 / 清算 / 手续费一致性核对、日志排查',
            '工具与协议：Charles 抓包、HTTP / 签名验签、Git、Linux 常用命令',
          ],
          awards: [],
          selfEval:
            '4 年支付测试经验，熟悉收单、退款、渠道对接与资金核对，关注幂等、一致性与异常处理。希望继续深耕支付与清结算测试。',
        },
      },
      {
        label: '示例 B',
        hint: '6 年清结算、对账与多币种计费',
        content: {
          basic: {
            name: '苏澄',
            target: '支付 / 清结算测试工程师',
            status: '6 年经验 · 在职，考虑机会',
            phone: '139 0000 0000',
            email: 'su.cheng@example.com',
            city: '上海',
            links: 'github.com/example-sucheng',
          },
          education: [
            {
              time: '2016.09 – 2020.06',
              org: '申城信息工程学院',
              role: '软件工程 · 本科',
              detail: '主修课程：数据库系统、计算机网络、软件工程、Python 程序设计',
            },
          ],
          projects: [
            {
              time: '2024.01 – 2024.07',
              org: '多币种结算上线验证',
              role: '测试负责人',
              detail:
                '梳理汇率、精度与舍入规则 30+ 条测试点\n完成 3 轮端到端结算核对，推动 4 个精度问题修复',
            },
          ],
          work: [
            {
              time: '2020.07 – 至今',
              org: '云杉支付',
              role: '清结算测试工程师',
              detail:
                '负责清分、结算与对账系统的测试，覆盖 10+ 渠道、多币种与 T+1 结算链路\n设计对账差异场景（长款、短款、重复入账、状态不一致），编写 SQL 核对脚本定位差异\n验证计费规则与手续费分摊，覆盖阶梯费率、封顶与减免等 40+ 组合\n配合资金安全检查与灾备演练，验证幂等、冲正与回滚流程\n整理链路图与回归清单，指导 2 名新同事上手',
            },
          ],
          skills: [
            '清结算：清分、结算、对账、计费规则、手续费与多币种精度',
            '测试设计：资金链路梳理、差异场景、边界值与组合测试、端到端核对',
            '数据与工具：SQL、Python 数据处理、Postman、Charles、Linux',
            '协作：资金安全流程、上线核验、新人指导',
          ],
          awards: [],
          selfEval:
            '6 年支付清结算测试经验，习惯从资金链路图出发设计差异场景，并用数据核对验证结论。希望继续在支付与清结算领域深耕。',
        },
      },
    ],
  },
  {
    id: 'resume-ecommerce-qa',
    name: '电商 / 零售测试工程师简历模板',
    shortName: '电商 / 零售测试',
    audience: '行业',
    stage: '电商 / 交易·营销·履约',
    summary: '对口电商与零售：商品交易、优惠叠加、秒杀库存、履约售后与大促保障，突出价格核对与链路一致性。',
    description:
      '面向电商与零售业务测试工程师的简历模板：突出交易链路、优惠叠加与价格核对、秒杀与库存一致性、履约售后、大促保障，附 2 套虚构示例与 Word 空白模板。',
    layout: 'classic',
    theme: 'rust',
    sections: [
      { id: 'work', label: '工作经历' },
      { id: 'projects', label: '代表项目' },
      { id: 'skills', label: '专业能力' },
      { id: 'education', label: '教育背景' },
      { id: 'selfEval', label: '自我评价' },
    ],
    tips: [
      '写清你负责的电商链路环节（交易 / 营销 / 库存 / 履约 / 售后）与复杂度（活动叠加、大促峰值、多仓）。',
      '价格、优惠券、库存与订单状态一致性是高频问题，写出核对方式与发现的问题类型。',
      '大促保障经历写清容量评估、压测或演练中的角色，不要只写「参与双十一」。',
    ],
    updated: '2026-12-23',
    samples: [
      {
        label: '示例 A',
        hint: '2 年电商营销活动与交易链路',
        content: {
          basic: {
            name: '宋知夏',
            target: '电商测试工程师',
            status: '2 年经验 · 在职，考虑机会',
            phone: '134 0000 0000',
            email: 'song.zhixia@example.com',
            city: '杭州',
            links: 'github.com/example-songzx',
          },
          education: [
            {
              time: '2020.09 – 2024.06',
              org: '钱塘信息工程学院',
              role: '电子商务 · 本科',
              detail: '主修课程：数据库原理、管理信息系统、软件测试基础、Python 程序设计',
            },
          ],
          projects: [
            {
              time: '2025.10 – 2025.12',
              org: '双 12 活动价格专项',
              role: '测试执行',
              detail:
                '用组合测试覆盖 5 类优惠叠加与会员价场景\n核对 200+ 商品价格样本，发现 6 处计算与展示不一致',
            },
          ],
          work: [
            {
              time: '2024.07 – 至今',
              org: '澄江优选（电商平台）',
              role: '电商测试工程师',
              detail:
                '负责营销活动与交易链路的测试，覆盖优惠券、满减、秒杀、拼团与下单支付流程\n设计优惠叠加与价格计算场景 60+ 条，核对商品详情、购物车、订单与结算金额一致\n验证库存扣减与回滚、超卖与并发场景，提交 40+ 个缺陷并跟踪关闭\n参与 3 次大促活动保障，维护活动回归清单与上线检查项',
            },
          ],
          skills: [
            '电商业务：商品、购物车、订单、支付、优惠券与活动玩法',
            '测试能力：组合测试、边界值、状态流转、接口测试（Postman）',
            '数据核对：SQL 核对价格、库存与订单状态、Excel 批量比对',
            '协作：活动评审、缺陷跟踪、上线检查清单',
          ],
          awards: [],
          selfEval:
            '2 年电商营销与交易测试经验，熟悉优惠叠加、价格与库存一致性核对。希望继续在电商业务测试与大促保障方向发展。',
        },
      },
      {
        label: '示例 B',
        hint: '5 年跨境电商履约与逆向退款',
        content: {
          basic: {
            name: '程以安',
            target: '电商测试工程师 / 履约方向',
            status: '5 年经验 · 在职，考虑机会',
            phone: '137 0000 0000',
            email: 'cheng.yian@example.com',
            city: '广州',
            links: 'github.com/example-chengya',
          },
          education: [
            {
              time: '2017.09 – 2021.06',
              org: '南粤商贸学院',
              role: '物流管理 · 本科',
              detail: '主修课程：供应链管理、数据库原理、管理信息系统、统计学',
            },
          ],
          projects: [
            {
              time: '2024.08 – 2024.12',
              org: '逆向退货退款重构',
              role: '测试负责人',
              detail:
                '梳理 6 类退货原因与 15 个状态流转\n设计 80 条用例，推动 5 个退款金额与库存回补问题修复',
            },
          ],
          work: [
            {
              time: '2021.07 – 至今',
              org: '云帆跨境（电商）',
              role: '测试工程师',
              detail:
                '负责跨境履约与售后模块测试，覆盖多仓库存、物流轨迹、清关资料、退货退款与换货\n设计多仓拆单、缺货分配与运费计算场景 50+ 条，核对订单与库存账一致\n用 SQL 与 Excel 核对 3 万+ 订单的履约与退款数据，定位 8 个状态不同步问题\n参与黑五与圣诞大促压测配合与容量评估，验证限流与降级预案\n整理履约异常处理手册，供客服与测试同事复用',
            },
          ],
          skills: [
            '电商履约：多仓库存、拆单、物流轨迹、清关、逆向退货退款',
            '测试能力：状态迁移、场景法、接口测试、回归与上线验证',
            '数据核对：SQL、Excel 批量比对、日志排查',
            '性能基础：JMeter 基础、大促限流与降级验证',
          ],
          awards: [],
          selfEval:
            '5 年跨境电商履约与售后测试经验，熟悉多仓库存与逆向流程，擅长用数据核对发现状态不一致问题。希望继续在电商与履约测试方向深耕。',
        },
      },
    ],
  },
  {
    id: 'resume-live-qa',
    name: '直播 / 音视频测试工程师简历模板',
    shortName: '直播 / 音视频测试',
    audience: '行业',
    stage: '直播 / 音视频与互动',
    summary: '对口直播、短视频与音视频：推拉流、首帧/卡顿/延迟指标、弱网与机型兼容、连麦互动、礼物计费与播放器。',
    description:
      '面向直播与音视频测试工程师的简历模板：突出推拉流与播放器、首帧/卡顿/延迟指标口径、弱网与多机型兼容、连麦互动与礼物计费，附 2 套虚构示例与 Word 空白模板。',
    layout: 'compact',
    theme: 'violet',
    sections: [
      { id: 'work', label: '工作经历' },
      { id: 'projects', label: '代表项目' },
      { id: 'skills', label: '专业能力' },
      { id: 'education', label: '教育背景' },
      { id: 'selfEval', label: '自我评价' },
    ],
    tips: [
      '直播 / 音视频岗位要写清指标：推拉流、首帧、卡顿率、延迟、清晰度、弱网与机型矩阵。',
      '互动与商业化链路（连麦、礼物、打赏、充值）要写清计费与状态一致性验证。',
      '写明工具与口径（抓包、日志、性能指标统计方式），不要只写「熟悉直播业务」。',
    ],
    updated: '2026-12-23',
    samples: [
      {
        label: '示例 A',
        hint: '2 年直播 App 功能、弱网与机型兼容',
        content: {
          basic: {
            name: '夏知遥',
            target: '直播 / 音视频测试工程师',
            status: '2 年经验 · 在职，考虑机会',
            phone: '135 0000 0000',
            email: 'xia.zhiyao@example.com',
            city: '广州',
            links: 'github.com/example-xiazy',
          },
          education: [
            {
              time: '2020.09 – 2024.06',
              org: '南粤传媒学院',
              role: '数字媒体技术 · 本科',
              detail: '主修课程：数字音视频基础、计算机网络、多媒体技术、软件测试基础',
            },
          ],
          projects: [
            {
              time: '2025.06 – 2025.09',
              org: '直播间弱网体验专项',
              role: '测试执行',
              detail:
                '设计 4 类弱网场景与 30 条检查点，记录首帧时间与卡顿表现\n整理问题清单并跟踪 6 个卡顿与重连问题修复',
            },
          ],
          work: [
            {
              time: '2024.07 – 至今',
              org: '星海直播',
              role: '测试工程师',
              detail:
                '负责开播、推拉流、连麦与直播互动功能的测试，维护 350+ 条用例\n在 15 款 Android / iOS 机型上执行兼容性测试，覆盖低端机与不同系统版本\n使用 Charles 与网络模拟工具验证弱网（弱网、丢包、切换网络）下的推流恢复与提示\n设计礼物、打赏与充值支付场景，核对账单与余额一致性\n提交 80+ 个缺陷并整理复现视频与日志',
            },
          ],
          skills: [
            '直播业务：开播、推拉流、连麦、互动、礼物与充值',
            '测试能力：功能测试、兼容性测试、弱网场景、接口测试',
            '工具：Charles 抓包、日志查看、网络模拟、Bug 管理平台',
            '数据核对：SQL 基础、余额与账单核对',
          ],
          awards: [],
          selfEval:
            '2 年直播 App 测试经验，熟悉推拉流、互动与弱网兼容测试，习惯用视频和日志描述问题。希望继续在音视频与直播质量方向积累。',
        },
      },
      {
        label: '示例 B',
        hint: '5 年短视频播放器与音视频指标',
        content: {
          basic: {
            name: '闻星河',
            target: '音视频测试工程师',
            status: '5 年经验 · 在职，考虑机会',
            phone: '138 0000 0000',
            email: 'wen.xinghe@example.com',
            city: '北京',
            links: 'github.com/example-wenxh',
          },
          education: [
            {
              time: '2017.09 – 2021.06',
              org: '北河信息工程学院',
              role: '计算机科学与技术 · 本科',
              detail: '主修课程：计算机网络、操作系统、数据库、多媒体技术',
            },
          ],
          projects: [
            {
              time: '2024.04 – 2024.09',
              org: '播放体验质量看板',
              role: '项目成员',
              detail:
                '整理首帧、卡顿、失败率数据采集口径并对齐埋点\n对比 2 个播放器版本，输出问题清单与优化建议',
            },
          ],
          work: [
            {
              time: '2021.07 – 至今',
              org: '云帆视频',
              role: '高级测试工程师',
              detail:
                '负责短视频播放器与音视频 SDK 的测试，覆盖播放、暂停、seek、倍速、清晰度切换与缓存\n建立核心指标口径：首帧时间、卡顿率、播放成功率与内存占用，输出 3 轮版本对比\n设计弱网与多机型兼容矩阵（20+ 机型），验证降级与重试策略\n使用 Python + Appium 维护 60+ 条核心流程 UI 自动化用例，接入每日构建\n配合服务端验证转码与 CDN 切换异常，定位 5 个播放失败问题',
            },
          ],
          skills: [
            '音视频基础：推拉流、播放器状态、转码与清晰度、首帧与卡顿指标',
            '测试能力：弱网场景、兼容性矩阵、播放异常与日志分析',
            '自动化：Python、Appium、Pytest、Jenkins',
            '工具：Charles、日志检索、SQL、性能数据整理',
          ],
          awards: [],
          selfEval:
            '5 年音视频与短视频测试经验，关注播放指标口径与多机型体验，能用自动化与数据对比验证改进。希望继续在音视频质量工程方向发展。',
        },
      },
    ],
  },
  {
    id: 'resume-automotive-qa',
    name: '车载 / 智能座舱测试工程师简历模板',
    shortName: '车载 / 智能座舱测试',
    audience: '行业',
    stage: '车载 / 智能座舱与车控',
    summary: '对口汽车电子与智能座舱：车机功能与兼容、语音/导航/多媒体、CAN 总线与车控、台架与实车、OTA 升级与稳定性。',
    description:
      '面向车载与智能座舱测试工程师的简历模板：突出车机功能与兼容性、CAN 总线与诊断、台架与实车验证、OTA 升级与稳定性测试，附 2 套虚构示例与 Word 空白模板。',
    layout: 'sidebar',
    theme: 'pine',
    sections: [
      { id: 'skills', label: '专业能力' },
      { id: 'work', label: '工作经历' },
      { id: 'projects', label: '代表项目' },
      { id: 'education', label: '教育背景' },
      { id: 'selfEval', label: '自我评价' },
    ],
    tips: [
      '写清测试对象与平台：座舱域控、车机系统、仪表、T-Box 或车身控制；如实写台架 / 实车 / HIL 经验。',
      '车载问题要写清环境：车型、软硬件版本、车辆状态、复现步骤与日志（CAN 报文 / 车机日志）。',
      '注明驾照与实车路测经历及安全边界；没有 HIL 或 CAN 经验不要硬写。',
    ],
    updated: '2026-12-23',
    samples: [
      {
        label: '示例 A',
        hint: '2 年智能座舱车机功能、兼容与 OTA',
        content: {
          basic: {
            name: '陈以默',
            target: '车载测试工程师',
            status: '2 年经验 · 在职，考虑机会',
            phone: '135 0000 0000',
            email: 'chen.yimo@example.com',
            city: '上海',
            links: 'github.com/example-chenym',
          },
          education: [
            {
              time: '2020.09 – 2024.06',
              org: '申城交通学院',
              role: '车辆工程 · 本科',
              detail: '主修课程：汽车电子基础、车载网络、C 语言程序设计、软件测试基础',
            },
          ],
          projects: [
            {
              time: '2025.05 – 2025.09',
              org: '语音助手座舱场景专项',
              role: '测试执行',
              detail:
                '设计 50 条语音交互场景（唤醒、多轮、噪音、口音限制）\n记录 12 个误唤醒与识别问题并跟踪修复',
            },
          ],
          work: [
            {
              time: '2024.07 – 至今',
              org: '星驰汽车',
              role: '座舱测试工程师',
              detail:
                '负责智能座舱车机系统（导航、多媒体、语音、蓝牙电话）的功能与兼容测试，维护 400+ 条用例\n在台架与实车环境验证 6 款车型的车机版本升级与功能回归\n使用车机日志与 CAN 报文分析工具定位 20+ 个交互与状态问题，整理复现步骤与视频\n参与 OTA 升级测试，验证升级包校验、断点续传、失败回滚与版本回退\n执行 30+ 小时稳定性与冷启动测试，记录黑屏、重启与卡顿问题',
            },
          ],
          skills: [
            '座舱与车机：导航、多媒体、语音、蓝牙、仪表显示、OTA 升级',
            '测试能力：功能、兼容、稳定性、台架与实车测试、日志与 CAN 报文分析',
            '工具：车机日志工具、CAN 分析工具基础、Charles、Jira',
            '其他：C1 驾照，具备实车路测经验（安全路段）',
          ],
          awards: [],
          selfEval:
            '2 年智能座舱测试经验，熟悉车机功能、兼容与 OTA 升级验证，习惯用车机日志与视频记录问题。希望继续在车载测试方向发展。',
        },
      },
      {
        label: '示例 B',
        hint: '5 年车身控制、CAN 总线与 HIL 台架',
        content: {
          basic: {
            name: '周砚',
            target: '车载测试工程师（车控方向）',
            status: '5 年经验 · 在职，考虑机会',
            phone: '137 0000 0000',
            email: 'zhou.yan@example.com',
            city: '重庆',
            links: 'github.com/example-zhouyan',
          },
          education: [
            {
              time: '2017.09 – 2021.06',
              org: '西南汽车工业学院',
              role: '电子信息工程 · 本科',
              detail: '主修课程：单片机原理、汽车电子、计算机网络、C 语言程序设计',
            },
          ],
          projects: [
            {
              time: '2024.03 – 2024.08',
              org: '整车休眠唤醒功耗验证',
              role: '测试成员',
              detail:
                '设计 30 条休眠唤醒场景并记录电流变化\n定位 2 个模块无法休眠的问题，推动修复并复测',
            },
          ],
          work: [
            {
              time: '2021.07 – 至今',
              org: '云驰汽车',
              role: '车载测试工程师',
              detail:
                '负责车身控制模块（灯光、门锁、车窗、雨刮）的功能与网络测试，基于 CAN 矩阵维护 500+ 条用例\n使用 CANoe 搭建总线仿真环境，验证报文周期、信号校验、唤醒与休眠流程\n执行 HIL 台架与实车测试，覆盖低压、异常断电、信号丢失与故障注入场景\n参与 3 个车型平台的诊断（UDS）与 OTA 刷写验证\n记录并跟踪 100+ 个网络与功能缺陷，整理测试报告',
            },
          ],
          skills: [
            '车载网络：CAN / CAN FD、UDS 诊断基础、报文与信号分析',
            '测试环境：CANoe 基础、HIL 台架、示波器 / 万用表基础',
            '测试能力：功能、网络、故障注入、实车与台架验证',
            '其他：C1 驾照，可参与实车路测',
          ],
          awards: [],
          selfEval:
            '5 年车身控制与车载网络测试经验，熟悉 CAN 总线、诊断与台架验证，关注信号与时序问题。希望继续在车载测试与智能汽车质量方向发展。',
        },
      },
    ],
  },
  {
    id: 'resume-medical-qa',
    name: '医疗软件 / 医疗器械测试工程师简历模板',
    shortName: '医疗软件 / 医疗器械测试',
    audience: '行业',
    stage: '医疗 / 医疗信息化与器械软件',
    summary: '对口医疗信息化与医疗器械软件：HIS / EMR / LIS、医嘱与结算、报告数据校验、权限隐私，强调合规、可追溯与风险管理。',
    description:
      '面向医疗信息化与医疗器械软件测试工程师的简历模板：突出 HIS / EMR 业务模块、医嘱与结算核对、报告数据校验、权限隐私、风险分析与追溯记录，附 2 套虚构示例与 Word 空白模板。',
    layout: 'classic',
    theme: 'pine',
    sections: [
      { id: 'work', label: '工作经历' },
      { id: 'projects', label: '代表项目' },
      { id: 'skills', label: '专业能力' },
      { id: 'education', label: '教育背景' },
      { id: 'selfEval', label: '自我评价' },
    ],
    tips: [
      '医疗岗要写清业务模块（HIS、EMR、LIS、PACS、体检、医保结算）与数据、权限敏感点。',
      '如有医疗器械软件或质量体系（ISO 13485 / IEC 62304）参与经验如实写；没有不要硬写。',
      '强调数据合规、操作留痕、权限最小化与缺陷可追溯；不要写真实患者数据或医院内部系统细节。',
    ],
    updated: '2026-12-23',
    samples: [
      {
        label: '示例 A',
        hint: '2 年医院 HIS / EMR 门诊与住院结算',
        content: {
          basic: {
            name: '林清禾',
            target: '医疗信息化测试工程师',
            status: '2 年经验 · 在职，考虑机会',
            phone: '135 0000 0000',
            email: 'lin.qinghe@example.com',
            city: '南京',
            links: 'github.com/example-linqh',
          },
          education: [
            {
              time: '2020.09 – 2024.06',
              org: '江南医药信息学院',
              role: '信息管理与信息系统 · 本科',
              detail: '主修课程：数据库原理、管理信息系统、医学信息基础、软件测试基础',
            },
          ],
          projects: [
            {
              time: '2025.04 – 2025.08',
              org: '门诊医保结算改造',
              role: '测试执行',
              detail:
                '梳理 8 类医保结算规则与 25 个边界场景\n核对 100+ 笔结算样本，推动 4 个费用计算问题修复',
            },
          ],
          work: [
            {
              time: '2024.07 – 至今',
              org: '青禾医疗科技',
              role: '测试工程师',
              detail:
                '负责 HIS 门诊挂号、收费与住院结算模块的功能与回归测试，维护 350+ 条用例\n设计医保结算与退费冲正场景 40+ 条，用 SQL 核对费用明细与结算单一致\n验证医嘱开立、执行与计费联动流程，跟踪 30+ 个状态与权限问题\n按缺陷管理与操作留痕要求输出测试记录，配合版本上线验证',
            },
          ],
          skills: [
            '医疗业务：门诊挂号、收费、住院结算、医保结算、医嘱流程',
            '数据核对：SQL 查询核对费用与结算单、Excel 比对',
            '测试能力：场景法、状态迁移、权限测试、接口测试（Postman）',
            '合规意识：患者数据脱敏、测试环境隔离、操作留痕',
          ],
          awards: [],
          selfEval:
            '2 年医疗信息化测试经验，熟悉门诊与住院结算流程，重视数据核对、权限与合规要求。希望继续在医疗软件测试方向积累。',
        },
      },
      {
        label: '示例 B',
        hint: '5 年健康管理软件与体检报告校验',
        content: {
          basic: {
            name: '顾清河',
            target: '医疗软件测试工程师',
            status: '5 年经验 · 在职，考虑机会',
            phone: '136 0000 0000',
            email: 'gu.qinghe@example.com',
            city: '苏州',
            links: 'github.com/example-guqh',
          },
          education: [
            {
              time: '2017.09 – 2021.06',
              org: '江南生物医学工程学院',
              role: '生物医学工程 · 本科',
              detail: '主修课程：医学基础、数据库原理、软件工程、Python 程序设计',
            },
          ],
          projects: [
            {
              time: '2024.06 – 2024.11',
              org: '体检报告指标校验专项',
              role: '测试负责人',
              detail:
                '梳理 60+ 项检验指标的参考范围与单位换算规则\n设计 120 条校验用例，发现 9 个边界值与单位错误并推动修复',
            },
          ],
          work: [
            {
              time: '2021.07 – 至今',
              org: '松柏医疗科技',
              role: '测试工程师',
              detail:
                '负责慢病管理与体检报告解读软件的测试，覆盖 Web 与移动端，维护 500+ 条用例\n参与需求风险分析，依据软件风险等级设计正常、异常与边界测试，输出可追溯的验证记录\n设计数据导入导出与报告生成核对场景，验证数值范围、单位换算与异常数据拦截\n参与软件版本变更影响分析与回归范围评估，维护需求—测试—缺陷追溯矩阵\n配合注册检验与体系审核整理测试文档与记录',
            },
          ],
          skills: [
            '医疗软件：健康管理、体检报告、慢病管理、数据校验',
            '测试与风险：需求风险分析、边界值、数据核对、追溯矩阵、回归评估',
            '工具：Postman、SQL、Jira、Git、Linux 基础',
            '合规与体系：测试文档规范、数据脱敏、变更与版本记录',
          ],
          awards: [],
          selfEval:
            '5 年医疗健康软件测试经验，关注数据准确性、风险分析与可追溯记录，能配合体系审核整理测试文档。希望继续在医疗软件质量方向发展。',
        },
      },
    ],
  },
  {
    id: 'resume-iot-qa',
    name: '物联网 / 智能硬件测试工程师简历模板',
    shortName: '物联网 / 智能硬件测试',
    audience: '行业',
    stage: '物联网 / 智能硬件与嵌入式',
    summary: '对口物联网与智能硬件：设备配网、蓝牙 / Wi-Fi、云管端联调、OTA 升级、弱网与断电可靠性、兼容矩阵。',
    description:
      '面向物联网与智能硬件测试工程师的简历模板：突出设备配网与绑定、蓝牙 / Wi-Fi、云管端联调、OTA 升级、弱网断电与批量设备验证，附 2 套虚构示例与 Word 空白模板。',
    layout: 'compact',
    theme: 'pine',
    sections: [
      { id: 'work', label: '工作经历' },
      { id: 'projects', label: '代表项目' },
      { id: 'skills', label: '专业能力' },
      { id: 'education', label: '教育背景' },
      { id: 'selfEval', label: '自我评价' },
    ],
    tips: [
      '写清设备形态与通信协议：Wi-Fi / 蓝牙 / Zigbee / 4G、MQTT / HTTP、固件与 App、云平台联调。',
      '硬件问题要写清环境：设备版本、固件号、网络拓扑、供电、弱网、断电条件与日志。',
      '可靠性、OTA、功耗与兼容矩阵比「会用 Postman」更能体现物联网测试经验。',
    ],
    updated: '2026-12-23',
    samples: [
      {
        label: '示例 A',
        hint: '2 年智能家居设备与 App 联动',
        content: {
          basic: {
            name: '秦以安',
            target: '物联网测试工程师',
            status: '2 年经验 · 在职，考虑机会',
            phone: '135 0000 0000',
            email: 'qin.yian@example.com',
            city: '深圳',
            links: 'github.com/example-qinya',
          },
          education: [
            {
              time: '2020.09 – 2024.06',
              org: '南粤电子科技学院',
              role: '物联网工程 · 本科',
              detail: '主修课程：计算机网络、嵌入式基础、数据库、软件测试基础',
            },
          ],
          projects: [
            {
              time: '2025.04 – 2025.08',
              org: '摄像头离线告警专项',
              role: '测试执行',
              detail:
                '设计 20 条离线与网络切换场景，核对告警推送与录像回放\n定位 3 个状态上报延迟问题并推动修复',
            },
          ],
          work: [
            {
              time: '2024.07 – 至今',
              org: '云杉智联',
              role: '测试工程师',
              detail:
                '负责智能门锁与摄像头设备的功能、配网与 App 端联动测试，维护 300+ 条用例\n验证 Wi-Fi / 蓝牙配网、二维码绑定、设备解绑与多用户共享场景\n设计弱网、断网重连与断电重启场景 30+ 条，核对设备状态与云端同步一致\n执行 OTA 升级测试：覆盖正常升级、升级中断、电量不足与版本回退\n提交 70+ 个缺陷，整理设备日志与复现视频',
            },
          ],
          skills: [
            '物联网：Wi-Fi / 蓝牙配网、设备绑定、云端同步、OTA 升级',
            '测试能力：弱网、断电重启、兼容性、App 与设备联动测试',
            '工具：设备日志工具、Charles 抓包、接口测试（Postman）、SQL 基础',
            '其他：能使用串口日志与简单 Linux 命令辅助定位',
          ],
          awards: [],
          selfEval:
            '2 年智能家居测试经验，熟悉设备配网、App 联动与 OTA 验证，习惯从设备日志中定位问题。希望继续在物联网测试方向发展。',
        },
      },
      {
        label: '示例 B',
        hint: '5 年边缘网关与云平台联调、批量升级',
        content: {
          basic: {
            name: '方砚',
            target: '物联网测试工程师',
            status: '5 年经验 · 在职，考虑机会',
            phone: '137 0000 0000',
            email: 'fang.yan@example.com',
            city: '杭州',
            links: 'github.com/example-fangyan',
          },
          education: [
            {
              time: '2017.09 – 2021.06',
              org: '东湖电子工程学院',
              role: '通信工程 · 本科',
              detail: '主修课程：通信原理、计算机网络、Linux 系统、C 语言程序设计',
            },
          ],
          projects: [
            {
              time: '2024.05 – 2024.10',
              org: '设备离线数据补传专项',
              role: '测试负责人',
              detail:
                '设计 15 条断网与补传场景，核对时间戳、顺序与重复数据\n推动 2 个补传丢包问题修复并完成 3 轮回归',
            },
          ],
          work: [
            {
              time: '2021.07 – 至今',
              org: '远山物联',
              role: '测试工程师',
              detail:
                '负责边缘网关与云平台的联调与回归测试，覆盖 MQTT 上报、命令下发与设备影子\n搭建 20+ 台虚拟设备模拟高并发上报，验证平台吞吐、消息顺序与断线重连\n设计网络异常（丢包、延迟、DNS 失败）与设备离线场景，核对数据补传与去重\n验证固件批量升级与灰度发布流程，覆盖失败回滚与版本一致性\n使用 Python 编写设备模拟与数据校验脚本，提升回归效率',
            },
          ],
          skills: [
            '物联网协议：MQTT、HTTP、TCP 基础、设备影子与命令下发',
            '测试能力：云管端联调、弱网与离线场景、批量升级、兼容性',
            '编程与工具：Python 设备模拟与校验脚本、Linux、Wireshark / 抓包、SQL',
            '可靠性：数据补传与去重、长稳运行、异常恢复',
          ],
          awards: [],
          selfEval:
            '5 年工业物联网与云平台测试经验，熟悉设备通信、离线补传与批量升级场景，能用脚本提升联调与回归效率。希望继续在物联网质量方向深耕。',
        },
      },
    ],
  },
  {
    id: 'resume-saas-qa',
    name: 'ToB SaaS / 企业级应用测试工程师简历模板',
    shortName: 'ToB SaaS / 企业级应用测试',
    audience: '行业',
    stage: 'ToB SaaS / 多租户与交付',
    summary: '对口企业级 SaaS：多租户与权限、审批流、配置化、批量导入导出、开放 API、私有化部署与客户验收。',
    description:
      '面向 ToB SaaS 与企业级应用测试工程师的简历模板：突出多租户与 RBAC 权限矩阵、审批流与配置化、开放 API、私有化部署升级与客户 UAT 验收，附 2 套虚构示例与 Word 空白模板。',
    layout: 'classic',
    theme: 'ink',
    sections: [
      { id: 'work', label: '工作经历' },
      { id: 'projects', label: '代表项目' },
      { id: 'skills', label: '专业能力' },
      { id: 'education', label: '教育背景' },
      { id: 'selfEval', label: '自我评价' },
    ],
    tips: [
      'ToB 测试的难点是「组合」：租户 + 角色 + 数据权限 + 配置 + 审批流，写清覆盖维度与测试方法。',
      '私有化部署与交付场景（环境差异、升级、数据迁移、客户 UAT）是加分项，有经历就写清规模。',
      '写清危险操作与数据一致性验证（删除、批量导入、回滚、并发审批）。',
    ],
    updated: '2026-12-23',
    samples: [
      {
        label: '示例 A',
        hint: '2 年多租户权限矩阵与审批流测试',
        content: {
          basic: {
            name: '叶知行',
            target: 'ToB SaaS 测试工程师',
            status: '2 年经验 · 在职，考虑机会',
            phone: '136 0000 0000',
            email: 'ye.zhixing@example.com',
            city: '上海',
            links: 'github.com/example-yezx',
          },
          education: [
            {
              time: '2020.09 – 2024.06',
              org: '申城软件学院',
              role: '信息管理与信息系统 · 本科',
              detail: '主修课程：数据库原理、管理信息系统、软件测试、Python 程序设计',
            },
          ],
          projects: [
            {
              time: '2025.03 – 2025.07',
              org: '多租户数据隔离专项',
              role: '测试执行',
              detail:
                '用权限矩阵覆盖 6 个租户 × 4 类角色的交叉场景\n发现 4 个越权访问与数据残留问题并完成复测',
            },
          ],
          work: [
            {
              time: '2024.07 – 至今',
              org: '云帆软件（ToB SaaS）',
              role: '测试工程师',
              detail:
                '负责权限中心与审批流模块的功能与回归测试，维护 400+ 条用例\n梳理 4 类角色（企业管理员、部门主管、普通员工、财务）与 6 个租户的数据隔离场景，设计权限矩阵\n验证条件分支、会签、转交、撤回与超时自动通过等审批流场景 50+ 条\n设计批量导入、导出与删除的数据一致性与回滚场景，提交 60+ 个缺陷',
            },
          ],
          skills: [
            'ToB 业务：多租户、RBAC 权限、审批流、配置化与组织架构',
            '测试能力：权限矩阵、组合测试、状态迁移、异常与回滚验证',
            '数据核对：SQL、导入导出校验、接口测试（Postman）',
            '协作：需求评审、客户问题复现与回归清单',
          ],
          awards: [],
          selfEval:
            '2 年 ToB SaaS 测试经验，熟悉多租户权限、审批流与批量操作场景，习惯用矩阵梳理组合风险。希望继续在企业级应用测试方向积累。',
        },
      },
      {
        label: '示例 B',
        hint: '5 年私有化部署、升级回滚与开放 API',
        content: {
          basic: {
            name: '程知行',
            target: 'ToB SaaS 测试工程师 / 交付质量',
            status: '5 年经验 · 在职，考虑机会',
            phone: '138 0000 0000',
            email: 'cheng.zhixing@example.com',
            city: '北京',
            links: 'github.com/example-chengzx',
          },
          education: [
            {
              time: '2017.09 – 2021.06',
              org: '北河软件工程学院',
              role: '软件工程 · 本科',
              detail: '主修课程：数据库、计算机网络、软件工程、Python 程序设计',
            },
          ],
          projects: [
            {
              time: '2024.04 – 2024.09',
              org: '私有化升级回滚验证',
              role: '测试负责人',
              detail:
                '梳理 3 种升级路径与失败回滚场景\n在 2 套客户典型环境完成验证，推动 5 个升级脚本兼容问题修复',
            },
          ],
          work: [
            {
              time: '2021.07 – 至今',
              org: '松果软件',
              role: '高级测试工程师',
              detail:
                '负责客户私有化部署版本的质量保障，覆盖安装部署、升级、数据迁移与回滚\n维护 120+ 条开放 API 接口测试用例，用 Pytest 校验鉴权、幂等、限流与错误码\n参与 10 个客户交付项目的 UAT 支持与问题复现，跟踪缺陷闭环\n设计配置项与数据库升级脚本的验证清单，降低环境差异导致的问题\n编写部署验证手册与客户验收检查表，供交付团队复用',
            },
          ],
          skills: [
            '交付与部署：私有化安装、升级、数据迁移、回滚、环境差异排查',
            '接口测试：Pytest、requests、Postman、鉴权、幂等、限流',
            '数据与系统：SQL、Linux、Docker 基础、Shell 脚本',
            '协作：客户 UAT 支持、交付检查表、文档沉淀',
          ],
          awards: [],
          selfEval:
            '5 年 ToB 软件测试与私有化交付经验，擅长复杂配置、升级回滚与接口验证，注重交付可复制性。希望继续在 ToB 质量与交付方向深耕。',
        },
      },
    ],
  },
  {
    id: 'resume-logistics-qa',
    name: '物流 / 供应链 / 仓储测试工程师简历模板',
    shortName: '物流 / 供应链 / 仓储测试',
    audience: '行业',
    stage: '物流 / 履约·仓储·运输',
    summary: '对口物流与供应链：WMS / TMS、订单履约、波次拣货、库存盘点、运单轨迹、运费计费与异常件，强调状态与账实一致。',
    description:
      '面向物流与供应链测试工程师的简历模板：突出 WMS / TMS 业务、出入库与库存一致性、调拨与盘点、运费计费规则、异常件与时效验证，附 2 套虚构示例与 Word 空白模板。',
    layout: 'compact',
    theme: 'indigo',
    sections: [
      { id: 'work', label: '工作经历' },
      { id: 'projects', label: '代表项目' },
      { id: 'skills', label: '专业能力' },
      { id: 'education', label: '教育背景' },
      { id: 'selfEval', label: '自我评价' },
    ],
    tips: [
      '物流测试的核心是「状态 + 库存 + 账」：写清订单、运单、库存、计费之间的状态流转与核对方式。',
      '写清系统类型（WMS、TMS、OMS、快递平台）与操作场景（入库、上架、拣货、复核、发运、退货）。',
      '异常场景（缺货、错分、超区、丢件、改址、取消）比正常流程更能体现测试深度。',
    ],
    updated: '2026-12-23',
    samples: [
      {
        label: '示例 A',
        hint: '2 年 WMS 仓储、波次拣货与库存盘点',
        content: {
          basic: {
            name: '许一诺',
            target: '物流测试工程师（WMS）',
            status: '2 年经验 · 在职，考虑机会',
            phone: '135 0000 0000',
            email: 'xu.yinuo@example.com',
            city: '南京',
            links: 'github.com/example-xuyn',
          },
          education: [
            {
              time: '2020.09 – 2024.06',
              org: '江东商贸学院',
              role: '物流管理 · 本科',
              detail: '主修课程：仓储与配送管理、数据库原理、管理信息系统、统计学',
            },
          ],
          projects: [
            {
              time: '2025.04 – 2025.07',
              org: '多仓库存调拨专项',
              role: '测试执行',
              detail:
                '设计 30 条调拨与在途库存场景，核对源仓与目标仓库存\n定位 4 个在途重复扣减问题并推动修复',
            },
          ],
          work: [
            {
              time: '2024.07 – 至今',
              org: '澄江供应链',
              role: '测试工程师',
              detail:
                '负责 WMS 入库、上架、拣货、复核与出库模块的功能与回归测试，维护 320+ 条用例\n设计多仓、批次效期与库存锁定场景，核对库存台账与实物数量一致\n验证波次拣货与缺货、错拣、取消等异常场景，提交 50+ 个缺陷\n使用 SQL 核对出入库流水与库存汇总，配合版本上线验证',
            },
          ],
          skills: [
            '仓储业务：入库、上架、拣货、复核、出库、盘点、调拨、批次效期',
            '数据核对：SQL 核对流水与库存、Excel 比对',
            '测试能力：状态迁移、场景法、异常流程、接口测试（Postman）',
            '工具：Jira、Git、Linux 常用命令',
          ],
          awards: [],
          selfEval:
            '2 年 WMS 仓储系统测试经验，熟悉出入库与库存一致性核对，关注异常流程与状态流转。希望继续在物流与供应链测试方向发展。',
        },
      },
      {
        label: '示例 B',
        hint: '5 年 TMS 运输、计费规则与异常件',
        content: {
          basic: {
            name: '贺清和',
            target: '物流测试工程师（TMS / 履约）',
            status: '5 年经验 · 在职，考虑机会',
            phone: '137 0000 0000',
            email: 'he.qinghe@example.com',
            city: '上海',
            links: 'github.com/example-heqh',
          },
          education: [
            {
              time: '2017.09 – 2021.06',
              org: '申城商贸学院',
              role: '物流管理 · 本科',
              detail: '主修课程：运输管理、供应链管理、数据库原理、管理信息系统',
            },
          ],
          projects: [
            {
              time: '2024.06 – 2024.10',
              org: '运费计费重构验证',
              role: '测试负责人',
              detail:
                '梳理 8 类计费规则与 35 个边界组合\n对比新旧计费结果 500+ 运单样本，推动 6 个计费差异修复',
            },
          ],
          work: [
            {
              time: '2021.07 – 至今',
              org: '云杉物流',
              role: '测试工程师',
              detail:
                '负责 TMS 运输调度、干线发运、签收与运费计费模块的测试，维护 450+ 条用例\n设计运费计费规则（重量体积、区域、抛比、保价）场景 60+ 条，用 SQL 核对计费结果\n验证改址、拒收、破损、丢件与回单异常场景，跟踪 40+ 个状态与费用问题\n针对大促时效设计 20 条运力与时效模拟场景，输出风险清单',
            },
          ],
          skills: [
            '物流业务：WMS / TMS、订单履约、运单轨迹、计费规则、异常件',
            '测试能力：规则与组合测试、状态迁移、接口测试、端到端核对',
            '数据核对：SQL、Excel 批量比对、日志排查',
            '协作：需求评审、跨团队问题跟进、上线验证',
          ],
          awards: [],
          selfEval:
            '5 年物流 TMS 与履约测试经验，熟悉运费计费、异常件与状态流转验证，习惯用数据比对确认结果。希望继续在物流供应链质量方向发展。',
        },
      },
    ],
  },
  {
    id: 'resume-gov-xinchuang-qa',
    name: '政企 / 信创适配测试工程师简历模板',
    shortName: '政企 / 信创适配测试',
    audience: '行业',
    stage: '政企 / 信创适配与等保',
    summary: '对口政企项目与信创适配：国产操作系统 / 数据库 / 中间件 / 浏览器兼容、迁移核对、等保整改、验收测试与文档。',
    description:
      '面向政企与信创适配测试工程师的简历模板：突出国产软硬件兼容与迁移验证、SQL 兼容与数据核对、等保整改复测、UAT 验收与测试文档，附 2 套虚构示例与 Word 空白模板。',
    layout: 'classic',
    theme: 'rust',
    sections: [
      { id: 'work', label: '工作经历' },
      { id: 'projects', label: '代表项目' },
      { id: 'skills', label: '专业能力' },
      { id: 'education', label: '教育背景' },
      { id: 'selfEval', label: '自我评价' },
    ],
    tips: [
      '写清信创环境组合：操作系统（麒麟 / 统信）、CPU 架构（X86 / ARM）、数据库（达梦 / 人大金仓等）、中间件与浏览器版本。',
      '迁移适配经历写清功能回归、性能对比、SQL 兼容、字符集与接口协议差异、问题清单与复测。',
      '政企岗位重视验收材料与可追溯性：可写测试计划、用例、报告与验收文档产出；不要泄露客户名称与内部信息。',
    ],
    updated: '2026-12-23',
    samples: [
      {
        label: '示例 A',
        hint: '4 年政务系统信创环境适配与数据库迁移',
        content: {
          basic: {
            name: '严清和',
            target: '信创适配测试工程师',
            status: '4 年经验 · 在职，考虑机会',
            phone: '136 0000 0000',
            email: 'yan.qinghe@example.com',
            city: '北京',
            links: 'github.com/example-yanqh',
          },
          education: [
            {
              time: '2018.09 – 2022.06',
              org: '北河科技学院',
              role: '信息管理与信息系统 · 本科',
              detail: '主修课程：数据库原理、计算机网络、管理信息系统、软件测试基础',
            },
          ],
          projects: [
            {
              time: '2024.03 – 2024.09',
              org: '核心审批系统信创迁移',
              role: '测试负责人',
              detail:
                '梳理 80 个核心流程与 200+ 条回归用例\n组织 3 轮适配回归，推动 25 个兼容与性能问题修复',
            },
          ],
          work: [
            {
              time: '2022.07 – 至今',
              org: '远山信息（政企）',
              role: '测试工程师',
              detail:
                '负责政务审批系统在信创环境下的功能回归与适配测试，覆盖麒麟 / 统信、ARM / X86 与国产浏览器\n执行数据库迁移（MySQL 到达梦）后的 SQL 兼容与数据核对，整理 60+ 条差异 SQL\n验证单点登录、电子签章与文件预览在国产浏览器下的兼容问题\n编写测试计划、用例、报告与验收材料，配合等保整改复测',
            },
          ],
          skills: [
            '信创环境：麒麟 / 统信 UOS、X86 / ARM、国产浏览器、达梦 / 人大金仓基础',
            '测试与迁移：功能回归、SQL 兼容、数据迁移核对、性能对比',
            '工具：Linux、SQL、Postman、Jira、Git',
            '文档与流程：测试计划、验收报告、等保整改复测',
          ],
          awards: [],
          selfEval:
            '4 年政企系统信创适配测试经验，熟悉国产软硬件环境下的兼容、迁移与验收测试。希望继续在信创与政企质量保障方向发展。',
        },
      },
      {
        label: '示例 B',
        hint: '6 年政企项目验收与等保整改测试',
        content: {
          basic: {
            name: '江砚',
            target: '测试工程师 / 政企项目质量',
            status: '6 年经验 · 在职，考虑机会',
            phone: '138 0000 0000',
            email: 'jiang.yan@example.com',
            city: '南京',
            links: 'github.com/example-jiangyan',
          },
          education: [
            {
              time: '2016.09 – 2020.06',
              org: '江东科技学院',
              role: '软件工程 · 本科',
              detail: '主修课程：数据库、计算机网络、软件工程、信息安全基础',
            },
          ],
          projects: [
            {
              time: '2024.02 – 2024.07',
              org: '政务数据共享平台等保整改测试',
              role: '测试负责人',
              detail:
                '梳理 40 项等保测试点并组织 2 轮复测\n协助整改 12 个权限与日志问题，输出验收报告',
            },
          ],
          work: [
            {
              time: '2020.07 – 至今',
              org: '青禾信息',
              role: '高级测试工程师',
              detail:
                '负责 5 个政企项目的系统测试与验收支持，覆盖需求评审、用例设计、执行与交付文档\n针对等保要求验证身份鉴别、访问控制、日志审计、数据加密等安全测试项\n设计权限与组织架构组合场景，核对数据权限与操作留痕\n组织用户验收测试（UAT），整理问题清单并跟踪闭环\n用 Python 编写接口自动化冒烟用例，缩短回归时间',
            },
          ],
          skills: [
            '政企与等保：等保要求、身份鉴别、访问控制、日志审计、权限矩阵',
            '测试能力：功能、权限与安全测试、UAT 验收、回归策略',
            '接口与自动化：Postman、Python + Pytest、SQL、Linux',
            '文档与协作：测试计划与报告、验收材料、跨团队推动',
          ],
          awards: [],
          selfEval:
            '6 年政企项目测试与验收经验，熟悉等保整改、权限与验收流程，能独立负责项目质量与测试文档。希望继续在政企与信创质量方向深耕。',
        },
      },
    ],
  },
  {
    id: 'resume-edtech-qa',
    name: '在线教育 / 知识付费测试工程师简历模板',
    shortName: '在线教育 / 知识付费测试',
    audience: '行业',
    stage: '在线教育 / 课程·直播课·学习数据',
    summary: '对口在线教育与知识付费：课程与章节、直播课与回放、订单支付与退款、学习进度、题库考试、续费与多端同步。',
    description:
      '面向在线教育与知识付费测试工程师的简历模板：突出课程购买与退款、权益有效期、直播课与回放、题库考试、学习进度多端同步，附 2 套虚构示例与 Word 空白模板。',
    layout: 'classic',
    theme: 'indigo',
    sections: [
      { id: 'work', label: '工作经历' },
      { id: 'projects', label: '代表项目' },
      { id: 'skills', label: '专业能力' },
      { id: 'education', label: '教育背景' },
      { id: 'selfEval', label: '自我评价' },
    ],
    tips: [
      '写清业务链路：课程上架、购买 / 兑换、学习进度、直播 / 回放、作业考试、续费与退款；不同学段场景差异要注明。',
      '多端（Web / App / 小程序）与弱网、倍速播放、断点续播、学习记录同步是高频问题。',
      '涉及未成年人或个人信息时写清合规边界；不要写真实学员数据。',
    ],
    updated: '2026-12-23',
    samples: [
      {
        label: '示例 A',
        hint: '2 年在线课程、支付退款与权益发放',
        content: {
          basic: {
            name: '江知夏',
            target: '在线教育测试工程师',
            status: '2 年经验 · 在职，考虑机会',
            phone: '135 0000 0000',
            email: 'jiang.zhixia@example.com',
            city: '北京',
            links: 'github.com/example-jiangzx',
          },
          education: [
            {
              time: '2020.09 – 2024.06',
              org: '北河教育学院',
              role: '教育技术学 · 本科',
              detail: '主修课程：数据库原理、管理信息系统、软件测试、Python 程序设计',
            },
          ],
          projects: [
            {
              time: '2025.05 – 2025.08',
              org: '课程权益与有效期专项',
              role: '测试执行',
              detail:
                '梳理 6 类课程权益（有效期、课时、班级）与 25 个边界场景\n核对 100+ 学员权益记录，推动 4 个权益发放延迟问题修复',
            },
          ],
          work: [
            {
              time: '2024.07 – 至今',
              org: '青禾教育',
              role: '测试工程师',
              detail:
                '负责课程详情、购买支付、退款与兑换码模块的功能与回归测试，维护 350+ 条用例\n设计课程有效期、订单优惠与退款规则场景 50+ 条，用 SQL 核对订单与权益发放一致\n验证 App / 小程序 / Web 三端学习进度与收藏同步\n参与直播课开课前检查与回放生成验证，整理 12 项检查清单',
            },
          ],
          skills: [
            '教育业务：课程、订单支付、退款、兑换码、学习进度、权益有效期',
            '测试能力：状态迁移、场景法、组合测试、接口测试（Postman）',
            '数据核对：SQL、订单与权益一致性核对、Excel 比对',
            '多端与协作：Web / 小程序 / App 功能验证、Jira、上线检查清单',
          ],
          awards: [],
          selfEval:
            '2 年在线教育业务测试经验，熟悉课程购买、退款与权益发放链路，关注多端一致性与数据核对。希望继续在教育产品测试方向积累。',
        },
      },
      {
        label: '示例 B',
        hint: '5 年直播课、题库考试与续费营销',
        content: {
          basic: {
            name: '顾书宁',
            target: '在线教育测试工程师',
            status: '5 年经验 · 在职，考虑机会',
            phone: '137 0000 0000',
            email: 'gu.shuning@example.com',
            city: '上海',
            links: 'github.com/example-gusn',
          },
          education: [
            {
              time: '2017.09 – 2021.06',
              org: '申城数字教育学院',
              role: '教育技术学 · 本科',
              detail: '主修课程：教育心理学、数据库原理、多媒体技术、软件测试基础',
            },
          ],
          projects: [
            {
              time: '2024.03 – 2024.08',
              org: '直播课稳定性与回放专项',
              role: '测试执行',
              detail:
                '设计 4 类弱网与 3 类切后台场景，记录卡顿、延迟与重连表现\n跟踪 8 个回放生成与进度不同步问题修复',
            },
          ],
          work: [
            {
              time: '2021.07 – 至今',
              org: '云帆课堂',
              role: '测试工程师',
              detail:
                '负责直播大班课、录播回放与题库考试模块的功能、兼容与弱网测试\n设计随堂测、作业、考试提交与判分场景 60+ 条，验证卷面、答案与成绩同步\n验证弱网、切后台与断线重连下的直播观看与进度恢复，覆盖 10+ 主流机型\n参与续费与营销活动测试，核对优惠券、赠课与权益到期逻辑\n维护 Playwright 冒烟用例，上线前回归 80+ 条核心流程',
            },
          ],
          skills: [
            '教育业务：直播课、录播回放、题库考试、作业判分、续费营销',
            '测试能力：弱网、兼容性、状态迁移、端到端流程验证',
            '工具：Charles、Postman、SQL、Playwright 基础、Jira',
            '数据核对：学习进度与成绩同步、优惠与权益核对',
          ],
          awards: [],
          selfEval:
            '5 年在线教育测试经验，熟悉直播课、题库考试与续费链路，关注弱网体验与学习数据一致性。希望继续深耕教育行业质量保障。',
        },
      },
    ],
  },
  {
    id: 'resume-social-qa',
    name: '社交 / 内容社区测试工程师简历模板',
    shortName: '社交 / 内容社区测试',
    audience: '行业',
    stage: '社交 / 内容社区与审核',
    summary: '对口社交与内容社区：信息流与推荐、发帖评论与私信、关注关系、举报审核与风控、通知推送、隐私与权限。',
    description:
      '面向社交与内容社区测试工程师的简历模板：突出内容发布与互动、审核处置与申诉、私信消息状态、关注推荐与权限隐私，附 2 套虚构示例与 Word 空白模板。',
    layout: 'sidebar',
    theme: 'violet',
    sections: [
      { id: 'skills', label: '专业能力' },
      { id: 'work', label: '工作经历' },
      { id: 'projects', label: '代表项目' },
      { id: 'education', label: '教育背景' },
      { id: 'selfEval', label: '自我评价' },
    ],
    tips: [
      '写清内容链路：发布、审核（机审 / 人审）、分发推荐、互动（评论 / 点赞 / 私信）、举报与处置。',
      '审核与风控类测试要写清策略与边界样本；只使用合规测试数据，不写绕过风控的方法。',
      '隐私与未成年人保护、拉黑与可见性、消息必达与去重是社区产品高频问题。',
    ],
    updated: '2026-12-23',
    samples: [
      {
        label: '示例 A',
        hint: '2 年内容社区发帖互动与审核处置',
        content: {
          basic: {
            name: '夏知微',
            target: '社区测试工程师',
            status: '2 年经验 · 在职，考虑机会',
            phone: '135 0000 0000',
            email: 'xia.zhiwei@example.com',
            city: '杭州',
            links: 'github.com/example-xiazw',
          },
          education: [
            {
              time: '2020.09 – 2024.06',
              org: '钱塘传媒学院',
              role: '网络与新媒体 · 本科',
              detail: '主修课程：数据库原理、新媒体运营、软件测试基础、Python 程序设计',
            },
          ],
          projects: [
            {
              time: '2025.04 – 2025.08',
              org: '评论审核流程专项',
              role: '测试执行',
              detail:
                '梳理 8 类审核状态与 6 种处置动作\n设计 40 条状态流转用例，定位 5 个审核状态不同步问题',
            },
          ],
          work: [
            {
              time: '2024.07 – 至今',
              org: '青禾社区',
              role: '测试工程师',
              detail:
                '负责发帖、评论、关注、私信与举报模块的功能与回归测试，维护 300+ 条用例\n验证图文 / 视频发布、草稿箱、编辑删除与敏感内容拦截场景\n设计举报与审核处置流程用例：机审命中、人工复审、申诉与结果通知\n测试拉黑、隐私可见范围与消息免打扰，核对各端权限一致\n使用 Charles 与日志定位 30+ 个消息、通知与状态同步问题',
            },
          ],
          skills: [
            '社区业务：内容发布、评论互动、私信关注、举报审核与处置',
            '测试能力：状态机、场景法、权限与可见性、接口测试（Postman）',
            '工具与数据：Charles、SQL、日志排查、Jira、Git',
            '合规意识：测试内容合规、不采集真实用户隐私数据',
          ],
          awards: [],
          selfEval:
            '2 年内容社区测试经验，熟悉发布互动与审核处置流程，重视状态一致性与权限边界。希望继续在社区与内容平台测试方向积累。',
        },
      },
      {
        label: '示例 B',
        hint: '5 年社交 App 私信消息、推荐与风控',
        content: {
          basic: {
            name: '齐星河',
            target: '社交测试工程师',
            status: '5 年经验 · 在职，考虑机会',
            phone: '137 0000 0000',
            email: 'qi.xinghe@example.com',
            city: '深圳',
            links: 'github.com/example-qixh',
          },
          education: [
            {
              time: '2017.09 – 2021.06',
              org: '南粤信息传媒学院',
              role: '软件工程 · 本科',
              detail: '主修课程：数据库、计算机网络、软件工程、Python 程序设计',
            },
          ],
          projects: [
            {
              time: '2024.06 – 2024.10',
              org: '私信消息同步专项',
              role: '测试执行',
              detail:
                '梳理 6 类消息状态（发送中、送达、已读、撤回、失败、离线）\n设计 35 条用例，定位 4 个已读状态与撤回同步问题',
            },
          ],
          work: [
            {
              time: '2021.07 – 至今',
              org: '星海社交',
              role: '测试工程师',
              detail:
                '负责私信、群聊、通知推送与关注推荐模块的测试，覆盖 Android / iOS 双端\n设计消息必达、顺序、去重、离线补偿与多端同步场景 50+ 条\n验证关注关系与推荐列表刷新、拉黑后推荐过滤与内容可见性\n配合风控验证异常登录、频繁操作与营销广告识别规则（使用测试账号）\n用 Python 编写接口自动化用例 80+ 条，覆盖鉴权与消息发送校验',
            },
          ],
          skills: [
            '社交业务：私信群聊、通知推送、关注推荐、拉黑与权限',
            '测试能力：消息状态机、弱网与多端同步、异常与风控规则验证',
            '接口与自动化：Postman、Python + Pytest、SQL、Charles',
            '系统基础：Android / iOS 差异、日志排查、Jira',
          ],
          awards: [],
          selfEval:
            '5 年社交 App 测试经验，熟悉消息同步、推荐与风控规则验证，关注多端一致性与异常场景。希望继续在社交平台质量方向深耕。',
        },
      },
    ],
  },
  {
    id: 'resume-telecom-qa',
    name: '通信 / 运营商测试工程师简历模板',
    shortName: '通信 / 运营商测试',
    audience: '行业',
    stage: '通信 / 运营商计费与业务支撑',
    summary: '对口通信与运营商：套餐与计费、账务余额、话单与月结出账、BOSS 渠道受理、客服工单与跨系统一致性。',
    description:
      '面向通信与运营商测试工程师的简历模板：突出套餐配置与计费规则、话单账单核对、月结出账、渠道受理与客服工单、跨系统幂等，附 2 套虚构示例与 Word 空白模板。',
    layout: 'classic',
    theme: 'pine',
    sections: [
      { id: 'work', label: '工作经历' },
      { id: 'projects', label: '代表项目' },
      { id: 'skills', label: '专业能力' },
      { id: 'education', label: '教育背景' },
      { id: 'selfEval', label: '自我评价' },
    ],
    tips: [
      '写清运营商业务域：套餐产品、计费与账务、话单处理、渠道受理、客服工单或网管系统。',
      '计费与出账类经历必须写清口径：计费周期、优惠规则、话单来源、对账方式与异常处理。',
      '通信项目多涉及数据合规：不写真实用户号码、客户名称、内部接口与参数。',
    ],
    updated: '2026-12-23',
    samples: [
      {
        label: '示例 A',
        hint: '4 年运营商套餐计费与月结出账',
        content: {
          basic: {
            name: '周知远',
            target: '通信业务测试工程师',
            status: '4 年经验 · 在职，考虑机会',
            phone: '135 0000 0000',
            email: 'zhou.zhiyuan@example.com',
            city: '北京',
            links: 'github.com/example-zhouzy',
          },
          education: [
            {
              time: '2018.09 – 2022.06',
              org: '北河通信工程学院',
              role: '通信工程 · 本科',
              detail: '主修课程：通信原理、数据库原理、计算机网络、软件测试基础',
            },
          ],
          projects: [
            {
              time: '2024.04 – 2024.09',
              org: '套餐变更计费改造验证',
              role: '核心成员',
              detail:
                '梳理 10 类套餐变更路径与 30 个计费边界场景\n对比新旧规则 300+ 样本，输出差异清单与回归用例',
            },
          ],
          work: [
            {
              time: '2022.07 – 至今',
              org: '云杉通信',
              role: '测试工程师',
              detail:
                '负责套餐产品配置、开通变更与计费规则的功能与回归测试，维护 400+ 条用例\n设计套餐生效时间、月租扣费、流量包叠加与优惠减免场景 60+ 条\n使用 SQL 核对话单、账单与余额数据，累计发现 25+ 个计费与状态问题\n验证月结出账批量任务，覆盖重跑、补出账与异常话单处理',
            },
          ],
          skills: [
            '通信业务：套餐配置、开通变更、计费规则、账务余额、月结出账',
            '数据核对：SQL（Oracle / MySQL）、话单与账单核对、Excel 比对',
            '测试能力：边界值、状态迁移、组合测试、接口测试（Postman）',
            '工具：Linux 常用命令、日志排查、Jira、Git',
          ],
          awards: [],
          selfEval:
            '4 年运营商计费与套餐业务测试经验，熟悉计费规则、批量出账与数据核对。希望继续在通信业务质量保障方向发展。',
        },
      },
      {
        label: '示例 B',
        hint: '6 年 BOSS 渠道受理与客服工单',
        content: {
          basic: {
            name: '何清远',
            target: '通信业务测试工程师',
            status: '6 年经验 · 在职，考虑机会',
            phone: '136 0000 0000',
            email: 'he.qingyuan@example.com',
            city: '南京',
            links: 'github.com/example-heqy',
          },
          education: [
            {
              time: '2016.09 – 2020.06',
              org: '江东邮电学院',
              role: '信息工程 · 本科',
              detail: '主修课程：数据库原理、计算机网络、管理信息系统、软件工程',
            },
          ],
          projects: [
            {
              time: '2024.02 – 2024.07',
              org: '多渠道订单幂等专项',
              role: '测试负责人',
              detail:
                '梳理 6 类重复提交与超时重试场景\n设计 30 条接口与流程用例，推动 4 个重复受理问题修复',
            },
          ],
          work: [
            {
              time: '2020.07 – 至今',
              org: '青禾通信',
              role: '高级测试工程师',
              detail:
                '负责渠道受理、客户资料变更与客服工单系统的功能与接口测试，维护 500+ 条用例\n设计实名认证、号码状态、套餐办理与撤销场景，核对订单与业务开通状态一致\n验证多渠道（营业厅、App、客服）业务同步与重复提交幂等\n配合系统升级与月结保障，设计回归与应急验证清单\n指导 2 名新同事熟悉业务流程与用例评审',
            },
          ],
          skills: [
            '通信业务：渠道受理、客户资料、实名认证、号码状态、客服工单',
            '测试能力：流程与状态迁移、幂等与异常场景、接口测试、回归策略',
            '数据与工具：SQL、Linux、日志排查、Postman、Jira、Git',
            '协作：跨系统联调、发布保障、新人指导',
          ],
          awards: [],
          selfEval:
            '6 年通信运营商业务支撑系统测试经验，熟悉渠道受理与客服工单流程，关注跨系统一致性与幂等。希望继续在通信与政企系统质量方向深耕。',
        },
      },
    ],
  },
  {
    id: 'resume-industrial-qa',
    name: '工业 / 能源 / 工控测试工程师简历模板',
    shortName: '工业 / 能源 / 工控测试',
    audience: '行业',
    stage: '工业 / 能源与工业控制',
    summary: '对口工业互联网、能源与工控系统：SCADA、采集网关、Modbus/OPC UA/MQTT、点位与告警、实时性、断网补传、权限审计。',
    description:
      '面向工业、能源与工控测试工程师的简历模板：突出设备接入与协议、采集与告警规则、离线补传与稳定性、SCADA 权限与操作审计、仿真与现场联调，附 2 套虚构示例与 Word 空白模板。',
    layout: 'sidebar',
    theme: 'rust',
    sections: [
      { id: 'skills', label: '专业能力' },
      { id: 'work', label: '工作经历' },
      { id: 'projects', label: '代表项目' },
      { id: 'education', label: '教育背景' },
      { id: 'selfEval', label: '自我评价' },
    ],
    tips: [
      '写清系统层级：现场设备、采集网关、工业平台 / SCADA、报表与告警；写清协议与测试环境（仿真 / 台架 / 现场）。',
      '工控与能源系统强调实时性、可靠性与安全边界：告警准确性、断网补传、数据一致性、权限与操作留痕。',
      '不写真实厂站名称、网络拓扑、IP 与账号；没有现场经验不要硬写。',
    ],
    updated: '2026-12-23',
    samples: [
      {
        label: '示例 A',
        hint: '2 年能源采集网关与告警平台',
        content: {
          basic: {
            name: '许清远',
            target: '工业测试工程师',
            status: '2 年经验 · 在职，考虑机会',
            phone: '135 0000 0000',
            email: 'xu.qingyuan@example.com',
            city: '苏州',
            links: 'github.com/example-xuqy',
          },
          education: [
            {
              time: '2020.09 – 2024.06',
              org: '江南工业技术学院',
              role: '自动化 · 本科',
              detail: '主修课程：自动控制原理、单片机原理、数据库、C 语言程序设计',
            },
          ],
          projects: [
            {
              time: '2025.03 – 2025.08',
              org: '告警规则改造专项',
              role: '测试执行',
              detail:
                '梳理 8 类告警规则与 25 个边界场景\n对比新旧规则 100+ 条模拟数据，推动 4 个漏报与误报问题修复',
            },
          ],
          work: [
            {
              time: '2024.07 – 至今',
              org: '云杉能源',
              role: '测试工程师',
              detail:
                '负责能源采集网关与监控平台的功能与联调测试，覆盖 Modbus / MQTT 设备接入\n验证设备离线、采集失败、补传与去重场景，核对平台曲线与原始点位一致\n设计告警阈值、恢复与去重场景 40+ 条，核对告警触发与通知记录\n在仿真环境执行 7×24 小时稳定性测试，记录内存与连接增长',
            },
          ],
          skills: [
            '工业协议与平台：Modbus、MQTT、采集网关、点位映射、曲线报表',
            '测试能力：联调、弱网与离线、告警规则、稳定性测试',
            '数据核对：SQL、时序数据核对、日志排查',
            '基础：Linux 常用命令、Python 基础脚本、Postman',
          ],
          awards: [],
          selfEval:
            '2 年能源采集与监控平台测试经验，熟悉设备接入、告警与离线补传场景。希望继续在工业与能源系统测试方向积累。',
        },
      },
      {
        label: '示例 B',
        hint: '6 年 SCADA 现场联调与权限审计',
        content: {
          basic: {
            name: '程砚舟',
            target: '工控测试工程师',
            status: '6 年经验 · 在职，考虑机会',
            phone: '137 0000 0000',
            email: 'cheng.yanzhou@example.com',
            city: '西安',
            links: 'github.com/example-chengyz',
          },
          education: [
            {
              time: '2016.09 – 2020.06',
              org: '西北工业自动化学院',
              role: '电气工程及其自动化 · 本科',
              detail: '主修课程：自动控制原理、电力系统基础、计算机网络、C 语言程序设计',
            },
          ],
          projects: [
            {
              time: '2024.05 – 2024.10',
              org: '控制指令权限与审计专项',
              role: '测试负责人',
              detail:
                '梳理 3 类角色与 12 条危险操作\n设计 30 条权限与审计用例，推动 5 个越权与日志缺失问题修复',
            },
          ],
          work: [
            {
              time: '2020.07 – 至今',
              org: '衡远自动化',
              role: '测试工程师',
              detail:
                '负责 SCADA 监控画面、设备控制与历史数据模块的测试，覆盖仿真与现场联调\n使用 Modbus 模拟器与网络工具验证点位读写、数据刷新与指令下发\n设计权限与操作留痕场景（操作员 / 工程师 / 管理员），核对双人复核与日志记录\n验证断网、重启与时钟同步后的数据一致性与恢复\n编写现场联调检查单与问题记录模板，配合项目验收',
            },
          ],
          skills: [
            '工控系统：SCADA、点位与曲线、设备控制、历史数据、告警',
            '协议与工具：Modbus、模拟器、Wireshark、Linux、SQL',
            '测试能力：现场与仿真测试、权限与审计、异常恢复、验收支持',
            '合规意识：操作安全边界、测试数据脱敏、现场作业规范',
          ],
          awards: [],
          selfEval:
            '6 年工控 SCADA 与现场联调测试经验，熟悉点位读写、权限审计与异常恢复验证。希望继续在工业控制与能源安全方向深耕。',
        },
      },
    ],
  },
  {
    id: 'resume-aerospace-qa',
    name: '航空航天 / 军工软件测试工程师简历模板',
    shortName: '航空航天 / 军工软件测试',
    audience: '行业',
    stage: '航空航天 / 军工与高可靠软件',
    summary: '对口航空航天、轨道交通与高可靠嵌入式软件：需求追溯、标准化测试文档、仿真与边界异常、配置管理与质量证据。',
    description:
      '面向航空航天与高可靠嵌入式软件测试工程师的简历模板：突出需求—测试—缺陷追溯、系统与集成测试、仿真与异常场景、标准化测试文档与配置管理，附 2 套脱敏虚构示例与 Word 空白模板。',
    layout: 'classic',
    theme: 'ink',
    sections: [
      { id: 'work', label: '工作经历' },
      { id: 'projects', label: '代表项目' },
      { id: 'skills', label: '专业能力' },
      { id: 'education', label: '教育背景' },
      { id: 'selfEval', label: '自我评价' },
    ],
    tips: [
      '先确认可公开边界：不写涉密项目、型号、单位、客户、参数与内部系统；只写已公开或脱敏后的通用能力描述。',
      '高可靠软件测试看重过程规范与证据：需求—测试—缺陷追溯、用例评审、配置管理与测试记录。',
      '写清测试层级（单元 / 集成 / 系统 / 验收）与验证方法（边界、异常、回归、仿真），工具链如实写。',
    ],
    updated: '2026-12-23',
    samples: [
      {
        label: '示例 A',
        hint: '4 年高可靠嵌入式软件系统测试（脱敏）',
        content: {
          basic: {
            name: '沈以清',
            target: '高可靠软件测试工程师',
            status: '4 年经验 · 在职，考虑机会',
            phone: '135 0000 0000',
            email: 'shen.yiqing@example.com',
            city: '成都',
            links: 'github.com/example-shenyq',
          },
          education: [
            {
              time: '2018.09 – 2022.06',
              org: '西南航空航天学院',
              role: '计算机科学与技术 · 本科',
              detail: '主修课程：操作系统、计算机网络、嵌入式系统、软件工程',
            },
          ],
          projects: [
            {
              time: '2024.03 – 2024.09',
              org: '通信异常与降级场景验证（脱敏）',
              role: '测试执行',
              detail:
                '梳理 15 类通信超时、丢包与中断场景\n设计 40 条用例，联合开发完成问题定位与 3 轮回归',
            },
          ],
          work: [
            {
              time: '2022.07 – 至今',
              org: '云帆航空科技（脱敏描述）',
              role: '测试工程师',
              detail:
                '负责航电子系统软件的系统测试，依据需求规范设计测试用例并组织评审\n编写 200+ 条测试用例，覆盖功能、边界、异常输入、时序与降级场景\n在仿真环境中执行测试，记录原始数据与日志，输出测试记录与问题报告\n维护需求—测试—缺陷追溯矩阵，跟踪问题归零并完成回归验证\n参与测试大纲、测试报告评审与配置项版本核对',
            },
          ],
          skills: [
            '高可靠测试：需求分析、边界与异常、时序验证、回归测试、测试评审',
            '文档与追溯：测试大纲、测试用例、测试记录、问题报告、追溯矩阵',
            '工具：仿真测试环境、日志分析、Python 基础脚本、配置管理工具',
            '合规与保密：脱敏描述、保密意识、版本与配置项管理',
          ],
          awards: [],
          selfEval:
            '4 年航电软件系统测试经验，习惯按规范编写可追溯的测试用例与记录，重视证据与版本管理。希望继续在航空航天与高可靠软件测试方向发展。',
        },
      },
      {
        label: '示例 B',
        hint: '6 年嵌入式单元、集成测试与标准化文档',
        content: {
          basic: {
            name: '韩知远',
            target: '嵌入式软件测试工程师',
            status: '6 年经验 · 在职，考虑机会',
            phone: '137 0000 0000',
            email: 'han.zhiyuan@example.com',
            city: '北京',
            links: 'github.com/example-hanzy',
          },
          education: [
            {
              time: '2016.09 – 2020.06',
              org: '华北工业工程学院',
              role: '电子信息工程 · 本科',
              detail: '主修课程：微机原理、嵌入式系统、C 语言程序设计、计算机网络',
            },
          ],
          projects: [
            {
              time: '2024.02 – 2024.08',
              org: '嵌入式通信接口集成验证（脱敏）',
              role: '测试负责人',
              detail:
                '梳理 6 类通信协议接口与 20 个异常边界\n完成 3 轮集成回归，推动 8 个时序与复位问题修复',
            },
          ],
          work: [
            {
              time: '2020.07 – 至今',
              org: '衡远装备（脱敏描述）',
              role: '测试工程师',
              detail:
                '负责嵌入式软件单元与集成测试，依据需求与设计文档建立测试用例集\n使用边界值、等价类、故障注入与静态代码检查等方法，发现并跟踪缺陷至关闭\n搭建目标板测试环境，完成接口、时序、异常复位与长稳测试\n参与软件配置管理与版本变更影响分析，维护测试基线\n按体系要求输出测试计划、说明、记录与报告并配合评审',
            },
          ],
          skills: [
            '嵌入式测试：C 语言基础、目标板与接口测试、时序与异常、故障注入、长稳测试',
            '过程与文档：测试计划 / 用例 / 记录 / 报告、需求追溯、配置管理与评审',
            '工具：调试器与日志工具、静态检查工具、Python 脚本、Linux 基础',
            '合规与保密：数据脱敏、文档规范、保密与版本控制意识',
          ],
          awards: [],
          selfEval:
            '6 年嵌入式软件测试经验，熟悉目标板测试、故障注入与标准化测试文档，重视过程规范与证据闭环。希望继续在航空航天与高可靠嵌入式测试领域深耕。',
        },
      },
    ],
  },
];
