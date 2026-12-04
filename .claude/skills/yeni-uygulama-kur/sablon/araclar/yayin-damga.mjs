// Yayın damgası: Vercel her yayında bu betiği çalıştırır.
// Commit kimliğini yayin.json'a ve sayfadaki __YAYIN__ yerine yazar; böylece sürüm numarası elle artırılmasa da
// açık olan uygulama yeni yayını fark edip kendini bir kez yeniler.
import fs from 'node:fs';
const id = (process.env.VERCEL_GIT_COMMIT_SHA || String(Date.now())).slice(0, 9);
fs.writeFileSync('yayin.json', JSON.stringify({ id, t: new Date().toISOString() }));
for (const f of process.argv.slice(2)) {
  if (!fs.existsSync(f)) continue;
  fs.writeFileSync(f, fs.readFileSync(f, 'utf8').split('__YAYIN__').join(id));
}
console.log('yayın damgası:', id);
