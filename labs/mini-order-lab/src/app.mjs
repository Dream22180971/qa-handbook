import http from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const MODULE_DIR = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.resolve(MODULE_DIR, '..', 'public');

export const CATALOG = [
  { sku: 'NOTEBOOK-A5', name: 'A5 方格笔记本', unitPrice: 2800 },
  { sku: 'GEL-PEN-3', name: '中性笔三支装', unitPrice: 1500 },
  { sku: 'MUG-01', name: '白色马克杯', unitPrice: 3900 },
];

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function sendJson(res, status, body, extraHeaders = {}) {
  const payload = JSON.stringify(body);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Content-Length': Buffer.byteLength(payload),
    ...extraHeaders,
  });
  res.end(payload);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > 64 * 1024) {
        reject(Object.assign(new Error('Payload too large'), { code: 'PAYLOAD_TOO_LARGE' }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (chunks.length === 0) {
        resolve({});
        return;
      }
      try {
        const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8'));
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          reject(Object.assign(new Error('Body must be a JSON object'), { code: 'INVALID_JSON' }));
          return;
        }
        resolve(parsed);
      } catch {
        reject(Object.assign(new Error('Invalid JSON body'), { code: 'INVALID_JSON' }));
      }
    });
    req.on('error', reject);
  });
}

function publicOrder(order) {
  return { ...order };
}

