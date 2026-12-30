import http from 'k6/http';
import { check } from 'k6';

const data = JSON.parse(open('./data.json'));
export const options = {
  vus: 1,
  iterations: 1,
  thresholds: { checks: ['rate==1'] },
};

export default function () {
  const res = http.get((__ENV.BASE_URL || 'http://127.0.0.1:8080') + '/products/' + data.productId);
  check(res, {
    '商品接口返回 200': r => r.status === 200,
    '单价符合预期': r => r.json('priceCents') === data.priceCents,
  });
}
