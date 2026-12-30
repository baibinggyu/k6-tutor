import { check } from 'k6';
import { login, create, read, strict } from './api.js';

const data = JSON.parse(open('./data.json'));
export const options = { iterations: 1, thresholds: strict };

export function setup() {
  return { alice: login(data.user), bob: login(data.otherUser) };
}

export default function ({ alice, bob }) {
  const res = create(data.quantity, 201, alice);
  if (!check(res, { '本人下单': r => r.status === 201 && !!r.json('id') })) return;
  const id = res.json('id');
  check(read(id, alice, 200), { '本人读到订单': r => r.status === 200 && r.json('id') === id });
  check(read(id, bob, 404), { '其他用户看不到订单': r => r.status === 404 && !r.json('id') });
  check(read(id, null, 401), { '匿名访问被拒绝': r => r.status === 401 });
}
