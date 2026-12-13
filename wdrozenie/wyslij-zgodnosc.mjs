// Wgrywa dział Zgodność w parze przez FTPS do platform.expert/zgodnosc/ (tylko dogrywa/nadpisuje, nic nie usuwa).
// Pobiera pliki z GitHuba (repo 9m94wkn8h9-debug/wrozka, folder zgodnosc/).
// Użycie: node wyslij-zgodnosc.mjs [gałąź] [--proba]
//   --proba  = tylko pobiera i pokazuje, co by wgrał (bez łączenia z serwerem)
import { Client } from '../platform-expert/node_modules/basic-ftp/dist/index.js';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { execFileSync } from 'node:child_process';

const args = process.argv.slice(2);
const proba = args.includes('--proba');
const branch = args.find(a => !a.startsWith('--')) || 'claude/project-thread-0v60fr';
const dir = '/sites/platform.expert/public_html/zgodnosc';
const htaccess = new URL('.htaccess', import.meta.url).pathname; // ten sam co w /wrozka (czcionki Google)

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'zgodnosc-'));
const tgz = path.join(tmp, 'repo.tar.gz');
execFileSync('curl', ['-fsSL', '-o', tgz, `https://codeload.github.com/9m94wkn8h9-debug/wrozka/tar.gz/refs/heads/${branch}`]);
const out = path.join(tmp, 'x'); fs.mkdirSync(out);
execFileSync('tar', ['-xzf', tgz, '-C', out]);
const root = path.join(out, fs.readdirSync(out)[0], 'zgodnosc');

// pliki w katalogu głównym (bez src/, zbuduj.mjs, README.md)
const top = fs.readdirSync(root).filter(f => /\.(html|js|svg|xml|png)$/.test(f) && f !== 'zbuduj.mjs').sort();
for (const f of ['index.html', 'silnik.js', 'app.js', 'dane.js', 'sitemap.xml', 'lew-waga.html', 'lew.html', 'astronomy.browser.min.js']) if (!top.includes(f)) throw new Error('Brak pliku: ' + f);
console.log(`Gałąź: ${branch}\nPlików: ${top.length} + .htaccess`);
if (proba) { console.log('Tryb próbny — nic nie wgrano. Pobrane w:', root); process.exit(0); }

const cred = JSON.parse(fs.readFileSync(os.homedir() + '/.config/platform-deploy/ftp.json', 'utf8'));
const c = new Client(30000);
try {
  await c.access({ host: cred.host, user: cred.user, password: cred.password, secure: cred.secure ?? true, port: cred.port ?? 21 });
  await c.ensureDir(dir); await c.cd(dir);
  for (const f of top) await c.uploadFrom(path.join(root, f), f);
  console.log(`wgrano ${top.length} plików`);
  if (fs.existsSync(htaccess)) { await c.uploadFrom(htaccess, '.htaccess'); console.log('wgrano .htaccess'); }
  console.log('Gotowe ✓  https://platform.expert/zgodnosc/');
} catch (e) { console.error('Błąd:', e.message); process.exitCode = 1; } finally { c.close(); fs.rmSync(tmp, { recursive: true, force: true }); }
