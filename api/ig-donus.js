import { DONUS, G, SITE, igJson, sifrele } from './_ortak.js';

function git(res, hash) {
  res.writeHead(302, { Location: SITE + '/#' + hash });
  res.end();
}

export default async function handler(req, res) {
  const u = new URL(req.url, SITE);
  const kod = (u.searchParams.get('code') || '').replace(/#_$/, '');
  if (!kod) return git(res, 'ig-hata=iptal');
  try {
    const form = new URLSearchParams({
      client_id: process.env.IG_APP_ID,
      client_secret: process.env.IG_APP_SECRET,
      grant_type: 'authorization_code',
      redirect_uri: DONUS,
      code: kod
    });
    const kisa = await igJson(await fetch('https://api.instagram.com/oauth/access_token', { method: 'POST', body: form }));
    const kisaTok = kisa.access_token || (kisa.data && kisa.data[0] && kisa.data[0].access_token);
    const uzun = await igJson(await fetch('https://graph.instagram.com/access_token?' + new URLSearchParams({
      grant_type: 'ig_exchange_token', client_secret: process.env.IG_APP_SECRET, access_token: kisaTok
    })));
    const ben = await igJson(await fetch(G + '/me?' + new URLSearchParams({ fields: 'user_id,username', access_token: uzun.access_token })));
    const bitis = Date.now() + (uzun.expires_in || 5184000) * 1000;
    const anahtar = sifrele({ t: uzun.access_token, u: String(ben.user_id || ben.id), b: bitis });
    git(res, 'ig=' + anahtar + '&n=' + encodeURIComponent(ben.username || '') + '&b=' + bitis);
  } catch (e) {
    git(res, 'ig-hata=' + encodeURIComponent(e.message).slice(0, 300));
  }
}
