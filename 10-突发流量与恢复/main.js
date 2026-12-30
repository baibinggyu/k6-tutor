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


function phase(vus, startTime, duration) {
  return { executor: 'constant-vus', vus, startTime, duration, gracefulStop: '1s' };
}
export const options = {
  scenarios: {
    normal: phase(2, '0s', '3s'),
    spike: phase(25, '4s', '4s'),
    recovery: phase(2, '9s', '5s'),
  },
  thresholds: {
    'http_req_failed{scenario:normal}': ['rate==0'],
    'busy_responses{scenario:spike}': ['count>0'],
    'http_req_failed{scenario:recovery}': ['rate==0'],
    'checks{scenario:recovery}': ['rate==1'],
    'http_req_duration{scenario:recovery}': ['p(95)<250'],
  },
};
export default browse;
