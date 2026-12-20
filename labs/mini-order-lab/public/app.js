const catalogEl = document.getElementById('catalog');
const ordersEl = document.getElementById('orders');
const ordersEmptyEl = document.getElementById('orders-empty');
const healthEl = document.getElementById('health');
const healthTextEl = document.getElementById('health-text');
const toastEl = document.getElementById('toast');
const retryBannerEl = document.getElementById('retry-banner');
const retryBannerTextEl = document.getElementById('retry-banner-text');
const retryButtonEl = document.getElementById('retry-payment');
const refreshButtonEl = document.getElementById('refresh-orders');

const state = {
  catalog: [],
  orders: [],
  busyOrders: new Set(),
  busyCreate: new Set(),
  retryAttempt: null,
};

let toastTimer;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => {
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return map[ch] || ch;
  });
}

function formatMoney(cents) {
  return `¥${(Number(cents) / 100).toFixed(2)}`;
}

function formatTime(iso) {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleString('zh-CN', {
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
}

function showToast(message, type = 'success') {
  if (!toastEl) return;
  window.clearTimeout(toastTimer);
  toastEl.textContent = message;
  toastEl.className = `toast show${type === 'error' ? ' error' : ''}`;
  toastEl.hidden = false;
  toastTimer = window.setTimeout(() => {
    toastEl.classList.remove('show');
    window.setTimeout(() => {
      if (!toastEl.classList.contains('show')) toastEl.hidden = true;
    }, 200);
  }, 4500);
}

async function requestJson(url, options = {}) {
  const response = await fetch(url, {
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...(options.headers || {}),
    },
    ...options,
  });
  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }
  return { response, data };
}

function statusLabel(status) {
  if (status === 'pending') return '待支付';
  if (status === 'paid') return '已支付';
  if (status === 'cancelled') return '已取消';
  return status;
}

function renderHealth(ok) {
  if (!healthEl || !healthTextEl) return;
  healthEl.classList.toggle('ok', ok);
  healthEl.classList.toggle('error', !ok);
  healthTextEl.textContent = ok ? 'API 正常 · 内存数据' : '无法连接 API';
}

function renderCatalog() {
  if (!catalogEl) return;
  catalogEl.innerHTML = state.catalog
    .map(
      (item) => `
        <article class="product-card">
          <div class="product-info">
            <h3>${escapeHtml(item.name)}</h3>
            <p>${escapeHtml(item.sku)} · ${formatMoney(item.unitPrice)}</p>
          </div>
          <button class="btn btn-small" type="button" data-sku="${escapeHtml(item.sku)}" ${state.busyCreate.has(item.sku) ? 'disabled' : ''}>
            ${state.busyCreate.has(item.sku) ? '创建中…' : '下单'}
          </button>
        </article>`,
    )
    .join('');
}

function orderActions(order) {
  const busy = state.busyOrders.has(order.id);
  if (order.status === 'pending') {
    return `
      <button class="btn btn-pay" type="button" data-action="pay" data-card="tok_ok" ${busy ? 'disabled' : ''}>${busy ? '处理中…' : '支付'}</button>
      <button class="btn btn-ghost" type="button" data-action="pay" data-card="tok_decline" ${busy ? 'disabled' : ''}>模拟余额不足</button>
      <button class="btn btn-text" type="button" data-action="cancel" ${busy ? 'disabled' : ''}>取消订单</button>
      <span class="order-note">金额由服务端计算 · 幂等键自动生成</span>`;
  }
  if (order.status === 'paid') {
    return `<span class="order-note">支付单 <strong>${escapeHtml(order.paymentId || '—')}</strong> · 支付成功 · ${escapeHtml(formatTime(order.paidAt))}</span>`;
  }
  if (order.status === 'cancelled') {
    return '<span class="order-note">订单已取消，不能再支付。</span>';
  }
  return '';
}

function renderOrders() {
  if (!ordersEl || !ordersEmptyEl) return;
  ordersEmptyEl.hidden = state.orders.length > 0;
  ordersEl.innerHTML = state.orders
    .map(
      (order) => `
        <article class="order-card" data-order-id="${escapeHtml(order.id)}" data-status="${escapeHtml(order.status)}">
          <div class="order-main">
            <div>
              <p class="order-id">${escapeHtml(order.id)} · ${escapeHtml(formatTime(order.createdAt))}</p>
              <h3>${escapeHtml(order.name)}</h3>
              <p class="order-meta">${formatMoney(order.unitPrice)} × ${escapeHtml(order.quantity)} · 合计 <strong>${formatMoney(order.amount)}</strong></p>
            </div>
            <span class="status status-${escapeHtml(order.status)}">${escapeHtml(statusLabel(order.status))}</span>
          </div>
          <div class="order-actions">${orderActions(order)}</div>
        </article>`,
    )
    .join('');
}

