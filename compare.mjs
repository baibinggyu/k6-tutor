import { readFileSync, readdirSync, existsSync } from 'node:fs';

const id = (process.argv[2] ?? '14').padStart(2, '0');
const lesson = readdirSync('.').find(name => name.startsWith(id + '-'));
const root = lesson + '/reports';
if (!lesson || !existsSync(root)) {
  console.error('请先执行对应章节');
  process.exit(1);
}
const read = file => JSON.parse(readFileSync(file, 'utf8'));
const rows = [];
for (const run of readdirSync(root).sort()) {
  const dir = root + '/' + run;
  if (!existsSync(dir + '/server.json') || !existsSync(dir + '/summary.json')) continue;
  const { backend, samples, code, capacity, delay } = read(dir + '/server.json');
  const { metrics: m } = read(dir + '/summary.json');
  const catalog = m['http_req_duration{scenario:catalog,expected_response:true}'];
  const latency = catalog ?? m['http_req_duration{expected_response:true}'];
  const failed = m['http_req_failed{scenario:catalog}'] ?? m.http_req_failed;
  rows.push({
    UTC: run, 后端: backend ?? 'node', 槽位: capacity, 延迟ms: delay, 退出码: code,
    '总请求/s': m.http_reqs?.rate?.toFixed(1),
    '失败%': failed?.value == null ? '-' : (100 * failed.value).toFixed(2),
    p95ms: latency?.['p(95)']?.toFixed(2) ?? '-',
    结账p95ms: m.checkout_ms?.['p(95)'] ?? '-',
    未启动: m.dropped_iterations?.count ?? '-',
    拒绝: samples.reduce((sum, s) => sum + s.rejected, 0),
    订单: samples.at(-1).orders,
  });
}
console.log(lesson, '08、14 的失败率和 p95 仅统计浏览，其余章节统计全部 HTTP。p95 只计预期响应。');
console.table(rows);
