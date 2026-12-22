// Quick checks before pushing: script syntax, service worker cache line.
// Usage: node tools/check.mjs
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
if (!scripts.length) { console.error('No inline script found'); process.exit(1); }
let bad = 0;
scripts.forEach((code, i) => { try { new vm.Script(code, { filename: 'inline-' + i + '.js' }); } catch (e) { bad++; console.error('Syntax error in inline script ' + i + ':', e.message); } });
const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
if (!/^const CACHE='ledger-[a-z0-9]+';/.test(sw)) { bad++; console.error('sw.js first line must be const CACHE=\'ledger-<version>\';'); }
const titles = {};
for (const m of html.matchAll(/^(I|G|C|E|L|O|P|M)\((?:[^,]+),\s*"([^"]+)"/gm)) { const k = m[1] + ':' + m[2]; titles[k] = (titles[k] || 0) + 1; }
for (const m of html.matchAll(/^B\("([^"]+)"/gm)) { const k = 'B:' + m[1]; titles[k] = (titles[k] || 0) + 1; }
const dups = Object.entries(titles).filter(([, n]) => n > 1).map(([k]) => k);
if (dups.length) console.warn('Possible duplicate titles (check they are in different areas/groups):', dups.join(', '));
console.log(bad ? 'FAILED' : 'OK: ' + scripts.length + ' script block(s) parse, sw.js cache line present');
process.exit(bad ? 1 : 0);
