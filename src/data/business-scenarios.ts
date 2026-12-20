export interface BusinessStep {
  stage: string;
  what: string;
  focus: string;
}

export interface BusinessRisk {
  risk: string;
  trigger: string;
  impact: string;
  check: string;
}

export interface BusinessCheckGroup {
  group: string;
  items: string[];
}

export interface BusinessExample {
  title: string;
  premise: string;
  walkthrough: string[];
  verdict: string;
}

export interface BusinessReference {
  label: string;
  href: string;
}

export interface BusinessScenario {
  slug: string;
  order: number;
  label: string;
  tone: 'vol1' | 'vol2' | 'vol5';
  title: string;
  shortTitle: string;
  description: string;
  readMinutes: number;
  updated: string;
  chain: BusinessStep[];
  risks: BusinessRisk[];
  checklist: BusinessCheckGroup[];
  example: BusinessExample;
  chapters: number[];
  interviewIds: string[];
  tasks: string[];
  cases: string[];
  references: BusinessReference[];
  boundary: string;
  keywords: string[];
}

export const BUSINESS_SCENARIOS: BusinessScenario[] = [
  {
    slug: 'payments-orders',
    order: 1,
    label: 'SCENE 01 · 支付与订单',
    tone: 'vol2',
    title: '支付与订单：幂等、回调与对账',
    shortTitle: '支付与订单',
    description:
      '从用户点击支付到订单终态，拆解重复扣款、回调乱序或丢失、超时取消与对账补偿的测试重点；附业务链路、风险地图、可勾选检查表与场景推演。',
    readMinutes: 10,
    updated: '2026-12-20',
    chain: [
      {
        stage: '01 下单与库存预占',
        what: '客户端提交商品和数量，服务端重新计算金额、生成待支付订单并预占库存。',
        focus: '金额不能被客户端篡改；订单状态从 pending 开始；超时未支付要释放库存且只能释放一次。',
      },
      {
        stage: '02 发起支付与幂等键',
        what: '客户端携带幂等键调用支付接口，服务端按「幂等键 + 请求摘要」复用同一结果。',
        focus: '超时重试必须复用同一个键；并发重复请求只产生一笔支付；同键不同请求体要被拒绝。',
      },
      {
        stage: '03 渠道扣款与异步回调',
        what: '第三方渠道扣款后异步通知，服务端验签、核对金额和订单号，再推进订单状态。',
        focus: '回调可能重复、乱序、延迟或丢失；HTTP 200 只代表收到通知，不等于业务成功。',
      },
      {
        stage: '04 订单终态与退款',
        what: '订单进入已支付、完成、关闭或退款等终态；退款可能全额或按商品分摊。',
        focus: '状态机只允许合法迁移；支付成功与超时取消可能竞态；重复退款不能多退钱。',
      },
      {
        stage: '05 对账与补偿',
        what: '定时核对订单库、支付流水与渠道账单，差异单告警并进入补偿或人工处理。',
        focus: '差异分类要能区分长款、短款、状态不一致；补偿任务本身也要幂等并留审计记录。',
      },
    ],
    risks: [
      {
        risk: '重复扣款 / 重复支付',
        trigger: '客户端超时重试、用户连点或多端并发，换了新幂等键或服务端未校验订单已支付。',
        impact: '用户被扣两次钱，或重复发货、重复入账。',
        check: '同键并发与重放、同订单换新键、唯一约束与状态机是否守住资金侧。',
      },
      {
        risk: '回调丢失或延迟',
        trigger: '渠道通知超时、验签失败、服务重启或网络抖动。',
        impact: '用户已扣款但订单一直待支付，引发投诉与人工退款。',
        check: '是否有主动查单、补偿任务、可观察告警和人工对账入口。',
      },
      {
        risk: '回调乱序或重复',
        trigger: '同一支付单多次通知，支付与退款通知交叉，旧状态晚于新状态到达。',
        impact: '订单状态被回退、库存重复释放或重复记账。',
        check: '幂等记录、合法状态迁移、版本/时间与服务端最终以查询结果为准。',
      },
      {
        risk: '金额 / 币种不一致',
        trigger: '优惠分摊、精度四舍五入、客户端传金额、渠道币种差异。',
        impact: '账实不符、退款金额算错、对账长期挂账。',
        check: '全链路使用最小货币单位；以服务端计算为准；支付、退款、对账口径一致。',
      },
      {
        risk: '支付与取消竞态',
        trigger: '订单超时关闭任务与支付成功回调几乎同时发生。',
        impact: '用户已付款但订单关闭、库存已释放，出现超卖或资金滞留。',
        check: '状态迁移原子性与互斥；竞态失败一侧要有补偿退款或恢复订单。',
      },
      {
        risk: '差异单无人处理',
        trigger: '对账任务失败无告警、差异分类不清、补偿不幂等。',
        impact: '问题长期挂账，直到财务结算或用户投诉才暴露。',
        check: '对账任务监控、差异清单负责人、补偿幂等与审计轨迹。',
      },
    ],
    checklist: [
      {
        group: '幂等与并发',
        items: [
          '同一幂等键 + 相同请求体重复提交，返回同一支付结果且只生成一笔流水。',
          '同一幂等键 + 不同请求体或不同订单，返回冲突（如 409/422），不覆盖原记录。',
          '并发发送两次相同支付请求，只成功一笔，另一笔得到同一结果或明确的处理中状态。',
          '服务重启、多实例部署后，幂等记录仍生效，不依赖进程内内存。',
          '订单已支付后换新幂等键再次支付，被状态机或唯一约束拒绝。',
        ],
      },
      {
        group: '回调与状态机',
        items: [
          '重复回调不会重复推进状态、重复发货或重复记流水。',
          '乱序回调（成功后再失败、退款后再支付）不会把终态回退。',
          '验签失败、金额不符、订单号不存在的回调被拒绝并记录可排查日志。',
          'HTTP 超时或回调丢失时，有主动查单或补偿任务兜底。',
          '支付成功与超时取消并发时，最终状态唯一且用户可见一致。',
        ],
      },
      {
        group: '金额与订单',
        items: [
          '客户端篡改价格、数量、优惠金额，服务端仍按正确规则计算。',
          '门槛、优惠分摊、退款金额使用统一精度与舍入规则，不出现一分钱偏差。',
          '订单、支付单、退款单与渠道流水能用业务单号互相对应。',
          '用户可见状态在支付、取消、退款后与后端真实状态一致，刷新不依赖缓存旧值。',
        ],
      },
      {
        group: '对账与补偿',
        items: [
          '对账能发现长款、短款、状态不一致和金额不一致，并输出可定位的差异单。',
          '补偿动作幂等，重复执行不会重复退款、重复发货或重复记账。',
          '对账失败、积压或超时有告警，且有人工处理与复盘记录。',
          '测试用沙箱或模拟渠道明确标注，未验证的真实渠道项写进测试报告。',
        ],
      },
    ],
    example: {
      title: '超时重试如何变成重复扣款？（教学示例，非真实客户数据）',
      premise: '用户点击支付后网络抖动，客户端 8 秒未收到响应，自动用新的幂等键重试；服务端两笔请求几乎同时到达。',
      walkthrough: [
        '第一笔请求在服务端完成扣款，但响应在网络上丢失；客户端只感知到超时。',
        '客户端重新生成幂等键并再次请求。服务端若只按幂等键判重，没有同时检查订单状态与支付唯一约束，就会发起第二次扣款。',
        '若客户端复用原幂等键，且服务端按「键 + 请求摘要」保存结果，则第二笔应返回第一笔的支付结果，不产生新流水。',
        '即使客户端换了新键，服务端也可以用订单状态或订单维度的唯一支付约束拒绝第二笔，并通过对账发现异常。',
      ],
      verdict: '测试不能只验证「超时后会重试」，要同时验证：同键重放、换键重试、并发到达、响应丢失，以及订单/支付/渠道三方流水最终一致。',
    },
    chapters: [3, 5, 8, 11, 12, 31, 35],
    interviewIds: ['idempotent-pay', 'payment-order-mismatch', 'retry-storm', 'eventual-consistency'],
    tasks: ['api-testing-automation', 'defect-repro-regression', 'performance-stability'],
    cases: ['third-party-channel-passthrough-testing', 'single-owner-qa-finance-platform'],
    references: [
      { label: 'RFC 9110 · HTTP Semantics（幂等方法的定义）', href: 'https://www.rfc-editor.org/rfc/rfc9110.html' },
      { label: 'Stripe API · Idempotent requests（公开实现说明）', href: 'https://docs.stripe.com/api/idempotent_requests' },
    ],
    boundary:
      '这是通用的支付与订单测试思路，不针对任何具体支付机构或业务系统。真实规则应以项目合同、渠道文档和财务口径为准；本节示例、金额与订单数据均为虚构。涉及真实资金或生产数据的验证，仅在授权测试商户或隔离环境中进行。',
    keywords: ['支付', '订单', '幂等', '回调', '对账', '退款', '重复扣款'],
  },
  {
    slug: 'im-messaging',
    order: 2,
    label: 'SCENE 02 · IM 与消息',
    tone: 'vol1',
    title: 'IM 与消息：时序、重复与离线一致',
    shortTitle: 'IM 与消息',
    description:
      '围绕单聊、群聊、离线消息、多端同步与推送，拆解消息乱序、重复、丢失和状态不一致的测试方法；附业务链路、风险地图、检查表与场景推演。',
    readMinutes: 10,
    updated: '2026-12-20',
    chain: [
      {
        stage: '01 发送与本地回显',
        what: '客户端生成 clientMsgId，先在本地显示发送中，再等待服务端确认并返回 serverSeq。',
        focus: '失败重试不能产生两条消息；发送中、失败、重发的状态切换要清楚；用户不能靠本地时间定顺序。',
      },
      {
        stage: '02 排序与投递',
        what: '服务端为每个会话分配单调递增的消息序号，并投递给在线成员；群聊还要扇出到多个接收者。',
        focus: '多端同时发送、同毫秒消息、群聊扇出延迟和部分失败；接收端必须按服务端序号排序。',
      },
      {
        stage: '03 离线与补拉',
        what: '离线期间消息进入存储，客户端重连后基于游标或 lastSeq 补拉缺失区间。',
        focus: '游标推进时机、分页截断、补拉与实时推送重叠、超过保留期和游标丢失后的恢复。',
      },
      {
        stage: '04 多端同步与状态',
        what: '已读回执、撤回、删除、置顶等状态在多个端之间同步。',
        focus: '一端撤回后其他端是否立即或最终一致；已读回执乱序、未读数重复扣减或无法清零。',
      },
      {
        stage: '05 推送与弱网恢复',
        what: '长连接断开后通过系统推送唤醒，客户端回到前台再拉取增量消息。',
        focus: '推送与长连接双通道去重、切网/后台恢复、弱网重连风暴、应用内已读后通知未取消。',
      },
    ],
    risks: [
      {
        risk: '消息乱序',
        trigger: '客户端按本地时间排序，多端并发发送，或补拉消息与实时消息合并方式不对。',
        impact: '对话上下文颠倒，用户误解回复关系。',
        check: '以 serverSeq 为唯一顺序；并发发送、离线合并与多端登录都要验证。',
      },
      {
        risk: '消息重复',
        trigger: '发送超时重试、补拉区间重叠、实时推送与补拉同时到达。',
        impact: '同一消息出现两次，重复提醒，未读数多算。',
        check: 'clientMsgId 与服务端 msgId 双层去重；重试、补拉与多端渲染都要幂等。',
      },
      {
        risk: '消息丢失 / 空洞',
        trigger: '重连游标过旧或提前推进、分页截断、离线消息过期、服务端扇出失败。',
        impact: '用户看到缺消息、上下文断裂，甚至漏掉关键通知。',
        check: '游标推进依赖持久化与渲染成功；序号缺口检测与告警；过期策略明确。',
      },
      {
        risk: '撤回 / 已读不一致',
        trigger: '多端并发、离线端重连、群聊权限差异、已读回执乱序。',
        impact: '已撤回内容仍可见，未读数错误，用户怀疑隐私泄露。',
        check: '状态事件带版本与序号；离线重放后结果一致；按角色校验撤回权限。',
      },
      {
        risk: '推送重复或漏推',
        trigger: '长连接与厂商推送同时存在、应用内已读后未取消通知、通知去重键设计不当。',
        impact: '用户收到重复或过时通知，重要消息反而被淹没。',
        check: '通知去重键、前台/后台状态切换、已读后取消、弱网补推。',
      },
      {
        risk: '群聊扇出失败',
        trigger: '大群成员多、逐个投递部分失败、重试导致重复或延迟。',
        impact: '部分成员收不到消息，群内信息不一致。',
        check: '扇出失败重试与补偿、延迟监控、成员列表变更时的边界。',
      },
    ],
    checklist: [
      {
        group: '发送与幂等',
        items: [
          '同一 clientMsgId 重复发送或超时重试，只展示一条消息，且最终状态一致。',
          '发送中、失败、重发、成功后，本地列表与服务端记录能对应，不出现幽灵消息。',
          '多端同时发送同一会话，服务端序号唯一且各端最终顺序一致。',
          '撤回/删除后重发或重试不会把已撤回消息重新带回。',
        ],
      },
      {
        group: '排序与补拉',
        items: [
          '接收端不按本地时间排序，而以服务端序号或统一逻辑排序。',
          '断线期间产生多条消息，重连后按游标补拉完整，不重不漏。',
          '实时推送与补拉区间重叠时能去重，序号空洞能被检测。',
          '游标丢失、超过离线保留期、分页拉取中断后的行为有明确提示或恢复路径。',
        ],
      },
      {
        group: '多端与状态',
        items: [
          'A 端撤回消息后，B/C 端在线、离线重连、通知栏都能正确更新。',
          '已读回执乱序、重复到达时，未读数只扣一次并能清零。',
          '群聊中不同角色撤回权限正确，历史消息与提示文案一致。',
          '多端登录/下线时，消息同步和未读状态不互相覆盖。',
        ],
      },
      {
        group: '弱网与推送',
        items: [
          '切 Wi-Fi/蜂窝、前后台切换、锁屏解锁、断线重连后消息顺序和状态正确。',
          '长连接与系统推送并发到达时，应用内只展示一次、通知栏不重复。',
          '应用内已读后，已展示的推送被取消或不再重复提醒。',
          '弱网重连不会引发无限重试风暴或重复拉取全量历史。',
        ],
      },
    ],
    example: {
      title: '断线 30 秒后重连，为什么少了两条消息？（教学示例，非真实客户数据）',
      premise: 'B 离线期间 A 连续发送 3 条消息，服务端序号为 101、102、103；B 本地游标为 99。',
      walkthrough: [
        'B 重连后发起补拉，服务端返回 100–103；前端先渲染 100，却在渲染完成前把游标推进到 103。',
        '此时实时通道又推送 102、103，客户端按 msgId 去重，所以只看到 100、102、103，缺失的 101 被后续游标跳过。',
        '如果补拉和排序都依赖服务端序号，并在消息持久化渲染成功后才推进游标，才能避免「游标前进但内容没落盘」。',
        '再加一层序号缺口检测：发现 100 后直接到 102 时触发补拉或告警，而不是静默继续。',
      ],
      verdict: 'IM 的「最终一致」不能只看接口返回成功。要检查客户端游标推进、渲染落盘、去重与缺口检测，并在弱网、多端和离线重连中复现。',
    },
    chapters: [9, 11, 12, 31, 35, 38],
    interviewIds: ['im-message-order', 'retry-storm', 'flaky-playwright', 'eventual-consistency'],
    tasks: ['api-testing-automation', 'web-app-miniprogram', 'defect-repro-regression'],
    cases: [],
    references: [
      { label: 'RFC 6455 · The WebSocket Protocol', href: 'https://www.rfc-editor.org/rfc/rfc6455.html' },
      { label: 'Apache Kafka 文档 · Message Delivery Semantics', href: 'https://kafka.apache.org/documentation/#semantics' },
    ],
    boundary:
      '消息模型因产品与基础设施而异：长连接、推送、消息存储和排序策略都可能不同。本节提供通用风险清单与测试思路，不规定唯一实现；所有账号、消息与序号均为虚构示例。',
    keywords: ['IM', '消息', '乱序', '重复消费', '离线消息', '多端同步', '推送', 'WebSocket'],
  },
  {
    slug: 'saas-multitenancy',
    order: 3,
    label: 'SCENE 03 · SaaS 多租户',
    tone: 'vol5',
    title: 'SaaS 多租户：权限、隔离与计费边界',
    shortTitle: 'SaaS 多租户',
    description:
      '围绕租户边界、角色权限、数据检索与导出、缓存附件、配额计费，拆解横向/纵向越权与串租户风险；附业务链路、风险地图、检查表与场景推演。',
    readMinutes: 10,
    updated: '2026-12-20',
    chain: [
      {
        stage: '01 登录与租户上下文',
        what: '用户可能属于一个或多个租户；登录后由服务端会话确定当前租户和可用角色。',
        focus: '租户 ID 不能只信客户端参数；切租户、邀请加入、跨租户链接和旧 Token 都要验证。',
      },
      {
        stage: '02 请求鉴权与 RBAC',
        what: '每个请求先认证身份，再校验当前租户内的角色与资源操作权限。',
        focus: '横向越权（同角色跨租户/跨用户）和纵向越权（低角色调高权限接口）是两条主线。',
      },
      {
        stage: '03 数据读写与检索',
        what: '列表、详情、搜索、导出、附件、消息和缓存都按租户隔离。',
        focus: '每个查询是否强制带租户条件；缓存 key、搜索索引和异步导出任务是否带租户上下文。',
      },
      {
        stage: '04 配额与计费',
        what: '按订阅计划统计用量、限额和账期，超出套餐时限制或降级。',
        focus: '用量事件重复上报、跨账期、重试与并发可能造成重复计费或串账。',
      },
      {
        stage: '05 成员与租户生命周期',
        what: '邀请、移除、降权、转交管理员、租户注销和数据导出。',
        focus: '权限变更何时生效；被移除成员旧会话与缓存是否失效；注销后数据是否按约清除。',
      },
    ],
    risks: [
      {
        risk: '横向越权（跨租户/跨用户）',
        trigger: '修改 URL/接口里的对象 ID 或 tenantId，服务端只按 ID 查询而不校验归属。',
        impact: '看到或修改其他客户的订单、客户资料、附件，造成数据泄露。',
        check: '所有详情、更新、删除、导出和批量接口都用另一租户账号做越权尝试。',
      },
      {
        risk: '纵向越权（低角色高操作）',
        trigger: '前端隐藏了按钮，但后端接口没有校验角色或资源权限。',
        impact: '普通成员可以邀请/移除管理员、导出全量数据或修改计费信息。',
        check: '按「角色 × 资源 × 动作」做权限矩阵，直接调用接口验证，不只看页面。',
      },
      {
        risk: '缓存 / 搜索 / 导出串租户',
        trigger: '缓存 key 或搜索索引漏掉租户标识，异步导出任务复用错误上下文。',
        impact: 'A 租户看到 B 租户数据，且问题可能间歇出现。',
        check: '检查缓存键、索引过滤、异步任务参数和下载链接归属，构造同键不同租户请求。',
      },
      {
        risk: '成员移除或降权不生效',
        trigger: '旧 Token/会话仍有效，权限缓存未失效，接口只校验登录不校验最新角色。',
        impact: '离职或已移除成员仍能访问敏感数据。',
        check: '移除/降权后用旧会话访问，核对生效延迟、缓存与审计。',
      },
      {
        risk: '配额与计费串账',
        trigger: '用量事件重试、异步聚合回放、账期边界或租户标识丢失。',
        impact: '客户被重复计费或免费超额使用。',
        check: '同一用量事件幂等、账期边界、超额限制与通知，核对用量明细和账单。',
      },
      {
        risk: '注销 / 导出后数据残留',
        trigger: '数据散落在附件、备份、搜索索引或日志中，清理任务不完整。',
        impact: '违反客户约定与隐私要求，产生合规风险。',
        check: '注销流程能验证数据清除与保留期限；导出只包含本租户且授权正确。',
      },
    ],
    checklist: [
      {
        group: '租户边界',
        items: [
          '租户标识由服务端会话推导，不信任客户端直接传入的 tenantId。',
          '详情、更新、删除、导出、批量操作都用另一租户账号尝试访问并全部被拒绝。',
          '分享链接、回调链接、下载链接绑定租户和权限，不因猜中 ID 而越权。',
          '切换租户后页面缓存、筛选条件和未提交表单不残留上一个租户的数据。',
        ],
      },
      {
        group: '权限矩阵',
        items: [
          '列出角色 × 资源 × 动作，逐项用对应角色验证允许和拒绝路径。',
          '低权限角色直接调用高权限接口（含批量、导入、导出）被后端拒绝。',
          '资源所有者、管理员和普通成员的边界明确，转交管理员后权限正确变化。',
          '移除成员或降权后，旧会话、旧 Token 和权限缓存的生效时间符合要求。',
          '拒绝访问返回一致的错误码和提示，不泄露其他租户资源是否存在。',
        ],
      },
      {
        group: '数据与缓存',
        items: [
          '列表、搜索、导出、附件和消息都按租户过滤，不存在「先查全量再前端过滤」。',
          '缓存 key、搜索索引、异步任务和日志上下文带租户标识。',
          '跨租户同名资源、相同邮箱、相同外部 ID 不会互相覆盖或串数据。',
          '租户注销或数据删除后，主要数据、附件、索引和备份保留策略符合约定并留下记录。',
        ],
      },
      {
        group: '计费与生命周期',
        items: [
          '同一用量事件重复上报或重试只计一次，账期边界归属明确。',
          '达到配额上限后的提示、限制或降级行为符合套餐规则。',
          '邀请、加入、移出租户和角色变化都能在审计日志中追溯。',
          '多租户账号切换租户时，不会自动继承另一租户的角色或令牌。',
        ],
      },
    ],
    example: {
      title: '只改了一个 ID，为什么导出到了别家数据？（教学示例，非真实客户数据）',
      premise: '某报表导出接口接收 reportId，页面只显示当前租户的报表；测试人员用两个租户账号构造了同样的报表编号。',
      walkthrough: [
        '页面层按当前租户筛选，普通用户看不到别家报表，因此手工点页面很难发现问题。',
        '直接调用导出接口时，服务端若只按 reportId 查询，没有同时校验 tenant_id 和请求者权限，就会生成包含另一租户数据的下载文件。',
        '更隐蔽的变体是：校验了 tenant_id，但异步导出任务只保存 reportId，执行时上下文丢失，再次查库时带错条件。',
        '测试要同时覆盖同步接口、异步任务、下载链接与缓存，用两个租户的真实会话交叉访问并检查下载内容。',
      ],
      verdict: '多租户隔离是服务端不变量，不是前端隐藏。用「角色 × 租户 × 资源」矩阵做越权测试，并把关键用例沉淀为自动化回归。',
    },
    chapters: [12, 31, 35, 40],
    interviewIds: ['saas-tenant-isolation', 'permission-cache', 'login-half-day'],
    tasks: ['requirements-review', 'api-testing-automation', 'release-test-report'],
    cases: [],
    references: [
      { label: 'OWASP Top 10 2021 · A01 Broken Access Control', href: 'https://owasp.org/Top10/A01_2021-Broken_Access_Control/' },
      { label: 'OWASP Application Security Verification Standard', href: 'https://owasp.org/www-project-application-security-verification-standard/' },
      { label: 'OWASP Cheat Sheet · Authorization', href: 'https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html' },
    ],
    boundary:
      '不同 SaaS 产品的租户模型、角色体系和合规要求差异很大。本节是通用测试检查起点，不构成法律或安全合规承诺；实际测试只可在已授权的账号与环境中进行。',
    keywords: ['SaaS', '多租户', '租户隔离', '权限', '越权', 'IDOR', 'RBAC', '缓存', '计费'],
  },
];

export const BUSINESS_BY_SLUG = new Map(BUSINESS_SCENARIOS.map((scenario) => [scenario.slug, scenario]));
