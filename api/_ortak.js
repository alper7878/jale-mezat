import crypto from 'node:crypto';

export const SITE = 'https://jale-mezat.vercel.app';
export const DONUS = SITE + '/api/ig-donus';
export const G = 'https://graph.instagram.com/v24.0';

const anahtar = () => Buffer.from(process.env.TOKEN_KEY || '', 'hex');

export function sifrele(veri) {
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv('aes-256-gcm', anahtar(), iv);
  const d = Buffer.concat([c.update(JSON.stringify(veri), 'utf8'), c.final()]);
  return Buffer.concat([iv, c.getAuthTag(), d]).toString('base64url');
}

export function coz(metin) {
  const b = Buffer.from(String(metin || ''), 'base64url');
  const d = crypto.createDecipheriv('aes-256-gcm', anahtar(), b.subarray(0, 12));
  d.setAuthTag(b.subarray(12, 28));
  return JSON.parse(Buffer.concat([d.update(b.subarray(28)), d.final()]).toString('utf8'));
}

export async function igJson(r) {
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error || j.error_message) {
    const e = j.error || {};
    const err = new Error(e.error_user_msg || e.message || j.error_message || ('Instagram hata ' + r.status));
    err.kod = e.code;
    throw err;
  }
  return j;
}

export function turkce(err) {
  if (err.kod === 190) return 'Instagram bağlantısının süresi dolmuş. Ayarlar → Instagram’a bağlan ile yeniden bağlanın.';
  if (err.kod === 9 || err.kod === 4) return 'Instagram şu an çok fazla paylaşım isteği aldı. Biraz sonra tekrar deneyin.';
  return 'Instagram paylaşımı olmadı: ' + err.message;
}
