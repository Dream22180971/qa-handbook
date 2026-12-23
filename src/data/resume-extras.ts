/**
 * 简历模板的专属内容：每份模板 2 条岗位自查项 + 对口延伸阅读章节。
 * 通用简历原则保留在 `/resume/` 落地页与编辑器实时自查里，模板文章只写与岗位强相关的部分。
 */

export const RESUME_TEMPLATE_CHECKS: Record<string, string[]> = {
  'resume-fresh-grad-qa': [
    '课程项目写明是课程作业、团队比赛还是个人练习；实习经历区分「参与」与「负责」',
    '技能栏里的自动化练习能讲清用例设计与断言，不只罗列工具名',
  ],
  'resume-intern-qa': [
    '写清可实习起止时间、每周到岗天数与可实习时长',
    '课程项目与自学练习注明来源；项目里的数字能说明统计范围',
  ],
  'resume-fresh-grad-non-cs': [
    '说明为什么从原专业转向测试，并把数据处理或逻辑课程转译成测试能力',
    '练习项目能现场演示用例与缺陷记录，不写成公司任职经历',
  ],
  'resume-career-transition-qa': [
    '原岗位年限与测试练习分开写，不把客服 / 财务经历包装成测试任职',
    '可迁移能力（沟通、规则理解、对账）落到具体场景与数字',
  ],
  'resume-dev-ops-to-qa': [
    '写清原开发 / 运维职责与转向测试的衔接（代码、环境、监控）',
    '自动化项目说明解决什么问题、你独立完成的部分与技术取舍',
  ],
  'resume-automation-qa': [
    '每段自动化写清规模（用例数 / 覆盖模块）、稳定性指标与维护成本',
    '区分「主导设计」与「参与开发」，框架细节准备好被追问',
  ],
  'resume-qa-manual-1-3y': [
    '写出你独立负责的模块、用例基线 / 缺陷数量与上线验证结果',
    '避免只写「执行用例」，补充设计、评审或数据核对中的主动贡献',
  ],
  'resume-qa-performance': [
    '性能结果带口径：并发 / 数据量 / 环境 / 时长与 P95、P99、TPS、错误率',
    '写清瓶颈定位证据（监控、日志、链路、SQL），不写「使用 JMeter 压测」',
  ],
  'resume-ai-eval': [
    '评测集写清来源、条数与覆盖风险，并说明人工复核 / 校准方式',
    '指标给出定义与口径，区分模型问题、检索问题与提示词问题',
  ],
  'resume-qa-lead': [
    '团队规模、业务线范围与管理动作可核对，避免只写「负责团队」',
    '质量度量给出统计口径与周期，并说明如何避免指标失真',
  ],
  'resume-game-qa': [
    '注明游戏品类、平台与版本节奏，写清机型 / 系统版本矩阵',
    'Bug 写清复现步骤、频率与视频 / 日志证据；数值与计费经验标注口径',
  ],
  'resume-security-qa': [
    '只写已授权项目 / 靶场 / SRC，注明授权范围；不写未授权测试细节',
    '漏洞写明类型、成因、复现与修复复测；工具熟练度如实写',
  ],
  'resume-data-qa': [
    '数据测试写清数据量、抽样 / 全量、核对规则与差异处理',
    '注明数仓分层、调度工具与 SQL 引擎，举出发现过的数据问题类型',
  ],
  'resume-qa-manager': [
    '管理岗结果先给团队规模、范围与可量化改进，再列代表项目',
    '保留一线技术证据（门禁、自动化、复盘），避免只有管理名词',
  ],
  'resume-english-qa': [
    '每条用主动动词开头，写清动作 + 方法 / 工具 + 结果；时态与拼写全文一致',
    '跨国投递时写清工作授权 / 远程偏好；不放照片、年龄与婚姻状况',
  ],
  'resume-senior-qa-3-5y': [
    '写清你负责的业务线 / 模块边界、方案与结果，而不只列执行工作量',
    '代表项目说明目标、你的判断、落地过程与复盘；带教写清规模',
  ],
  'resume-sdet-3-5y': [
    '平台 / 框架写清架构、规模、稳定性与维护成本，说明设计取舍',
    '效能项目写前后对比指标与口径（回归时长、覆盖率、Flaky 率）',
  ],
  'resume-senior-qa-5-10y': [
    '资深岗突出解决过的复杂问题、影响范围与沉淀（标准 / 门禁 / 手册）',
    '区分专家路线与管理路线：突出技术方案与影响力，不堆工具名',
  ],
  'resume-finance-qa': [
    '写清金融业务模块（信贷 / 账务 / 承保 / 理赔 / 保全）与核对口径',
    '强调数据脱敏与投产核验流程；不写真实客户信息或内部账号',
  ],
  'resume-payment-qa': [
    '写清验证过的支付链路环节（收单 / 退款 / 代付 / 清结算 / 对账）与幂等 / 异常',
    '不写真实商户名、通道密钥或生产数据；金额与精度口径可说明',
  ],
  'resume-ecommerce-qa': [
    '写清负责的电商链路环节（交易 / 营销 / 库存 / 履约 / 售后）与复杂度',
    '价格、优惠叠加、库存一致性写清核对方式与发现的问题类型',
  ],
  'resume-live-qa': [
    '音视频指标写清口径（首帧、卡顿率、延迟、清晰度）与机型 / 弱网矩阵',
    '互动与礼物 / 打赏链路写清计费与状态一致性验证',
  ],
  'resume-automotive-qa': [
    '写清测试对象与平台（车机 / 域控 / 仪表 / 车身），如实写台架 / 实车 / HIL 经验',
    '问题描述包含车型、软硬件版本、车辆状态、日志或 CAN 报文证据',
  ],
  'resume-medical-qa': [
    '写清医疗业务模块与数据 / 权限敏感点，强调脱敏与操作留痕',
    '参与过质量体系或风险分析如实写；不写真实患者数据或医院内部细节',
  ],
  'resume-iot-qa': [
    '写清设备形态、通信协议（Wi-Fi / 蓝牙 / MQTT 等）与云管端联调范围',
    '硬件问题包含固件版本、网络 / 供电条件与日志；OTA 与弱网 / 断电场景写清结果',
  ],
  'resume-saas-qa': [
    '多租户 / 权限测试写清角色 × 租户矩阵与覆盖维度',
    '私有化交付写清升级、回滚、数据迁移与客户 UAT 中的具体职责',
  ],
  'resume-logistics-qa': [
    '写清系统类型（WMS / TMS / OMS）与「状态 + 库存 + 账」核对方式',
    '写清异常场景（缺货、改址、丢件、取消）与计费规则核对结果',
  ],
  'resume-gov-xinchuang-qa': [
    '写清信创环境组合：操作系统 / CPU 架构 / 数据库 / 中间件 / 浏览器版本',
    '迁移适配写清 SQL 兼容、数据核对与问题清单；不泄露客户名称与内部信息',
  ],
  'resume-edtech-qa': [
    '写清课程 / 权益 / 退款 / 直播 / 题库链路与多端验证范围',
    '弱网、切后台、学习进度与成绩同步问题写清机型与复现结果；不写真实学员数据',
  ],
  'resume-social-qa': [
    '写清内容发布—审核—处置 / 申诉与私信消息状态链路',
    '只使用合规测试数据；不写绕过风控的方法，注意隐私与可见性权限',
  ],
  'resume-telecom-qa': [
    '写清运营商业务域、计费周期 / 优惠规则与对账口径',
    '不写真实用户号码、客户名称、内部接口与参数；批量出账写清异常处理',
  ],
  'resume-industrial-qa': [
    '写清系统层级、协议（Modbus / OPC UA / MQTT）与仿真 / 台架 / 现场环境',
    '告警、断网补传、权限审计写清验证结果；不写真实厂站、拓扑与账号',
  ],
  'resume-aerospace-qa': [
    '先确认可公开边界：不写涉密项目、型号、单位、参数，只写脱敏能力',
    '写清测试层级、需求追溯、配置管理与标准化测试记录证据',
  ],
};

