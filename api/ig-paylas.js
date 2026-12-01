import { put, del } from '@vercel/blob';
import { G, igJson, sifrele, coz, turkce } from './_ortak.js';

const bekle = ms => new Promise(r => setTimeout(r, ms));

async function govde(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  const parcalar = [];
  for await (const p of req) parcalar.push(p);
  return JSON.parse(Buffer.concat(parcalar).toString('utf8') || '{}');
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ hata: 'POST gerekli' });
  let gorselUrl = null;
  try {
    const { anahtar, gorsel, tur, aciklama } = await govde(req);
    let k;
    try { k = coz(anahtar); } catch { return res.status(401).json({ hata: 'Instagram bağlantısı bulunamadı. Ayarlar’dan bağlanın.' }); }

    let yeniAnahtar = null;
    if (k.b - Date.now() < 20 * 864e5) {
      try {
        const y = await igJson(await fetch('https://graph.instagram.com/refresh_access_token?' + new URLSearchParams({ grant_type: 'ig_refresh_token', access_token: k.t })));
        k = { ...k, t: y.access_token, b: Date.now() + (y.expires_in || 5184000) * 1000 };
        yeniAnahtar = sifrele(k);
      } catch (e) { /* süresi tamamen dolduysa aşağıdaki istek 190 döndürür */ }
    }

    const on = 'data:image/jpeg;base64,';
    const g = String(gorsel || '');
    if (!g.startsWith(on)) return res.status(400).json({ hata: 'Görsel okunamadı.' });
    const buf = Buffer.from(g.slice(on.length), 'base64');
    const blob = await put('ig/gorsel.jpg', buf, { access: 'public', contentType: 'image/jpeg', addRandomSuffix: true });
    gorselUrl = blob.url;

    const p = { image_url: gorselUrl, access_token: k.t };
    if (tur === 'STORY') p.media_type = 'STORIES'; else if (aciklama) p.caption = String(aciklama).slice(0, 2200);
    const kap = await igJson(await fetch(G + '/' + k.u + '/media', { method: 'POST', body: new URLSearchParams(p) }));

    let durum = '';
    for (let i = 0; i < 25; i++) {
      const d = await igJson(await fetch(G + '/' + kap.id + '?' + new URLSearchParams({ fields: 'status_code', access_token: k.t })));
      durum = d.status_code;
      if (durum === 'FINISHED') break;
      if (durum === 'ERROR' || durum === 'EXPIRED') throw new Error('Instagram görseli işleyemedi (' + durum + ')');
      await bekle(1500);
    }
    if (durum !== 'FINISHED') throw new Error('Instagram görseli zamanında hazırlayamadı');

    const yay = await igJson(await fetch(G + '/' + k.u + '/media_publish', { method: 'POST', body: new URLSearchParams({ creation_id: kap.id, access_token: k.t }) }));
    let link = null;
    try { link = (await igJson(await fetch(G + '/' + yay.id + '?' + new URLSearchParams({ fields: 'permalink', access_token: k.t })))).permalink; } catch {}
    res.status(200).json({ tamam: true, id: yay.id, link, yeniAnahtar, bitis: k.b });
  } catch (e) {
    res.status(200).json({ hata: turkce(e), kod: e.kod || null });
  } finally {
    if (gorselUrl) { try { await del(gorselUrl); } catch {} }
  }
}
