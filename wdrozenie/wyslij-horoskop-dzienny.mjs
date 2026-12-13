// Wgrywa Horoskop dzienny przez FTPS do platform.expert/horoskop/dzienny/ (tylko dogrywa/nadpisuje, nic nie usuwa).
// Pobiera pliki z GitHuba (repo 9m94wkn8h9-debug/wrozka, folder horoskop/dzienny/).
// Użycie: node wyslij-horoskop-dzienny.mjs [gałąź] [--proba]
//   --proba  = tylko pobiera i pokazuje, co by wgrał (bez łączenia z serwerem)
// Po wgraniu sprawdza, czy serwer wykonuje PHP (strona ma tekst horoskopu, a nie kod).
import { Client } from '../platform-expert/node_modules/basic-ftp/dist/index.js';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { execFileSync } from 'node:child_process';

const args = process.argv.slice(2);
const proba = args.includes('--proba');
const branch = args.find(a => !a.startsWith('--')) || 'claude/project-thread-jz6mqi';
const dir = '/sites/platform.expert/public_html/horoskop/dzienny';
const ZN = ['baran', 'byk', 'bliznieta', 'rak', 'lew', 'panna', 'waga', 'skorpion', 'strzelec', 'koziorozec', 'wodnik', 'ryby'];

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'dzienny-'));
const tgz = path.join(tmp, 'repo.tar.gz');
execFileSync('curl', ['-fsSL', '-o', tgz, `https://codeload.github.com/9m94wkn8h9-debug/wrozka/tar.gz/refs/heads/${branch}`]);
const out = path.join(tmp, 'x'); fs.mkdirSync(out);
execFileSync('tar', ['-xzf', tgz, '-C', out]);
const root = path.join(out, fs.readdirSync(out)[0], 'horoskop', 'dzienny');

const pliki = ['.htaccess', 'index.php', 'wspolne.php', 'app.js', 'styl.css', 'slownik.json', ...ZN.map(z => `${z}/index.php`), 'dane/.htaccess',
  ...fs.readdirSync(path.join(root, 'dane')).filter(f => f.endsWith('.json')).sort().map(f => 'dane/' + f)];
for (const f of pliki) if (!fs.existsSync(path.join(root, f))) throw new Error('Brak pliku: ' + f);
console.log(`Gałąź: ${branch}\nPlików: ${pliki.length}`);
if (proba) { console.log('Tryb próbny — nic nie wgrano. Pobrane w:', root); process.exit(0); }

const cred = JSON.parse(fs.readFileSync(os.homedir() + '/.config/platform-deploy/ftp.json', 'utf8'));
const c = new Client(60000);
try {
  await c.access({ host: cred.host, user: cred.user, password: cred.password, secure: cred.secure ?? true, port: cred.port ?? 21 });
  for (const sub of ['', 'dane', ...ZN]) await c.ensureDir(dir + (sub ? '/' + sub : ''));
  let n = 0;
  for (const f of pliki) { await c.uploadFrom(path.join(root, f), dir + '/' + f); if (++n % 10 === 0) console.log(`  ${n}/${pliki.length}`); }
  console.log(`wgrano ${n} plików`);
} catch (e) { console.error('Błąd:', e.message); process.exitCode = 1; } finally { c.close(); fs.rmSync(tmp, { recursive: true, force: true }); }

if (!process.exitCode) {
  const r = await fetch('https://platform.expert/horoskop/dzienny/lew/', { cache: 'no-store' });
  const t = await r.text();
  if (r.ok && t.includes('Horoskop dzienny') && !t.includes('<?php')) console.log('Gotowe ✓  https://platform.expert/horoskop/dzienny/');
  else { console.error(`Uwaga: strona odpowiada ${r.status}, PHP może nie działać w tym katalogu. Początek odpowiedzi:\n` + t.slice(0, 300)); process.exitCode = 1; }
}
