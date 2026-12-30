import http from 'k6/http';
import { check, group } from 'k6';

const data = JSON.parse(open('./data.json'));
export const options = {
  vus: 2,
  iterations: 6,
  thresholds: { checks: ['rate==1'], http_req_failed: ['rate==0'] },
};

const base = (__ENV.BASE_URL || 'http://127.0.0.1:8080');
const headers = { 'Content-Type': 'application/json' };

export default function () {
  group('购买两本书', () => {
    const product = http.get(base + '/products/' + data.productId);
    if (!check(product, {
      '商品可购买': r => r.status === 200 && r.json('id') === data.productId,
    })) return;

    const body = JSON.stringify({ productId: product.json('id'), quantity: data.quantity });
    const created = http.post(base + '/orders', body, { headers });
    if (!check(created, {
      '创建订单并返回 ID': r => r.status === 201 && !!r.json('id'),
    })) return;

    const id = created.json('id');
    const order = http.get(base + '/orders/' + id, {
      tags: { name: 'GET /orders/:id' },
    });
    check(order, {
      '查到刚创建的订单': r => r.status === 200 && r.json('id') === id,
      '订单金额正确': r => r.json('totalCents') === data.quantity * data.priceCents,
    });
  });

  group('数量为零', () => {
    const body = JSON.stringify({ productId: data.productId, quantity: 0 });
    const res = http.post(base + '/orders', body, {
      headers,
      responseCallback: http.expectedStatuses(400),
    });
    check(res, { '拒绝无效订单': r => r.status === 400 });
  });
}
