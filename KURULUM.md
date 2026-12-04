# Jale Mezat — kurulum ve kaynak kartı

> "Bu nereden? Nasıldı? Veriler nereden geldi?" sorularının cevabı. Son güncelleme: 04.12.2026

| | |
|---|---|
| **Ne işe yarar** | Jale'nin Instagram canlı mezatları: ürün fotoğrafı ve kodu, Instagram görseli, paylaşım, satış defteri, yedek, 3B görünüm. |
| **Canlı adres** | https://jale-mezat.vercel.app |
| **Repo** | `alper7878/jale-mezat` |
| **Ekran resmi** | `alper7878/uygulama-sablonu` → `katalog/jale-mezat.png` |

## Veriler nereden geliyor?
| Veri | Kaynak | Dosya / araç |
|---|---|---|
| Ürünler, fotoğraflar, satışlar | Jale'nin kendi girdiği (yalnız telefonda, IndexedDB) | "Yedek indir" → JSON |
| 3B derinlik | Depth Anything V2 Small (telefonda, Transformers.js) | — |
| Instagram paylaşımı | Meta Instagram API | `api/ig-*` |

## Gizli anahtarlar (yalnız ADLARI — değerler hiçbir dosyada yok)
Vercel: `IG_APP_ID`, `IG_APP_SECRET`, `TOKEN_KEY`, `BLOB_READ_WRITE_TOKEN`.

## GitHub dışında gereken hesaplar
Vercel (Blob deposu dahil), GitHub, Meta/Instagram geliştirici uygulaması.

## Otomatik işler
Zamanlanmış görev ve Actions yok.

## Çalışma kuralı
GitHub'a push yayına çıkmaz; yayın Vercel `create_deployment` ile (`jale-mezat-yayin` becerisi).

## Dikkat (GitHub'dan kendiliğinden gelmeyen)
Ürün verisi bilerek GitHub'da değil — Jale'nin telefonundaki yedek dosyası saklanmalı.

## Sıfırdan kurulum (genel sıra)
1. GitHub: repo zaten burada. Yeni bilgisayarda `git clone https://github.com/alper7878/jale-mezat`.
2. Vercel: "Add New → Project → Import Git Repository" ile bu repoyu bağla (team `alper7878`). Ayar gerekmez; `vercel.json` repoda.
3. Ortam değişkenlerini Vercel'de (ve GitHub → Settings → Secrets'ta) aşağıdaki ADLARLA yeniden gir. Değerler hiçbir dosyada yok — kendi hesaplarından alınır.
4. Varsa zamanlanmış görevleri Claude'a yeniden kurdur: `alper7878/uygulama-sablonu` → `gorevler/ZAMANLANMIS-GOREVLER.md`.
5. Claude ile çalışırken: `CLAUDE.md` + `.claude/skills/` kendiliğinden okunur; oturum başında notları oku.

Tüm uygulamaların listesi ve ekran resimleri: `alper7878/uygulama-sablonu` → `UYGULAMALAR.md`.
