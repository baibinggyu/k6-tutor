import http from 'k6/http';
import { check, sleep } from 'k6';
import { Counter } from 'k6/metrics';

const data = JSON.parse(open('./data.json'));
const busy = new Counter('busy_responses');

export const thresholds = {
  http_req_failed: ['rate<0.01'],
  'http_req_duration{expected_response:true}': ['p(95)<250'],
  checks: ['rate>0.99'],
};

export function browse() {
  const res = http.get((__ENV.BASE_URL || 'http://127.0.0.1:8080') + '/products/' + data.productId);
  busy.add(res.status === 503 ? 1 : 0);
  check(res, {
    '成功获取商品': r => r.status === 200 && r.json('id') === data.productId && r.json('priceCents') === data.priceCents,
  });
  sleep(0.1);
}


export const options = {
  stages: [
    { duration: '4s', target: 3 },
    { duration: '6s', target: 20 },
    { duration: '5s', target: 20 },
    { duration: '3s', target: 0 },
  ],
  thresholds,
};

export default browse;
