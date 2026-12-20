import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from '../src/app.mjs';

async function startLab(t, options = { paymentDelayMs: 30 }) {
  const server = createServer(options);
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  t.after(() => new Promise((resolve) => server.close(resolve)));
  const base = `http://127.0.0.1:${server.address().port}`;
  async function call(path, { method = 'GET', body, headers = {} } = {}) {
    const response = await fetch(base + path, {
      method,
      headers: {
        ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
        ...headers,
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
    const text = await response.text();
    let data = null;
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      data = text;
    }
    return { status: response.status, data, text, headers: response.headers };
  }
  return { base, call };
}

async function createOrder(call, sku = 'NOTEBOOK-A5', quantity = 1) {
  const result = await call('/api/orders', { method: 'POST', body: { sku, quantity } });
  assert.equal(result.status, 201);
  return result.data.order;
}

test('catalog exposes server-side prices and order creation validates input', async (t) => {
  const { call } = await startLab(t);
  const catalog = await call('/api/catalog');
  assert.equal(catalog.status, 200);
  assert.equal(catalog.data.items.length, 3);

  const order = await createOrder(call, 'NOTEBOOK-A5', 2);
  assert.equal(order.amount, 5600);
  assert.equal(order.unitPrice, 2800);
  assert.equal(order.quantity, 2);
  assert.equal(order.status, 'pending');
  assert.equal(order.currency, 'CNY');

  assert.equal((await call('/api/orders', { method: 'POST', body: { sku: 'UNKNOWN', quantity: 1 } })).status, 400);
  assert.equal((await call('/api/orders', { method: 'POST', body: { sku: 'MUG-01', quantity: 0 } })).status, 400);
  assert.equal((await call('/api/orders', { method: 'POST', body: { sku: 'MUG-01', quantity: 1.5 } })).status, 400);
});

test('static UI is served and API paths do not leak files', async (t) => {
  const { call } = await startLab(t);
  const page = await call('/');
  assert.equal(page.status, 200);
  assert.match(page.headers.get('content-type') || '', /text\/html/);
  assert.match(page.text, /Mini Order Lab/);

  const health = await call('/api/health');
  assert.equal(health.status, 200);
  assert.equal(health.data.ok, true);
  assert.equal(health.data.service, 'mini-order-lab');

  const missing = await call('/api/unknown');
  assert.equal(missing.status, 404);
  assert.equal(missing.data.error, 'NOT_FOUND');
});

test('payment requires an idempotency key, then replays the same result', async (t) => {
  const { call } = await startLab(t);
  const order = await createOrder(call);

  const noKey = await call(`/api/orders/${order.id}/pay`, {
    method: 'POST',
    body: { cardToken: 'tok_ok' },
  });
  assert.equal(noKey.status, 400);
  assert.equal(noKey.data.error, 'IDEMPOTENCY_KEY_REQUIRED');

  const key = 'idem-happy-path-0001';
  const first = await call(`/api/orders/${order.id}/pay`, {
    method: 'POST',
    headers: { 'Idempotency-Key': key },
    body: { cardToken: 'tok_ok' },
  });
  assert.equal(first.status, 200);
  assert.equal(first.data.order.status, 'paid');
  assert.match(first.data.payment.id, /^pay_\d{4}$/);
  assert.equal(first.data.payment.amount, 2800);

  const replay = await call(`/api/orders/${order.id}/pay`, {
    method: 'POST',
    headers: { 'Idempotency-Key': key },
    body: { cardToken: 'tok_ok' },
  });
  assert.equal(replay.status, 200);
  assert.equal(replay.data.payment.id, first.data.payment.id);

  const health = await call('/api/health');
  assert.equal(health.data.payments, 1);

  const orderAfter = await call(`/api/orders/${order.id}`);
  assert.equal(orderAfter.data.order.status, 'paid');
  assert.equal(orderAfter.data.order.paymentId, first.data.payment.id);
});

test('the same idempotency key with another order or body is rejected', async (t) => {
  const { call } = await startLab(t);
  const firstOrder = await createOrder(call);
  const secondOrder = await createOrder(call, 'GEL-PEN-3');
  const key = 'idem-reuse-check-0001';

  const first = await call(`/api/orders/${firstOrder.id}/pay`, {
    method: 'POST',
    headers: { 'Idempotency-Key': key },
    body: { cardToken: 'tok_ok' },
  });
  assert.equal(first.status, 200);

  const otherOrder = await call(`/api/orders/${secondOrder.id}/pay`, {
    method: 'POST',
    headers: { 'Idempotency-Key': key },
    body: { cardToken: 'tok_ok' },
  });
  assert.equal(otherOrder.status, 409);
  assert.equal(otherOrder.data.error, 'IDEMPOTENCY_KEY_REUSED');

  const second = await call(`/api/orders/${secondOrder.id}/pay`, {
    method: 'POST',
    headers: { 'Idempotency-Key': 'idem-reuse-check-0002' },
    body: { cardToken: 'tok_ok' },
  });
  assert.equal(second.status, 200);
  assert.equal((await call('/api/health')).data.payments, 2);
});

test('concurrent duplicate payment requests with one key create one payment', async (t) => {
  const { call } = await startLab(t, { paymentDelayMs: 60 });
  const order = await createOrder(call);
  const key = 'idem-concurrent-0001';

  const request = () =>
    call(`/api/orders/${order.id}/pay`, {
      method: 'POST',
      headers: { 'Idempotency-Key': key },
      body: { cardToken: 'tok_ok' },
    });
  const [first, second] = await Promise.all([request(), request()]);
  assert.equal(first.status, 200);
  assert.equal(second.status, 200);
  assert.equal(first.data.payment.id, second.data.payment.id);
  assert.equal((await call('/api/health')).data.payments, 1);
});

test('a new key cannot pay an already paid order again', async (t) => {
  const { call } = await startLab(t);
  const order = await createOrder(call);

  const first = await call(`/api/orders/${order.id}/pay`, {
    method: 'POST',
    headers: { 'Idempotency-Key': 'idem-paid-once-0001' },
    body: { cardToken: 'tok_ok' },
  });
  assert.equal(first.status, 200);

  const second = await call(`/api/orders/${order.id}/pay`, {
    method: 'POST',
    headers: { 'Idempotency-Key': 'idem-paid-once-0002' },
    body: { cardToken: 'tok_ok' },
  });
  assert.equal(second.status, 409);
  assert.equal(second.data.error, 'ORDER_NOT_PAYABLE');
  assert.equal((await call('/api/health')).data.payments, 1);
});

test('a declined payment keeps the order pending and can be retried with a new key', async (t) => {
  const { call } = await startLab(t);
  const order = await createOrder(call);
  const declineKey = 'idem-decline-0001';

  const declined = await call(`/api/orders/${order.id}/pay`, {
    method: 'POST',
    headers: { 'Idempotency-Key': declineKey },
    body: { cardToken: 'tok_decline' },
  });
  assert.equal(declined.status, 402);
  assert.equal(declined.data.error, 'PAYMENT_DECLINED');

  const replayDecline = await call(`/api/orders/${order.id}/pay`, {
    method: 'POST',
    headers: { 'Idempotency-Key': declineKey },
    body: { cardToken: 'tok_decline' },
  });
  assert.equal(replayDecline.status, 402);
  assert.equal((await call(`/api/orders/${order.id}`)).data.order.status, 'pending');

  const retried = await call(`/api/orders/${order.id}/pay`, {
    method: 'POST',
    headers: { 'Idempotency-Key': 'idem-decline-0002' },
    body: { cardToken: 'tok_ok' },
  });
  assert.equal(retried.status, 200);
  assert.equal(retried.data.order.status, 'paid');
  assert.equal((await call('/api/health')).data.payments, 1);
});

test('cancelled orders cannot be paid and paid orders cannot be cancelled', async (t) => {
  const { call } = await startLab(t);
  const pending = await createOrder(call, 'MUG-01');

  const cancelled = await call(`/api/orders/${pending.id}/cancel`, { method: 'POST' });
  assert.equal(cancelled.status, 200);
  assert.equal(cancelled.data.order.status, 'cancelled');

  const payCancelled = await call(`/api/orders/${pending.id}/pay`, {
    method: 'POST',
    headers: { 'Idempotency-Key': 'idem-cancel-0001' },
    body: { cardToken: 'tok_ok' },
  });
  assert.equal(payCancelled.status, 409);
  assert.equal(payCancelled.data.error, 'ORDER_NOT_PAYABLE');

  const cancelAgain = await call(`/api/orders/${pending.id}/cancel`, { method: 'POST' });
  assert.equal(cancelAgain.status, 409);
  assert.equal(cancelAgain.data.error, 'ORDER_NOT_CANCELLABLE');

  const paid = await createOrder(call, 'GEL-PEN-3');
  const paidResult = await call(`/api/orders/${paid.id}/pay`, {
    method: 'POST',
    headers: { 'Idempotency-Key': 'idem-cancel-0002' },
    body: { cardToken: 'tok_ok' },
  });
  assert.equal(paidResult.status, 200);
  const cancelPaid = await call(`/api/orders/${paid.id}/cancel`, { method: 'POST' });
  assert.equal(cancelPaid.status, 409);
  assert.equal(cancelPaid.data.error, 'ORDER_NOT_CANCELLABLE');
});

test('unknown orders and invalid payment tokens return explicit errors', async (t) => {
  const { call } = await startLab(t);
  assert.equal((await call('/api/orders/ord_9999')).status, 404);
  assert.equal((await call('/api/orders/ord_9999/pay', {
    method: 'POST',
    headers: { 'Idempotency-Key': 'idem-missing-order-0001' },
    body: { cardToken: 'tok_ok' },
  })).status, 404);

  const order = await createOrder(call);
  const invalidToken = await call(`/api/orders/${order.id}/pay`, {
    method: 'POST',
    headers: { 'Idempotency-Key': 'idem-invalid-token-0001' },
    body: { cardToken: 'tok_unknown' },
  });
  assert.equal(invalidToken.status, 400);
  assert.equal(invalidToken.data.error, 'INVALID_CARD_TOKEN');
});
