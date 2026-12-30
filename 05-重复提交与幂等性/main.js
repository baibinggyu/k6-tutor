import { check } from 'k6';
import exec from 'k6/execution';
import { login, create, strict } from './api.js';

const data = JSON.parse(open('./data.json'));
export const options = { vus: 3, iterations: 9, thresholds: strict };
export function setup() { return login(data.user); }

export default function (token) {
  const key = 'purchase-' + exec.scenario.iterationInTest;
  const first = create(data.quantity, 201, token, key);
  const retry = create(data.quantity, 200, token, key);
  const conflict = create(data.conflictQuantity, 409, token, key);
  check(first, { '首次创建': r => r.status === 201 && !!r.json('id') });
  check(retry, { '重试复用原单': r => r.status === 200 && r.json('id') === first.json('id') });
  check(conflict, { '同键不同数量发生冲突': r => r.status === 409 });
}