function renderRetryBanner() {
  if (!retryBannerEl || !retryBannerTextEl) return;
  if (!state.retryAttempt) {
    retryBannerEl.hidden = true;
    return;
  }
  const { orderId, key } = state.retryAttempt;
  retryBannerEl.hidden = false;
  retryBannerTextEl.textContent = `订单 ${orderId} 上次支付网络中断，结果未知。已保留幂等键 ${key}，重试会复用它，避免重复扣款。`;
}

async function loadHealth() {
  try {
    const { response, data } = await requestJson('/api/health');
    renderHealth(response.ok && data?.ok === true);
  } catch {
    renderHealth(false);
  }
}

async function loadCatalog() {
  const { response, data } = await requestJson('/api/catalog');
  if (!response.ok || !Array.isArray(data?.items)) throw new Error('商品列表加载失败');
  state.catalog = data.items;
  renderCatalog();
}

async function loadOrders() {
  const { response, data } = await requestJson('/api/orders');
  if (!response.ok || !Array.isArray(data?.orders)) throw new Error('订单列表加载失败');
  state.orders = data.orders;
  renderOrders();
}

async function createOrder(sku) {
  if (state.busyCreate.has(sku)) return;
  state.busyCreate.add(sku);
  renderCatalog();
  try {
    const { response, data } = await requestJson('/api/orders', {
      method: 'POST',
      body: JSON.stringify({ sku, quantity: 1 }),
    });
    if (!response.ok) {
      showToast(data?.message || '创建订单失败', 'error');
      return;
    }
    showToast(`已创建订单 ${data.order.id} · ${formatMoney(data.order.amount)}`, 'success');
    await loadOrders();
  } catch {
    showToast('创建订单失败：无法连接 API', 'error');
    renderHealth(false);
  } finally {
    state.busyCreate.delete(sku);
    renderCatalog();
  }
}

async function payOrder(orderId, cardToken, { reuseKey = false } = {}) {
  if (state.busyOrders.has(orderId)) return;
  const key =
    reuseKey && state.retryAttempt && state.retryAttempt.orderId === orderId && state.retryAttempt.cardToken === cardToken
      ? state.retryAttempt.key
      : crypto.randomUUID();

  state.busyOrders.add(orderId);
  renderOrders();
  try {
    const { response, data } = await requestJson(`/api/orders/${encodeURIComponent(orderId)}/pay`, {
      method: 'POST',
      headers: { 'Idempotency-Key': key },
      body: JSON.stringify({ cardToken }),
    });
    if (state.retryAttempt?.orderId === orderId) {
      state.retryAttempt = null;
      renderRetryBanner();
    }
    if (!response.ok) {
      const message = data?.message || `支付失败（HTTP ${response.status}）`;
      showToast(`支付未完成：${message}`, 'error');
    } else {
      showToast(`支付成功 · ${data.payment.id} · ${formatMoney(data.payment.amount)}`, 'success');
    }
    await loadOrders();
  } catch {
    state.retryAttempt = { orderId, cardToken, key };
    renderRetryBanner();
    showToast('网络中断，支付结果未知。请点击「重试上次支付」，客户端会复用同一幂等键。', 'error');
    renderHealth(false);
  } finally {
    state.busyOrders.delete(orderId);
    renderOrders();
  }
}

async function cancelOrder(orderId) {
  if (state.busyOrders.has(orderId)) return;
  state.busyOrders.add(orderId);
  renderOrders();
  try {
    const { response, data } = await requestJson(`/api/orders/${encodeURIComponent(orderId)}/cancel`, {
      method: 'POST',
    });
    if (!response.ok) {
      showToast(data?.message || '取消订单失败', 'error');
    } else {
      showToast(`订单 ${orderId} 已取消`, 'success');
    }
    await loadOrders();
  } catch {
    showToast('取消订单失败：无法连接 API', 'error');
    renderHealth(false);
  } finally {
    state.busyOrders.delete(orderId);
    renderOrders();
  }
}

catalogEl?.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-sku]');
  if (!button) return;
  createOrder(button.dataset.sku || '');
});

ordersEl?.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  const card = button.closest('[data-order-id]');
  const orderId = card?.dataset.orderId;
  if (!orderId) return;
  const action = button.dataset.action;
  if (action === 'pay') {
    const token = button.dataset.card || 'tok_ok';
    const normalized = token === 'tok_decline' ? 'tok_decline' : 'tok_ok';
    payOrder(orderId, normalized);
  } else if (action === 'cancel') {
    cancelOrder(orderId);
  }
});

retryButtonEl?.addEventListener('click', () => {
  const attempt = state.retryAttempt;
  if (!attempt) return;
  payOrder(attempt.orderId, attempt.cardToken, { reuseKey: true });
});

refreshButtonEl?.addEventListener('click', async () => {
  await loadHealth();
  await loadOrders().catch(() => showToast('刷新订单失败：无法连接 API', 'error'));
});

async function boot() {
  await loadHealth();
  try {
    await Promise.all([loadCatalog(), loadOrders()]);
  } catch (error) {
    showToast(error instanceof Error ? error.message : '页面初始化失败', 'error');
    renderHealth(false);
  }
}

boot();
