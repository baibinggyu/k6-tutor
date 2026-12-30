import { check } from 'k6';
import { SharedArray } from 'k6/data';
import exec from 'k6/execution';
import { create, strict } from './api.js';

const cases = new SharedArray('数量边界', () => JSON.parse(open('./data.json')));
export const options = { vus: 2, iterations: cases.length, thresholds: strict };

export default function () {
  const row = cases[exec.scenario.iterationInTest];
  const res = create(row.quantity, row.status);
  check(res, {
    ['数量 ' + JSON.stringify(row.quantity)]: r => r.status === row.status &&
      (row.status === 201 ? r.json('totalCents') === 2900 * row.quantity
                          : r.json('error') === 'invalid order'),
  });
}
