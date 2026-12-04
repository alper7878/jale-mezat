# Yayın kuralı

**Güncellemeler kullanıcı "gönder" demeden `main` dalına gönderilmez.**

- Neden: Vercel ücretsiz planında günde en fazla 100 yayın hakkı var ve bütün uygulamalar (Kur'an Lab, Masal, BIST, Jale Mezat, YapıLab…) bunu paylaşıyor.
- Değişiklikler yerelde commit edilir (`bash araclar/denetle.sh` önce). Kullanıcıya bekleyen değişiklikler kısaca söylenir.
- "Gönder" / "yayınla" deyince: `git pull --rebase origin main` → sürümü bir kez artır → tek `git push origin HEAD:main`.
