// Wgrywa Kalendarz księżycowy przez FTPS do platform.expert/ksiezyc/ (tylko dogrywa/nadpisuje, nic nie usuwa).
// Pobiera pliki z GitHuba (repo 9m94wkn8h9-debug/wrozka, folder ksiezyc/).
// Użycie: node wyslij-ksiezyc.mjs [gałąź] [--proba]
//   --proba  = tylko pobiera i pokazuje, co by wgrał (bez łączenia z serwerem)
import { Client } from '../platform-expert/node_modules/basic-ftp/dist/index.js';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { execFileSync } from 'node:child_process';

const args = process.argv.slice(2);
const proba = args.includes('--proba');
const branch = args.find(a => !a.startsWith('--')) || 'claude/project-thread-5fhb3e';
const dir = '/sites/platform.expert/public_html/ksiezyc';
const htaccess = new URL('.htaccess', import.meta.url).pathname; // ten sam co w /wrozka (czcionki Google)

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ksiezyc-'));
const tgz = path.join(tmp, 'repo.tar.gz');
execFileSync('curl', ['-fsSL', '-o', tgz, `https://codeload.github.com/9m94wkn8h9-debug/wrozka/tar.gz/refs/heads/${branch}`]);
const out = path.join(tmp, 'x'); fs.mkdirSync(out);
execFileSync('tar', ['-xzf', tgz, '-C', out]);
const root = path.join(out, fs.readdirSync(out)[0], 'ksiezyc');

// pliki w katalogu głównym (bez src/, zbuduj.mjs, README.md) + foldery lat
const top = fs.readdirSync(root).filter(f => /\.(html|js|svg|xml)$/.test(f) && f !== 'zbuduj.mjs').sort();
for (const f of ['index.html', 'silnik.js', 'app.js', 'astronomy.browser.min.js']) if (!top.includes(f)) throw new Error('Brak pliku: ' + f);
const lata = fs.readdirSync(root).filter(f => /^\d{4}$/.test(f)).sort();
console.log(`Gałąź: ${branch}\nPliki: ${top.join(', ')}, .htaccess\nLata: ${lata.map(y => `${y}/ (${fs.readdirSync(path.join(root, y)).length})`).join(', ')}`);
if (proba) { console.log('Tryb próbny — nic nie wgrano. Pobrane w:', root); process.exit(0); }

const cred = JSON.parse(fs.readFileSync(os.homedir() + '/.config/platform-deploy/ftp.json', 'utf8'));
const c = new Client(30000);
try {
  await c.access({ host: cred.host, user: cred.user, password: cred.password, secure: cred.secure ?? true, port: cred.port ?? 21 });
  await c.ensureDir(dir); await c.cd(dir);
  for (const f of top) { await c.uploadFrom(path.join(root, f), f); console.log('wgrano', f); }
  if (fs.existsSync(htaccess)) { await c.uploadFrom(htaccess, '.htaccess'); console.log('wgrano .htaccess'); }
  for (const y of lata) {
    await c.ensureDir(dir + '/' + y);
    const pliki = fs.readdirSync(path.join(root, y)).filter(f => f.endsWith('.html'));
    for (const f of pliki) await c.uploadFrom(path.join(root, y, f), f);
    console.log(`wgrano ${y}/ (${pliki.length} plików)`);
  }
  console.log('Gotowe ✓  https://platform.expert/ksiezyc/');
} catch (e) { console.error('Błąd:', e.message); process.exitCode = 1; } finally { c.close(); fs.rmSync(tmp, { recursive: true, force: true }); }
