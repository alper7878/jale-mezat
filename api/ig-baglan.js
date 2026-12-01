import crypto from 'node:crypto';
import { DONUS, SITE } from './_ortak.js';

export default function handler(req, res) {
  const id = process.env.IG_APP_ID;
  if (!id || !process.env.IG_APP_SECRET) {
    res.writeHead(302, { Location: SITE + '/#ig-hata=ayar' });
    return res.end();
  }
  const q = new URLSearchParams({
    client_id: id,
    redirect_uri: DONUS,
    response_type: 'code',
    scope: 'instagram_business_basic,instagram_business_content_publish',
    state: crypto.randomBytes(8).toString('hex'),
    enable_fb_login: '0'
  });
  res.writeHead(302, { Location: 'https://www.instagram.com/oauth/authorize?' + q.toString() });
  res.end();
}
