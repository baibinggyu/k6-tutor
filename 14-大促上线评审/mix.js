import http from 'k6/http';
import { check } from 'k6';
import { Trend, Rate } from 'k6/metrics';
import { base, login, create, read } from './api.js';

const data = JSON.parse(open('./data.json'));
const elapsed = new Trend('checkout_ms', true);
const correct = new Rate('checkout_ok');

export function setup() { return login(data.user); }

export function catalog() {
  const res = http.get(base + '/products/' + data.productId);
  check(res, { '商品价格正确': r => r.status === 200 && r.json('priceCents') === data.priceCents });
}

export function checkout(token) {
  const start = Date.now();
  const result = create(data.quantity, 201, token);
  const id = result.status === 201 && result.json('id');
  const order = id && read(id, token, 200);
  const ok = check(order, {
    '订单一致且金额正确': r => !!r && r.status === 200 && r.json('id') === id &&
      r.json('totalCents') === data.priceCents * data.quantity,
  });
  correct.add(ok);
  elapsed.add(Date.now() - start);
}

export function plan(rate, seconds) {
  function stream(exec, perSecond) {
    return {
      executor: 'constant-arrival-rate', exec, rate: perSecond, timeUnit: '1s',
      duration: seconds + 's', preAllocatedVUs: 8, maxVUs: 20,
    };
  }
  return {
    scenarios: { catalog: stream('catalog', rate * 4), checkout: stream('checkout', rate) },
    thresholds: {
      'iterations{scenario:catalog}': ['count>=' + rate * 4 * seconds],
      'iterations{scenario:checkout}': ['count>=' + rate * seconds],
      'http_req_failed{scenario:catalog}': ['rate<0.01'],
      'http_req_failed{scenario:checkout}': ['rate<0.01'],
      'http_req_duration{scenario:catalog,expected_response:true}': ['p(95)<250'],
      checkout_ms: ['p(95)<300'],
      checkout_ok: ['rate==1'],
      checks: ['rate==1'],
      dropped_iterations: ['count==0'],
    },
  };
}