export const RESUME_TEMPLATE_RELATED: Record<string, { label: string; href: string }[]> = {
  'resume-fresh-grad-qa': [
    { label: '第 6 章 测试用例设计方法', href: '/learn/06-test-case-design-methods/' },
    { label: '第 12 章 接口测试与 Postman', href: '/learn/12-api-testing-postman/' },
  ],
  'resume-intern-qa': [
    { label: '第 6 章 测试用例设计方法', href: '/learn/06-test-case-design-methods/' },
    { label: '第 14 章 Python 与 Pytest', href: '/learn/14-python-pytest/' },
  ],
  'resume-fresh-grad-non-cs': [
    { label: '第 4 章 测试基本概念与原则', href: '/learn/04-testing-concepts-principles/' },
    { label: '第 11 章 数据库与 SQL 验证', href: '/learn/11-database-sql-validation/' },
  ],
  'resume-career-transition-qa': [
    { label: '第 6 章 测试用例设计方法', href: '/learn/06-test-case-design-methods/' },
    { label: '第 8 章 缺陷管理与缺陷报告', href: '/learn/08-defect-management/' },
  ],
  'resume-dev-ops-to-qa': [
    { label: '第 10 章 Linux 与测试环境', href: '/learn/10-linux-test-environment/' },
    { label: '第 14 章 Python 与 Pytest', href: '/learn/14-python-pytest/' },
  ],
  'resume-automation-qa': [
    { label: '第 14 章 Python 与 Pytest', href: '/learn/14-python-pytest/' },
    { label: '第 15 章 Playwright UI 自动化与 Git/CI', href: '/learn/15-playwright-git-ci/' },
    { label: '第 33 章 自动化框架工程化', href: '/learn/33-automation-framework-engineering/' },
  ],
  'resume-qa-manual-1-3y': [
    { label: '第 5 章 测试流程与文档', href: '/learn/05-testing-process-documents/' },
    { label: '第 8 章 缺陷管理与缺陷报告', href: '/learn/08-defect-management/' },
  ],
  'resume-qa-performance': [
    { label: '第 16 章 性能测试基础', href: '/learn/16-performance-testing-basics/' },
    { label: '第 36 章 性能与稳定性工程', href: '/learn/36-performance-stability-engineering/' },
  ],
  'resume-ai-eval': [
    { label: '第 27 章 LLM / RAG / Agent 评测体系', href: '/learn/27-llm-rag-agent-evaluation/' },
    { label: '第 30 章 AI 评测工程与线上质量', href: '/learn/30-ai-eval-engineering-portfolio/' },
  ],
  'resume-qa-lead': [
    { label: '第 37 章 质量度量、测试平台与工程效能', href: '/learn/37-quality-metrics-test-platform/' },
    { label: '第 5 章 测试流程与文档', href: '/learn/05-testing-process-documents/' },
  ],
  'resume-game-qa': [
    { label: '第 6 章 测试用例设计方法', href: '/learn/06-test-case-design-methods/' },
    { label: '第 39 章 多端兼容、云真机与弱网测试', href: '/learn/39-multidevice-compatibility-cloud-testing/' },
  ],
  'resume-security-qa': [
    { label: '第 17 章 安全测试基础', href: '/learn/17-security-testing-basics/' },
    { label: '第 13 章 抓包与网络问题定位', href: '/learn/13-packet-capture/' },
  ],
  'resume-data-qa': [
    { label: '第 11 章 数据库与 SQL 验证', href: '/learn/11-database-sql-validation/' },
    { label: '第 31 章 后端与中间件测试', href: '/learn/31-backend-middleware-testing/' },
  ],
  'resume-qa-manager': [
    { label: '第 37 章 质量度量、测试平台与工程效能', href: '/learn/37-quality-metrics-test-platform/' },
    { label: '第 5 章 测试流程与文档', href: '/learn/05-testing-process-documents/' },
  ],
  'resume-english-qa': [
    { label: '第 12 章 接口测试与 Postman', href: '/learn/12-api-testing-postman/' },
    { label: '第 15 章 Playwright UI 自动化与 Git/CI', href: '/learn/15-playwright-git-ci/' },
  ],
  'resume-senior-qa-3-5y': [
    { label: '第 5 章 测试流程与文档', href: '/learn/05-testing-process-documents/' },
    { label: '第 37 章 质量度量、测试平台与工程效能', href: '/learn/37-quality-metrics-test-platform/' },
  ],
  'resume-sdet-3-5y': [
    { label: '第 33 章 自动化框架工程化', href: '/learn/33-automation-framework-engineering/' },
    { label: '第 34 章 容器、测试环境与云原生', href: '/learn/34-container-test-environment-cloudnative/' },
  ],
  'resume-senior-qa-5-10y': [
    { label: '第 36 章 性能与稳定性工程', href: '/learn/36-performance-stability-engineering/' },
    { label: '第 35 章 可观测性与线上问题定位', href: '/learn/35-observability-and-production-diagnosis/' },
    { label: '第 37 章 质量度量、测试平台与工程效能', href: '/learn/37-quality-metrics-test-platform/' },
  ],
  'resume-finance-qa': [
    { label: '第 11 章 数据库与 SQL 验证', href: '/learn/11-database-sql-validation/' },
    { label: '第 5 章 测试流程与文档', href: '/learn/05-testing-process-documents/' },
  ],
  'resume-payment-qa': [
    { label: '第 12 章 接口测试与 Postman', href: '/learn/12-api-testing-postman/' },
    { label: '第 11 章 数据库与 SQL 验证', href: '/learn/11-database-sql-validation/' },
  ],
  'resume-ecommerce-qa': [
    { label: '第 6 章 测试用例设计方法', href: '/learn/06-test-case-design-methods/' },
    { label: '第 12 章 接口测试与 Postman', href: '/learn/12-api-testing-postman/' },
  ],
  'resume-live-qa': [
    { label: '第 39 章 多端兼容、云真机与弱网测试', href: '/learn/39-multidevice-compatibility-cloud-testing/' },
    { label: '第 38 章 原生 App 与桌面客户端测试', href: '/learn/38-native-app-desktop-client-testing/' },
  ],
  'resume-automotive-qa': [
    { label: '第 39 章 多端兼容、云真机与弱网测试', href: '/learn/39-multidevice-compatibility-cloud-testing/' },
    { label: '第 35 章 可观测性与线上问题定位', href: '/learn/35-observability-and-production-diagnosis/' },
  ],
  'resume-medical-qa': [
    { label: '第 40 章 隐私合规与数据安全测试', href: '/learn/40-privacy-compliance-data-security/' },
    { label: '第 11 章 数据库与 SQL 验证', href: '/learn/11-database-sql-validation/' },
  ],
  'resume-iot-qa': [
    { label: '第 12 章 接口测试与 Postman', href: '/learn/12-api-testing-postman/' },
    { label: '第 35 章 可观测性与线上问题定位', href: '/learn/35-observability-and-production-diagnosis/' },
  ],
  'resume-saas-qa': [
    { label: '第 32 章 接口契约、Mock 与服务虚拟化', href: '/learn/32-api-contract-mock-virtualization/' },
    { label: '第 34 章 容器、测试环境与云原生', href: '/learn/34-container-test-environment-cloudnative/' },
  ],
  'resume-logistics-qa': [
    { label: '第 11 章 数据库与 SQL 验证', href: '/learn/11-database-sql-validation/' },
    { label: '第 12 章 接口测试与 Postman', href: '/learn/12-api-testing-postman/' },
  ],
  'resume-gov-xinchuang-qa': [
    { label: '第 17 章 安全测试基础', href: '/learn/17-security-testing-basics/' },
    { label: '第 10 章 Linux 与测试环境', href: '/learn/10-linux-test-environment/' },
  ],
  'resume-edtech-qa': [
    { label: '第 38 章 原生 App 与桌面客户端测试', href: '/learn/38-native-app-desktop-client-testing/' },
    { label: '第 39 章 多端兼容、云真机与弱网测试', href: '/learn/39-multidevice-compatibility-cloud-testing/' },
  ],
  'resume-social-qa': [
    { label: '第 12 章 接口测试与 Postman', href: '/learn/12-api-testing-postman/' },
    { label: '第 38 章 原生 App 与桌面客户端测试', href: '/learn/38-native-app-desktop-client-testing/' },
  ],
  'resume-telecom-qa': [
    { label: '第 11 章 数据库与 SQL 验证', href: '/learn/11-database-sql-validation/' },
    { label: '第 31 章 后端与中间件测试', href: '/learn/31-backend-middleware-testing/' },
  ],
  'resume-industrial-qa': [
    { label: '第 10 章 Linux 与测试环境', href: '/learn/10-linux-test-environment/' },
    { label: '第 35 章 可观测性与线上问题定位', href: '/learn/35-observability-and-production-diagnosis/' },
  ],
  'resume-aerospace-qa': [
    { label: '第 5 章 测试流程与文档', href: '/learn/05-testing-process-documents/' },
    { label: '第 8 章 缺陷管理与缺陷报告', href: '/learn/08-defect-management/' },
  ],
};
