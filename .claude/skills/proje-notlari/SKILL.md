---
name: proje-notlari
description: Bu repoda bir çalışma oturumuna başlarken notları okumak ve oturum sonunda (ya da kullanıcı bir karar verdiğinde) not dosyasını güncellemek için kullan.
---

# Proje notları

Not dosyası: **NOTLAR.md (bölüm tablosu, kural, ⏰ bekleyenler, günlük)**

## Başlarken
Notları oku: durum tablosu, ⏰ bekleyenler, son günlük satırları. Kullanıcıya yeniden sormadan önce cevabın notlarda olup olmadığına bak.

## Bitirirken (ya da önemli bir karardan hemen sonra)
1. **Durum tablosu:** biten işi ✅, süreni 🟡, bekleyeni ⏳ yap.
2. **⏰ Bekleyenler:** kullanıcı onayı bekleyen her iş ayrı satır ("kullanıcı 'beklet' dedi" gibi).
3. **Kararlar:** kullanıcının koyduğu kalıcı kural ya da düzeltme (gerekçesiyle). Kullanıcının uyarısıyla düzeltilen hata da yazılır ki tekrarlanmasın.
4. **Günlük:** en alta `- YYYY-AA-GG: ...` tek satır; ne yapıldı, sayılar (kaç tane, yüzde).
5. Notlar uygulamanın içinde görünmez; yalnız repoda durur. Commit'le; push repo kuralına göre (Kur'an Lab'de yalnız "gönder" ile).
6. Kullanıcı görseldir: notta önce tablo, açıklama altında kısa.

## Çok oturum kontrolü (04.12.2026'da eklendi)
Aynı repoda aynı gün birden çok oturum çalışabiliyor (ör. masal: üç ayrı sohbet).
- Başlarken ve commit'ten önce: `git fetch origin` → `git log HEAD..origin/main --oneline`; başka oturumun işi varsa önce `git pull --rebase origin main`.
- Not dosyasında çakışma çıkarsa **iki tarafı da koru** (günlük satırları silinmez), sonra `git rebase --continue`.
- Başka oturumun yerelde bıraktığı ("gönder bekliyor") işi bilemezsin: kullanıcıya "başka oturumda bekleyen var mı?" diye sormak yerine notlardaki ⏰ satırlarına bak.
- Oturum sonunda o gün yapılan her işin tek satırı günlükte olmalı; sohbet kapanınca bilgi yalnız burada kalır.
