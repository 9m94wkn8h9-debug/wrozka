// Wgrywa Horoskop 2027 przez FTPS do platform.expert/horoskop/ (tylko dogrywa/nadpisuje, nic nie usuwa).
// Pobiera pliki z GitHuba (repo 9m94wkn8h9-debug/wrozka, folder horoskop/).
// Użycie: node wyslij-horoskop.mjs [gałąź] [--proba]
//   --proba  = tylko pobiera i pokazuje, co by wgrał (bez łączenia z serwerem)
import { Client } from '../platform-expert/node_modules/basic-ftp/dist/index.js';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { execFileSync } from 'node:child_process';

const args = process.argv.slice(2);
const proba = args.includes('--proba');
const branch = args.find(a => !a.startsWith('--')) || 'claude/project-thread-7vnpn3';
const dir = '/sites/platform.expert/public_html/horoskop';
const htaccess = new URL('.htaccess', import.meta.url).pathname; // ten sam co w /wrozka (czcionki Google)

// 1. Pobierz i rozpakuj do świeżego folderu tymczasowego
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'horoskop-'));
const tgz = path.join(tmp, 'repo.tar.gz');
const url = `https://codeload.github.com/9m94wkn8h9-debug/wrozka/tar.gz/refs/heads/${branch}`;
execFileSync('curl', ['-fsSL', '-o', tgz, url]);
const out = path.join(tmp, 'x'); fs.mkdirSync(out);
execFileSync('tar', ['-xzf', tgz, '-C', out]);
const root = path.join(out, fs.readdirSync(out)[0], 'horoskop');

// 2. Lista plików (bez src/, zbuduj.mjs, README.md)
const top = ['index.html', 'ikona.svg', 'sitemap.xml'];
for (const f of top) if (!fs.existsSync(path.join(root, f))) throw new Error('Brak pliku: ' + f);
const lista = d => fs.readdirSync(path.join(root, d)).filter(f => f.endsWith('.html')).sort();
const rok = lista('2027'), chin = lista('2027/chinski');
console.log(`Gałąź: ${branch}\nPliki: ${top.join(', ')}, .htaccess + 2027/ (${rok.length} stron) + 2027/chinski/ (${chin.length} stron)`);
if (proba) { console.log('Tryb próbny — nic nie wgrano. Pobrane w:', root); process.exit(0); }

// 3. Wgraj
const cred = JSON.parse(fs.readFileSync(os.homedir() + '/.config/platform-deploy/ftp.json', 'utf8'));
const c = new Client(30000);
try {
  await c.access({ host: cred.host, user: cred.user, password: cred.password, secure: cred.secure ?? true, port: cred.port ?? 21 });
  await c.ensureDir(dir); await c.cd(dir);
  for (const f of top) { await c.uploadFrom(path.join(root, f), f); console.log('wgrano', f); }
  if (fs.existsSync(htaccess)) { await c.uploadFrom(htaccess, '.htaccess'); console.log('wgrano .htaccess'); }
  for (const [d, pliki] of [['2027', rok], ['2027/chinski', chin]]) {
    await c.ensureDir(dir + '/' + d);
    for (const f of pliki) await c.uploadFrom(path.join(root, d, f), f);
    console.log(`wgrano ${d}/ (${pliki.length} plików)`);
  }
  console.log('Gotowe ✓  https://platform.expert/horoskop/');
} catch (e) { console.error('Błąd:', e.message); process.exitCode = 1; } finally { c.close(); fs.rmSync(tmp, { recursive: true, force: true }); }
