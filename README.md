# Jale Mezat

> 📋 Kurulum, veri kaynakları, anahtar adları: [KURULUM.md](KURULUM.md) · Tüm uygulamalar: `alper7878/uygulama-sablonu` → UYGULAMALAR.md

Jale'nin Instagram canlı mezatları için telefon uygulaması: ürün fotoğrafı ve kodu (J-GIY-001…), Instagram görseli (gönderi / hikâye), otomatik Instagram paylaşımı, satış defteri ve yedek.

- Canlı adres: https://jale-mezat.vercel.app
- Ürün kayıtları ve fotoğraflar yalnızca Jale'nin telefonunda (IndexedDB) durur; "Yedek indir" ile JSON yedeği alınır.
- `api/` — Vercel fonksiyonları: Instagram girişi (`ig-baglan`, `ig-donus`) ve paylaşım (`ig-paylas`). Görsel paylaşım sırasında geçici olarak Vercel Blob'a yüklenip silinir.

Ortam değişkenleri (Vercel): `IG_APP_ID`, `IG_APP_SECRET`, `TOKEN_KEY`, `BLOB_READ_WRITE_TOKEN`.
- 🧊 3B görünüm (isteğe bağlı): önden + arkadan fotoğraf → derinlik telefonda hesaplanır (Transformers.js, Depth Anything V2 Small, Apache-2.0) → döndürülebilir görünüm ve 8 sn Instagram videosu. Kayıt `u.ucb` alanında, yine yalnız telefonda.
