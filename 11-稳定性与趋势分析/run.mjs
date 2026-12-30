import { execFileSync, spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';
import { createInterface } from 'node:readline';

process.chdir(fileURLToPath(new URL('.', import.meta.url)));
const lesson = process.cwd().split('/').pop();
const dir = 'reports/' + new Date().toISOString().replaceAll(':', '-');
mkdirSync(dir, { recursive: true });
console.log(lesson, dir);
const tmp = mkdtempSync(tmpdir() + '/k6-tutor-');
const binary = tmp + '/server';
const samples = [];
let server, child, timer, code = 1;
function stop() {
  child?.kill();
  server?.kill();
}
function interrupt() {
  if (child) child.kill('SIGINT');
  else stop();
}
process.on('SIGINT', interrupt);
process.on('SIGTERM', interrupt);
try {
  execFileSync('go', ['build', '-o', binary, '.'], { stdio: 'inherit' });
  server = spawn(binary, [], {
    env: { ...process.env, K6_AUTO: '1' }, stdio: ['ignore', 'pipe', 'inherit'],
  });
  const lines = createInterface({ input: server.stdout });
  const { value: url } = await lines[Symbol.asyncIterator]().next();
  if (!url) throw Error('Go 服务未启动，请检查上方错误');
  async function sample() {
    const res = await fetch(url + '/_stats', { signal: AbortSignal.timeout(1500) });
    samples.push(await res.json());
  }
  timer = setInterval(() => sample().catch(console.error), 1000);
  child = spawn('k6', [
    'run', '--quiet', '--no-usage-report', '--summary-export', dir + '/summary.json',
    '-e', 'BASE_URL=' + url, 'main.js',
  ], { stdio: 'inherit' });
  const [status] = await once(child, 'exit');
  code = status ?? 1;
  process.exitCode = code;
  clearInterval(timer);
  await sample();
  writeFileSync(dir + '/server.json', JSON.stringify({
    lesson, capacity: Number(process.env.CAPACITY || 5), delay: Number(process.env.DELAY_MS || 80),
    code, backend: 'go', samples,
  }, null, 2));
} finally {
  clearInterval(timer);
  stop();
  rmSync(tmp, { recursive: true, force: true });
}
