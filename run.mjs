import { spawnSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('.', import.meta.url)));
const arg = process.argv[2];
const aliases = new Map([['smoke','01'], ['flow','03'], ['load','06'], ['stress','09']]);
const id = aliases.get(arg) ?? String(arg).padStart(2, '0');
const lessons = readdirSync('.').filter(name => /^\d\d-/.test(name)).sort();
const lesson = lessons.find(name => name.startsWith(id + '-'));
if (!lesson) {
  console.log(lessons.join('\n'), '\n用法 npm run lesson -- 01');
  process.exit(arg ? 1 : 0);
}
const result = spawnSync(process.execPath, ['run.mjs'], { cwd: lesson, stdio: 'inherit' });
process.exitCode = result.status ?? 1;