export function createServer({ paymentDelayMs = Number(process.env.PAYMENT_DELAY_MS ?? 60) } = {}) {
  let orderSeq = 0;
  let paymentSeq = 0;
  const orders = new Map();
  const payments = new Map();
  const idempotency = new Map();

  async function processPayment(order, cardToken) {
    await sleep(paymentDelayMs);

    if (order.status !== 'pending') {
      return {
        status: 409,
        body: {
          error: 'ORDER_NOT_PAYABLE',
          message: `订单当前状态为 ${order.status}，不能再次支付`,
        },
      };
    }

    if (cardToken === 'tok_decline') {
      return {
        status: 402,
        body: {
          error: 'PAYMENT_DECLINED',
          message: '发卡行拒绝了本次支付（演示）',
        },
      };
    }

    paymentSeq += 1;
    const payment = {
      id: `pay_${String(paymentSeq).padStart(4, '0')}`,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      status: 'succeeded',
      createdAt: new Date().toISOString(),
    };
    payments.set(payment.id, payment);

    order.status = 'paid';
    order.paymentId = payment.id;
    order.paidAt = payment.createdAt;

    return {
      status: 200,
      body: { order: publicOrder(order), payment },
    };
  }

  async function handlePay(req, res, orderId) {
    const order = orders.get(orderId);
    if (!order) {
      return sendJson(res, 404, { error: 'ORDER_NOT_FOUND', message: '订单不存在' });
    }

    const rawKey = req.headers['idempotency-key'];
    const key = Array.isArray(rawKey) ? rawKey[0] : rawKey;
    if (typeof key !== 'string' || key.trim().length < 8 || key.trim().length > 100) {
      return sendJson(res, 400, {
        error: 'IDEMPOTENCY_KEY_REQUIRED',
        message: '请通过 Idempotency-Key 请求头提供 8-100 位幂等键',
      });
    }
    const idempotencyKey = key.trim();

    let body;
    try {
      body = await readJsonBody(req);
    } catch (error) {
      if (error?.code === 'INVALID_JSON') {
        return sendJson(res, 400, { error: 'INVALID_JSON', message: '请求体不是合法 JSON 对象' });
      }
      if (error?.code === 'PAYLOAD_TOO_LARGE') {
        return sendJson(res, 413, { error: 'PAYLOAD_TOO_LARGE', message: '请求体过大' });
      }
      throw error;
    }

    const cardToken = typeof body.cardToken === 'string' ? body.cardToken : 'tok_ok';
    if (cardToken !== 'tok_ok' && cardToken !== 'tok_decline') {
      return sendJson(res, 400, {
        error: 'INVALID_CARD_TOKEN',
        message: '演示支持的 cardToken 只有 tok_ok 与 tok_decline',
      });
    }

    const fingerprint = JSON.stringify([order.id, order.amount, cardToken]);
    const existing = idempotency.get(idempotencyKey);
    if (existing) {
      if (existing.fingerprint !== fingerprint) {
        return sendJson(res, 409, {
          error: 'IDEMPOTENCY_KEY_REUSED',
          message: '同一幂等键不能用于不同订单或不同请求参数',
        });
      }
      const result = await existing.promise;
      return sendJson(res, result.status, result.body);
    }

    let resolvePromise;
    const promise = new Promise((resolve) => {
      resolvePromise = resolve;
    });
    idempotency.set(idempotencyKey, { fingerprint, promise });

    const result = await processPayment(order, cardToken);
    resolvePromise(result);
    return sendJson(res, result.status, result.body);
  }

  async function handleApi(req, res, pathname) {
    if (pathname === '/api/health' && req.method === 'GET') {
      return sendJson(res, 200, {
        ok: true,
        service: 'mini-order-lab',
        orders: orders.size,
        payments: payments.size,
      });
    }

    if (pathname === '/api/catalog' && req.method === 'GET') {
      return sendJson(res, 200, { currency: 'CNY', items: CATALOG });
    }

    if (pathname === '/api/orders' && req.method === 'GET') {
      const list = Array.from(orders.values()).map(publicOrder).reverse();
      return sendJson(res, 200, { orders: list });
    }

    if (pathname === '/api/orders' && req.method === 'POST') {
      let body;
      try {
        body = await readJsonBody(req);
      } catch (error) {
        if (error?.code === 'INVALID_JSON') {
          return sendJson(res, 400, { error: 'INVALID_JSON', message: '请求体不是合法 JSON 对象' });
        }
        if (error?.code === 'PAYLOAD_TOO_LARGE') {
          return sendJson(res, 413, { error: 'PAYLOAD_TOO_LARGE', message: '请求体过大' });
        }
        throw error;
      }

      const product = CATALOG.find((item) => item.sku === body.sku);
      if (!product) {
        return sendJson(res, 400, { error: 'INVALID_SKU', message: '商品不存在，请从商品列表中选择' });
      }
      const quantity = Number(body.quantity);
      if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
        return sendJson(res, 400, { error: 'INVALID_QUANTITY', message: '数量必须是 1-10 的整数' });
      }

      orderSeq += 1;
      const order = {
        id: `ord_${String(orderSeq).padStart(4, '0')}`,
        sku: product.sku,
        name: product.name,
        unitPrice: product.unitPrice,
        quantity,
        amount: product.unitPrice * quantity,
        currency: 'CNY',
        status: 'pending',
        paymentId: null,
        createdAt: new Date().toISOString(),
        paidAt: null,
      };
      orders.set(order.id, order);
      return sendJson(res, 201, { order: publicOrder(order) });
    }

    const orderMatch = pathname.match(/^\/api\/orders\/([^/]+)$/);
    if (orderMatch && req.method === 'GET') {
      const order = orders.get(decodeURIComponent(orderMatch[1]));
      if (!order) return sendJson(res, 404, { error: 'ORDER_NOT_FOUND', message: '订单不存在' });
      return sendJson(res, 200, { order: publicOrder(order) });
    }

    const payMatch = pathname.match(/^\/api\/orders\/([^/]+)\/pay$/);
    if (payMatch) {
      if (req.method !== 'POST') {
        return sendJson(res, 405, { error: 'METHOD_NOT_ALLOWED', message: '支付接口只支持 POST' }, { Allow: 'POST' });
      }
      return handlePay(req, res, decodeURIComponent(payMatch[1]));
    }

    const cancelMatch = pathname.match(/^\/api\/orders\/([^/]+)\/cancel$/);
    if (cancelMatch) {
      if (req.method !== 'POST') {
        return sendJson(res, 405, { error: 'METHOD_NOT_ALLOWED', message: '取消接口只支持 POST' }, { Allow: 'POST' });
      }
      const order = orders.get(decodeURIComponent(cancelMatch[1]));
      if (!order) return sendJson(res, 404, { error: 'ORDER_NOT_FOUND', message: '订单不存在' });
      if (order.status !== 'pending') {
        return sendJson(res, 409, {
          error: 'ORDER_NOT_CANCELLABLE',
          message: `订单当前状态为 ${order.status}，不能取消`,
        });
      }
      order.status = 'cancelled';
      return sendJson(res, 200, { order: publicOrder(order) });
    }

    return sendJson(res, 404, { error: 'NOT_FOUND', message: '接口不存在' });
  }

  async function serveStatic(req, res, pathname) {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      return sendJson(res, 405, { error: 'METHOD_NOT_ALLOWED', message: '静态资源只支持 GET' }, { Allow: 'GET, HEAD' });
    }
    const relative = pathname === '/' ? 'index.html' : decodeURIComponent(pathname.replace(/^\/+/, ''));
    const filePath = path.resolve(PUBLIC_DIR, relative);
    if (filePath !== PUBLIC_DIR && !filePath.startsWith(`${PUBLIC_DIR}${path.sep}`)) {
      return sendJson(res, 403, { error: 'FORBIDDEN', message: '非法路径' });
    }
    try {
      const data = await readFile(filePath);
      const type = MIME_TYPES[path.extname(filePath)] || 'application/octet-stream';
      res.writeHead(200, {
        'Content-Type': type,
        'Cache-Control': 'no-cache',
        'Content-Length': data.length,
      });
      if (req.method === 'HEAD') {
        res.end();
        return;
      }
      res.end(data);
    } catch {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
    }
  }

  return http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url || '/', 'http://127.0.0.1');
      const pathname = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, '') : '/';
      if (pathname.startsWith('/api/')) {
        await handleApi(req, res, pathname);
        return;
      }
      await serveStatic(req, res, pathname);
    } catch (error) {
      console.error('[mini-order-lab] unhandled error:', error);
      if (!res.headersSent) {
        sendJson(res, 500, { error: 'INTERNAL_ERROR', message: '服务器内部错误' });
      } else {
        res.end();
      }
    }
  });
}
