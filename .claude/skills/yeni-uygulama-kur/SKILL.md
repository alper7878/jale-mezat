---
name: yeni-uygulama-kur
description: Kullanıcı yeni bir uygulama (web/telefon, GitHub + Vercel) kurmak istediğinde, mevcut uygulamaları (Kur'an Lab, Masal, BIST, Jale Mezat, YapıLab) gibi aynı iskelet, kurallar, notlar ve becerilerle sıfırdan kurar.
---

# Yeni uygulama kurma

Kullanıcının bütün uygulamaları aynı iskeleti paylaşır: tek sayfa `index.html`, telefona kurulum (manifest + simgeler), Vercel yayın damgası,
"gönder" yayın kuralı, CLAUDE.md, NOTLAR.md ve `.claude/skills` (tasarım becerileri). Bu beceri o iskeleti `kur.py` ile tek seferde kurar.

## 1. Kısa sorular (tek mesajda)
- Uygulama ne yapacak (1–2 cümle), adı, ana rengi (yoksa öner).
- Repo adı (küçük harf, tire: `santiye-kontrol`). **Repoyu kullanıcı açar** (GitHub'da, boş: README/.gitignore/lisans yok, Private); Claude repo oluşturamaz.
- Şablon reposu varsa (`alper7878/uygulama-sablonu`, "Template repository") kullanıcı oradan "Use this template" ile de açabilir; o zaman 3. adımda `kur.py` yerine repo kökünde `python3 araclar/doldur.py --ad ... --kisa ... --renk ... --aciklama ... --repo ...` çalıştır (yer tutucular + simgeler); beceriler ve dosyalar zaten gelir.

## 2. Repoyu bağla
`add_repo` (owner, repo, access: push) → verilen komutla klonla → `register_repo_root`.
Beceri kaynağı için bir mevcut repo da gerekir (ör. `alper7878/kuran-lab`, access: read; zaten klonluysa yeter).

## 3. İskeleti kur
```
python3 <bu-beceri>/kur.py <klon-klasörü> --ad "Uygulama Adı" --kisa "Kısa" --renk "#0f5257" \
  --aciklama "Bir cümlelik amaç" --repo "alper7878/<repo>" --beceri-kaynak /home/claude/kuran-lab
```
Kurulanlar: `index.html` (görsel önce kartlar, alt menü, sürüm rozeti, yeni yayın denetimi), `manifest.webmanifest`, `icon.svg` + `icon-192/512.png`,
`vercel.json` (no-cache + `araclar/yayin-damga.mjs`), `.vercelignore` (`.claude/`, notlar uygulamada görünmez), `araclar/denetle.sh`, `surum.json`,
`CLAUDE.md`, `NOTLAR.md`, `YAYIN-KURALI.md`, `README.md`, `.claude/skills/` (impeccable, clone-site, dom-clone, shader-extract, remix-site, proje-notlari).
Var olan dosyanın üstüne yazmaz.

## 4. İlk ekranı tasarla
impeccable becerisi (critique/audit) ile ilk ekranı kullanıcının anlattığı amaca göre doldur. Kullanıcı kuralı: **önce görsel** (hesap kutusu, tablo,
yan yana karşılaştırma, sonuç), açıklama altında kısa bölümler; Türkçe, büyük yazı; iPad ve iPhone. Sonucu önce görsel göster (ekran görüntüsü ya da önizleme).

## 5. Denetle, commit, ilk yayın
1. `bash araclar/denetle.sh`.
2. `git add -A && git commit` (Co-Authored-By satırıyla).
3. İlk push kurulumun parçasıdır (kullanıcı kurulumu istedi): `git push origin HEAD:main`. **Sonraki** push'lar yalnız "gönder" ile (YAYIN-KURALI.md).
4. Vercel: Vercel MCP ile repoya bağlı proje aç (`create_git_project`; takım için önce `list_teams`) → ilk yayının `READY` olduğunu `get_deployment` ile doğrula → adresi kullanıcıya ver.
   Bağlanamıyorsa kullanıcıya Vercel'de "Add New → Project → <repo> → Deploy" de.

## 6. Kapanış
- NOTLAR.md: durum, ⏰ bekleyenler, günlük satırı.
- Kullanıcıya: önce tablo (ne kuruldu, adres, sıradaki adım), altında kısa açıklama.
- Gizli anahtar gerekirse yalnız Vercel ortam değişkeni; asla isteme, yazdırma, commit'leme.

## Notlar
- Uygulamaya özel kurallar (ör. Kur'an Lab'in "Kur'an'dan ayrılma" kuralı) yeni uygulamaya kopyalanmaz; yalnız ortak kurallar gelir.
- Mağaza (App Store / Google Play) sürümü yalnız kullanıcı isteyince.
