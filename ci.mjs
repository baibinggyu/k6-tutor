import { spawnSync } from 'node:child_process';

for (const id of ['01', '02', '03', '04', '05', '13']) {
  const result = spawnSync(process.execPath, ['run.mjs', id], { stdio: 'inherit' });
  if (result.status !== 0) process.exit(result.status ?? 1);
}
