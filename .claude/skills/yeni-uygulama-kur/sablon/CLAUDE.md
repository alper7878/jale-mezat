# {{AD}} — çalışma kuralları

**Yayın:** kullanıcı "gönder" demeden `git push` yapma; değişiklikleri yerelde commit'le, biriktir. Ayrıntı: `YAYIN-KURALI.md` (Vercel günlük yayın sınırı).

- **Notlar:** Her çalışma oturumunun sonunda `NOTLAR.md` dosyasını güncelle (durum tablosu, ⏰ bekleyenler, en alta günlük satırı). Yeni oturumda işe başlamadan önce oku.
- **Görsel önce:** sayfalar, raporlar ve cevaplarda önce görsel (hesap kutusu, tablo, yan yana karşılaştırma, sonuç); açıklama yazısı altında, kısa bölümler hâlinde. Türkçe, büyük ve okunaklı yazı; iPad ve iPhone'da denenir.
- **Denetim:** her commit'ten önce `bash araclar/denetle.sh`; sürüm `surum.json` ve başlıktaki rozet birlikte artar.
- **Gizli bilgi:** anahtar ve şifreler yalnız Vercel ortam değişkeninde; istenmez, yazdırılmaz, commit'lenmez.

## Beceriler (`.claude/skills/`)
Çalışırken bunlara kendiliğinden başvur:
- **impeccable**: arayüz / sayfa tasarımı yapılan HER işte. Büyük görsel değişiklikten önce `critique` ve `audit`; sonucu kullanıcıya önce görsel göster.
- **clone-site / dom-clone / shader-extract / remix-site**: başka sitenin tasarım dilini yalnız *anlamak* için; birebir kopyalayıp yayınlama.
- **proje-notlari**: oturum başında notları oku, sonunda güncelle.
