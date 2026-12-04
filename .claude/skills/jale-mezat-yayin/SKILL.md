---
name: jale-mezat-yayin
description: Jale Mezat uygulamasında bir değişikliği GitHub'a gönderip Vercel'de yayına açarken kullan.
---

# Jale Mezat yayını

## Kural
Uygulama en kolay hâliyle, az dokunuşla kalmalı (Jale için). Yeni özellik eklemeden önce "bunu daha az dokunuşla yapabilir miyim?" diye sor.

## Adımlar
1. Değişiklik → `version.json` → `{"surum":"x.y.z"}` artır (küçük düzeltme z, yeni özellik y).
2. Commit ve `git push origin HEAD:main`.
3. **GitHub gönderimi kendiliğinden yayına çıkmaz.** Vercel MCP ile yayın aç: `create_deployment` (proje: jale-mezat, kaynak: main'in son commit'i),
   sonra `get_deployment` ile READY olduğunu doğrula. `araclar/yayin-damga.mjs` her yayında commit kimliğini yazar; açık uygulama yeni yayını fark edip bir kez yenilenir.
4. Gizli anahtarlar (`IG_APP_ID`, `IG_APP_SECRET`, `TOKEN_KEY`, `BLOB_READ_WRITE_TOKEN`) Vercel ortam değişkenindedir; asla isteme, yazdırma, commit'leme.
5. Instagram paylaşımı elle "Paylaş" ile; Facebook ve otomatik paylaşım yok.
6. `NOTLAR.md` → bölüm tablosu, ⏰ bekleyenler, günlük satırı.
