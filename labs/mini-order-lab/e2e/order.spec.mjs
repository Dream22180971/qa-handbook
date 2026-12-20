import { test, expect } from '@playwright/test';

async function createOrder(page, sku = 'NOTEBOOK-A5') {
  await expect(page.locator(`button[data-sku="${sku}"]`)).toBeVisible();
  const before = await page.locator('.order-card').count();
  await page.locator(`button[data-sku="${sku}"]`).click();
  await expect(page.locator('.order-card')).toHaveCount(before + 1);
  const card = page.locator('.order-card').first();
  const id = await card.getAttribute('data-order-id');
  expect(id).toMatch(/^ord_\d{4}$/);
  await expect(card.locator('.status')).toHaveText('待支付');
  return id;
}

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#health')).toContainText('API 正常');
  await expect(page.locator('#catalog .product-card')).toHaveCount(3);
});

test('创建订单并支付，刷新后状态保留', async ({ page }) => {
  const id = await createOrder(page);
  const order = page.locator(`[data-order-id="${id}"]`);
  await expect(order).toContainText('¥28.00');

  await order.getByRole('button', { name: '支付', exact: true }).click();
  await expect(order.locator('.status')).toHaveText('已支付');
  await expect(order).toContainText(/支付单 pay_\d{4}/);
  await expect(page.locator('#toast')).toContainText('支付成功');

  await page.reload();
  await expect(page.locator(`[data-order-id="${id}"] .status`)).toHaveText('已支付');
});

test('余额不足时订单保持待支付，可换新键再次支付', async ({ page }) => {
  const id = await createOrder(page, 'GEL-PEN-3');
  const order = page.locator(`[data-order-id="${id}"]`);

  await order.getByRole('button', { name: '模拟余额不足' }).click();
  await expect(page.locator('#toast')).toContainText('支付未完成');
  await expect(order.locator('.status')).toHaveText('待支付');

  await order.getByRole('button', { name: '支付', exact: true }).click();
  await expect(order.locator('.status')).toHaveText('已支付');
  await expect(order).toContainText(/支付单 pay_\d{4}/);
});

test('网络中断后点击重试会复用同一个幂等键', async ({ page }) => {
  const capturedKeys = [];
  await page.route('**/api/orders/*/pay', async (route) => {
    capturedKeys.push(route.request().headers()['idempotency-key'] || '');
    if (capturedKeys.length === 1) {
      await route.abort('failed');
    } else {
      await route.continue();
    }
  });

  const id = await createOrder(page);
  const order = page.locator(`[data-order-id="${id}"]`);
  await order.getByRole('button', { name: '支付', exact: true }).click();

  await expect(page.locator('#retry-banner')).toBeVisible();
  await expect(page.locator('#retry-banner')).toContainText(capturedKeys[0]);
  await page.locator('#retry-payment').click();

  await expect(order.locator('.status')).toHaveText('已支付');
  await expect(page.locator('#retry-banner')).toBeHidden();
  expect(capturedKeys).toHaveLength(2);
  expect(capturedKeys[0]).toBeTruthy();
  expect(capturedKeys[1]).toBe(capturedKeys[0]);
});

test('取消待支付订单后不再显示支付操作', async ({ page }) => {
  const id = await createOrder(page, 'MUG-01');
  const order = page.locator(`[data-order-id="${id}"]`);

  await order.getByRole('button', { name: '取消订单' }).click();
  await expect(order.locator('.status')).toHaveText('已取消');
  await expect(order.getByRole('button', { name: '支付', exact: true })).toHaveCount(0);
  await expect(order).toContainText('订单已取消');
});

test('移动端 390px 无横向溢出，商品与订单可操作', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('#catalog .product-card')).toHaveCount(3);

  const id = await createOrder(page, 'NOTEBOOK-A5');
  const noOverflow = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
  expect(noOverflow).toBe(true);
  const order = page.locator(`[data-order-id="${id}"]`);
  await expect(order.getByRole('button', { name: '支付', exact: true })).toBeVisible();
});
