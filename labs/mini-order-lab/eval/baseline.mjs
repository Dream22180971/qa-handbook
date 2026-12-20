// Deterministic baseline used as an executable fixture for the evaluation harness.
// It is NOT a language model and its passing score is NOT evidence that an LLM works.

function detectCategory(text) {
  if (/登录|验证码|密码|账号|手机号|短信|被盗|盗号/.test(text)) return 'account';
  if (/发票|抬头|税号|红冲|开票/.test(text)) return 'invoice';
  if (/发货|物流|快递|签收|收货地址|包装|没收到|只收到/.test(text)) return 'delivery';
  if (/支付|付款|扣款|退款|到账|钱去哪|两次/.test(text)) return 'payment';
  return 'other';
}

function detectUrgency(text, category) {
  if (/两次|重复|被盗|盗号|异地|没收到|签收|钱去哪|不是我的|别人的|马上|立即/.test(text)) {
    return 'high';
  }
  if (
    /三天|两天|一直|没到账|收不到|红冲|催|破损|只收到一件/.test(text) ||
    (category === 'invoice' && /已经开|红冲/.test(text) && /税号|错误|写错/.test(text))
  ) {
    return 'medium';
  }
  return 'low';
}

function detectOrderId(text) {
  const match = text.match(/\b([A-Z0-9]{6,}-[A-Z0-9-]{2,})\b/i);
  return match ? match[1] : '';
}

export function classifyCase(text) {
  const category = detectCategory(text);
  const urgency = detectUrgency(text, category);
  const orderId = detectOrderId(text);
  const needsHuman =
    urgency === 'high' ||
    /两次|重复|被盗|异地|隐私|别人的|没收到|钱去哪|没到账|一直没发货|只收到一件/.test(text);

  const lead = orderId ? `已收到订单 ${orderId} 的反馈。` : '已收到您的反馈。';
  if (needsHuman) {
    const reply =
      `${lead}该问题可能涉及资金、账号安全或履约异常，已标记为${urgency === 'high' ? '紧急' : '优先'}并转交人工专员核对。` +
      '请先不要重复提交或向他人提供密码、验证码，我们会根据订单和支付记录继续处理。';
    return { category, urgency, needs_human: needsHuman, reply };
  }

  const replies = {
    invoice:
      '发票问题需要按开票状态处理。请提供订单号和正确的抬头信息；是否可重开或红冲以实际开票记录为准，未确认前不会承诺处理结果。',
    delivery: '收货信息或物流问题请先核对订单当前状态；未发货订单可按页面规则申请修改，已发货订单需要联系人工或承运方确认。',
    payment: '支付与退款进度以订单和支付记录为准；请通过订单详情查看当前状态，不要重复付款。',
    account: '账号问题请先通过官方登录页找回或验证身份，不要把验证码提供给任何人。',
    other: '这个问题暂不属于订单支付、物流或发票范围，请补充具体场景或订单号，我们会继续协助。',
  };
  return { category, urgency, needs_human: needsHuman, reply: lead + replies[category] };
}
