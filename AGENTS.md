# jale-mezat • Çalışma kuralları


<!-- ortak-devir-v1 -->
## ChatGPT ve Xcode Codex arasında iş devri

Bu bölüm alper7878/jale-mezat deposu içindir. Mevcut proje, tasarım, test, dal ve yayın kurallarını koru. Kullanıcının son isteğini esas al.

### Oturum başında
1. Kök DEVIR.md dosyasını, bu depodaki proje talimatlarını ve varsa güncel plan, ilerleme tablosu ve oturum kayıtlarını oku. Yalnızca inceleme veya soru istendiyse dosya değiştirme.
2. GitHub hedefini, dalı ve son commit'i kontrol et. Mac'te kaydedilmemiş işleri, git durumunu ve izlenmeyen dosyaları koru. Uzak dalları ve açık PR'ları kontrol et. Kök günlük eskiyse çalışma dallarındaki son DEVIR.md kayıtlarını ve ilgili kod farklarını karşılaştır. GitHub'da bulunmayan yerel değişiklikleri gördüğünü varsayma.
3. Geliştirme veya “devam” istendiğinde doğrulanmış ilk açık işi seç ve uygula. Aynı işi tekrarlama. Devir kaydı yoksa mevcut plan ve testlerden başla. Hedef belirsizse önce güvenli inceleme yap. Başka oturumun devam eden işiyle çakışma yaratma.

### Uygulama ve doğrulama
- Aynı başlangıç commit'ini kullan. Proje izin veriyorsa eşzamanlı görevleri ayrı chatgpt/ ve xcode/ dallarında yürüt. Tek dal kuralında işleri sıraya al. Gönderim öncesi uzak değişiklikleri tekrar kontrol et. Zorla gönderme, yerel değişiklikleri silme.
- ChatGPT kodu, testleri ve belgeleri günceller, erişebildiği kontrolleri çalıştırır. Xcode Codex güncel devir dalını Mac kopyasıyla karşılaştırır, değişiklikleri koruyarak devralır ve uygun derleme, test ve düzeltmeleri yapar. İki ortam da yapılan işi diğerine kaydeder.
- Önce proje türünü belirle. Apple hedefi varsa mevcut workspace veya proje ile paylaşılan scheme'i bul. Swift paketinde uygun paket testini çalıştır. Simülatör, önizleme ve fiziksel cihaz sonuçlarını ayrı yaz. Kimlik, imza ve izinleri koru. Web, Expo, servis ve veri depolarında kendi araçlarını kullan. Kendiliğinden Xcode projesi oluşturma.
- Her görev sonunda veya iş yarım kalırsa DEVIR.md dosyasındaki kayıtlar bölümünün başına kısa bir kayıt ekle. Varsa asıl ilerleme tablosunu kanıta göre güncelle. Geçmişi koru. Test edilmemiş işi geçti sayma.
- Yetki varsa kod ve notu aynı dalda birlikte kaydet, gönder ve uzak commit'i doğrula. Ana dalda bekleyen işin bulunması için PR veya dal bağlantısını bildir. Gönderilmediyse yerelde kaldığını söyle. Bu düzen birleştirme, dağıtım veya mağaza yayını izni vermez. Parolaları, erişim anahtarlarını, cihaz kimliklerini ve özel kullanıcı verilerini kaydetme.
<!-- /ortak-devir-v1 -->
