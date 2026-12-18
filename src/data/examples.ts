export interface CodeExample {
  id: string;
  chapter: number;
  title: string;
  description: string;
  language: string;
  filename: string;
  code: string;
}

export const EXAMPLES: CodeExample[] = [
  {
    id: 'login-defect-demo',
    chapter: 1,
    title: '从需求到缺陷：一个登录函数的三段对照',
    description: '需求写的是「连续输错 5 次锁定」，实现却漏掉了登录成功后清零计数。用这段代码理解需求、实现与测试之间的关系。',
    language: 'python',
    filename: 'login_defect_demo.py',
    code: `# 需求：密码连续输错 5 次后，账号应被锁定 15 分钟。
# 下面的实现遗漏了「登录成功后把错误计数清零」，是一个典型缺陷。

MAX_ATTEMPTS = 5

def login(username, password, user_db, attempts):
    if user_db.get(username) != password:
        attempts[username] = attempts.get(username, 0) + 1
        if attempts[username] >= MAX_ATTEMPTS:
            return "LOCKED"
        return "WRONG_PASSWORD"

    # 缺陷：登录成功后没有把 attempts[username] 清零
    return "SUCCESS"

# 能暴露这个缺陷的测试思路：
# 1. 错误密码 4 次          -> WRONG_PASSWORD
# 2. 正确密码 1 次          -> SUCCESS
# 3. 再错误密码 1 次        -> 期望 WRONG_PASSWORD，实际返回 LOCKED
`,
  },
  {
    id: 'verify-order-sql',
    chapter: 2,
    title: '用 SQL 确认数据是否真的写进了数据库',
    description: '页面提示「下单成功」不等于数据正确。三条查询分别验证订单状态、金额一致性与重复订单。',
    language: 'sql',
    filename: 'verify_order.sql',
    code: `-- 场景：下单成功后，验证订单主表与明细表是否一致

-- 1. 查订单状态与金额
SELECT order_no, status, amount, created_at
FROM orders
WHERE order_no = 'SO202612180001';

-- 2. 核对订单金额 = 明细金额之和
SELECT o.order_no, o.amount, SUM(i.price * i.quantity) AS detail_amount
FROM orders o
JOIN order_items i ON i.order_id = o.id
WHERE o.order_no = 'SO202612180001'
GROUP BY o.order_no, o.amount;

-- 3. 检查是否出现重复订单号（唯一约束失效时的经典问题）
SELECT order_no, COUNT(*) AS cnt
FROM orders
GROUP BY order_no
HAVING COUNT(*) > 1;
`,
  },
  {
    id: 'coupon-acceptance',
    chapter: 3,
    title: '把验收标准读成测试点',
    description: 'Given-When-Then 写清了主流程，但测试还要继续追问：活动过期、库存为零、未登录、重复领取、下单抵扣怎么办？',
    language: 'gherkin',
    filename: 'coupon_acceptance.feature',
    code: `# 用户故事：作为新用户，我希望领取一张新人优惠券，以便首单下单时抵扣。
Feature: 新人优惠券领取

  Scenario: 新用户首次领取优惠券
    Given 用户已注册且从未领取过新人券
    And 优惠券活动处于有效期内
    When 用户在活动页点击「领取」
    Then 账户中新增一张未使用的新人券
    And 页面提示「领取成功」

  Scenario: 同一用户重复领取
    Given 用户已经领取过新人券
    When 用户再次点击「领取」
    Then 页面提示「已领取过」
    And 账户中不新增优惠券

# 从验收标准继续补充的测试点：
# 活动未开始 / 已结束 / 库存为 0 / 未登录用户 / 领取后下单抵扣 / 取消订单后优惠券退回
`,
  },
  {
    id: 'error-defect-failure',
    chapter: 4,
    title: '错误、缺陷与失效：三者怎么对应',
    description: '开发把「满 100 减 20」理解成「满 100 打 8 折」是错误；代码写成 price * 0.8 是缺陷；用户被扣 96 元是失效。',
    language: 'python',
    filename: 'error_defect_failure.py',
    code: `# 错误（Error）：开发把「满 100 减 20」理解成「满 100 打 8 折」
# 缺陷（Defect）：代码里写成了 price * 0.8
# 失效（Failure）：用户买 120 元商品，应付 100 元，实际被扣 96 元

def checkout(price: float, full: float = 100, reduce: float = 20) -> float:
    """有缺陷的实现：把满减写成了打折。"""
    if price >= full:
        return price * 0.8          # <- 缺陷
    return price

def test_checkout_full_reduction():
    # 这条断言会失败：120 元用满减应支付 100 元，而不是 96 元
    assert checkout(120) == 100     # <- 失效在这里被观察到
`,
  },
];
