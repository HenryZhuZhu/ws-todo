/* 把 index.html / styles.css / data.js / app.js 打成一个自包含的 HTML，便于直接分享 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const read = (f) => readFileSync(join(here, f), 'utf8');

const out = read('index.html')
  .replace('<link rel="stylesheet" href="styles.css">', `<style>\n${read('styles.css')}\n</style>`)
  .replace('<script src="data.js"></script>', `<script>\n${read('data.js')}\n</script>`)
  .replace('<script src="app.js"></script>', `<script>\n${read('app.js')}\n</script>`);

const dest = join(here, '..', 'peerup-todo-prototype.html');
writeFileSync(dest, out);
console.log(`已生成 ${dest}  (${(Buffer.byteLength(out) / 1024).toFixed(0)} KB)`);
