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

<!-- ortak-appstore-aso-v1 -->
## Ortak App Store güvenlik, inceleme ve ASO standardı — 25.12.2026

Bu standart tüm uygulamalarımız için bağlayıcı yayın öncesi denetimdir. Mevcut proje kararlarını, tasarım kilitlerini, platform kapsamını, devir, dal ve yayın kurallarını koru. Varsa AppStore ve mağaza-onay becerilerini ve kabul belgelerini de oku; bu bölüm onların ek kontrolüdür. Yalnız dokümantasyon/veri/servis deposunda geçerli maddeleri değerlendir, kalanları gerekçeli “uygulanmaz” yaz. Bu standart kendi başına kod değişikliği, ücretli servis, dağıtım veya yayın izni vermez.

### A. Yayın öncesi 18 kontrol
1. **Veritabanı güvenliği:** Master/admin/service-role anahtarları, parolalar ve ayrıcalıklı token'lar istemci kodunda, derlenmiş pakette, loglarda veya Git geçmişinde bulunmamalı. Ayrıcalıklı işlemleri güvenli sunucuda ve en az yetkiyle yap; erişim kurallarını denetle.
2. **Özel API sırları:** AI, veri ve diğer üçüncü taraf özel anahtarlarını sunucu tarafındaki gizli değişken yönetiminde sakla. Mobil pakete gömülü .env dosyası sır saklama yöntemi değildir; secret taraması yap, sızıntı varsa anahtarı döndür ve etkisini bildir.
3. **Dinamik kod (2.5.2):** Uygulama içinde inceleme dışı özellik/işlev değiştiren indirilen veya çalıştırılan kod, gizli terminal/editor/preview ve belgelenmemiş işlevleri denetle. Apple'ın yalnız ilgili istisnalarına dayan; normal içerik ve veri akışını gerçek işlev değiştiren koddan ayır.
4. **Paketleme:** Projenin kendi native Xcode/SwiftUI veya uyumlu Expo/CI sürecinde gözden geçirilebilir, kendine yeterli dağıtım paketi üret. EAS veya cloud derleme zorunlu değildir; inceleme atlatma ya da ilk seferde onay garantisi yoktur.
5. **Kararlılık (2.1):** Gerçek cihazda Wi-Fi ve hücresel veri kapalı, yavaş ağ, kesinti, izin reddi, hata, arka plan/dönüş ve yeniden açılış denemeleri yap. Çökme/donma/boş ekran yerine açık hata, güvenli geri dönüş ve mümkünse çevrimdışı işlev sun.
6. **Teslim temizliği:** Kullanıcıya görünen Lorem Ipsum, yer tutucu, boş görsel, tamamlanmamış ekran, test erişimi, bozuk bağlantı ve geçici metadata kaldırılmalı. TODO'ları incele; görünür olmayan gerçek geliştirme notlarını sırf var diye silme.
7. **Modülerlik:** İş mantığı, arayüz, veri, navigasyon ve testler anlaşılır ayrılmalı; mevcut mimariyi ve tasarım bütünlüğünü koru. Gereksiz büyük yeniden yazım yapma.
8. **AI ve veri onayı (5.1.1/5.1.2):** Kişisel veri, fotoğraf, ses veya belge üçüncü taraf AI/servise gönderilecekse aktarım öncesi sağlayıcıyı, amacı ve veriyi açıkla, açık izin al; reddetme/alternatif akışı sun. Sırf kaynak kod AI ile yazıldığı için son kullanıcıya AI onayı dayatma. Kamera/mikrofon izin ve kayıt göstergelerini de denetle.
9. **Gizlilik politikası:** App Store Connect metadata alanında ve uygulamanın erişilebilir bir ekranında geçerli gizlilik politikası bağlantısı bulunsun.
10. **Veri açıklaması:** Toplanan/aktarılan veri türleri, sağlayıcı, amaç, saklama ve silme, izin geri alma, varsa dış AI işleme politikada açıkça yazılsın. App Privacy beyanları gerçek işleyişle eşleşsin; doğrulanmadan “veri toplanmıyor” veya “tam çevrimdışı” denmesin.
11. **Hesap silme:** Hesap oluşturan uygulama, kullanıcıya uygulama içinden hesabı silmeyi başlatma imkanı vermeli. Hesap yoksa gerekçeli uygulanmaz; yerel kayıtların silme seçeneklerini ayrıca denetle.
12. **Ödeme (3.1.1):** Dijital içerik/abonelikte uygun StoreKit/IAP temel yaklaşımıdır. Ürün türü, ülke/mağaza ve izin istisnaları için gönderim tarihindeki Apple kurallarını doğrula. Harici ödeme veya ücretli SDK/API'yi kendiliğinden ekleme.
13. **Satın alma geri yükleme:** Geri yüklenebilir satın alımlarda görünür ve çalışan “Satın Almaları Geri Yükle” akışı; paywall'da fiyat, süre, yenileme ve sunulan değer açık olsun. Satın alma yoksa uygulanmaz.
14. **SDK ve paket:** Güncel App Store Connect yükleme gerekliliklerinden zorunlu Xcode/SDK sürümü, minimum deployment target, imza, bundle kimliği, entitlements, uzantılar ve Archive/Upload doğrulanmalı. SDK gereksinimi ile minimum desteklenen cihaz OS sürümünü karıştırma.
15. **Privacy Manifest:** PrivacyInfo.xcprivacy, required-reason API kullanımı, ilgili üçüncü taraf SDK manifestleri ve imzaları, veri toplama/izleme beyanları kontrol edilsin. Gereksiz SDK ekleme; veri ve ticari kullanım izinlerini doğrula.
16. **Erişilebilirlik ve arayüz:** iPhone/iPad uygun tasarımlarında 44×44 pt dokunma hedefi; ilgili platformun HIG kuralları, küçük/büyük ekran, Dynamic Type, VoiceOver, Reduce Motion, açık/koyu tema ve yerelleştirmede taşma denetimi. Onaylı tasarım izinsiz değişmesin.
17. **App Review erişimi:** Hesap gerektiren özellik varsa çalışan demo hesabı veya uygun tam demo modu; gerekiyorsa örnek QR, donanım ve talimat. İnceleme sırasında gerekli backend erişilebilir olmalı. Hesapsız uygulamaya yapay demo hesabı ekleme; gizli bilgileri repoya yazma.
18. **İnceleme notu:** App Review Notes içinde kritik akış, izinler ve beklenen işlem gecikmeleri açıkça anlatılsın; gerektiğinde kısa, gerçek cihazdan alınmış demo video bağlantısı sağla. Bu video genel zorunluluk değil, incelemeyi kolaylaştıran tavsiyedir.

### B. ASO ve mağazada bulunabilirlik (Starter Story Build / Habit Kit örneği)
- Her hedef dil ve mağaza için kullanıcı niyeti, rakipler, arama hacmi ve rekabeti araştır. Ölçülmeyen popülerlik, sıralama, indirme veya gelir tahmini doğrulanmış veri olarak sunulmasın.
- Birincil, gerçek işlevle uyumlu arama terimini App Store adında marka ile birlikte değerlendir; ikinci terimleri alt başlığa dağıt. Ad ve alt başlık en çok 30 karakter, keyword alanı en çok 100 bayt; tekrar, gereksiz sözcük, rakip marka ve yanıltıcı terim olmasın. Dil bazında ayrı metadata ve açıklama taslağı hazırla; son isim kullanıcı onayıyla seçilir.
- İlk 1–3 mağaza görseli ürünün esas faydasını gerçek uygulama arayüzüyle göstermeli; diğer görseller ayrı işlevleri sunsun. App Icon, önizleme, metin, yerelleştirme, telif/izin ve desteklenen cihazlar gerçek sürümle uyumlu olmalı. Onaylı uygulama içi tasarımı mağaza pazarlaması bahanesiyle değiştirme.
- Yayın sonrasında App Store Connect Product Page Optimization ile uygun görsel/ikon/önizleme varyantlarını test et; dönüşüm, güven ve yeterli örneklemi değerlendir. İlk aşamada sonuç uydurma, kazananı yalnız veriye göre belirle.
- Apple'ın standart değerlendirme API'sini kullanıcı anlamlı bir işlevi tamamladıktan sonra uygun doğal aralıkta kullan; ilk açılış, hata veya devam eden işlemde isteme. Puanı ödüle veya olumlu cevap şartına bağlama. Destek kanalı ve yorumlara yanıt; ortak geri bildirimleri ürün planına al. Sistem prompt'u gösterme sıklığını Apple belirler.
- ASO uzun vadeli ve ölçüme dayalıdır. App Review uyumu ve mağaza keşfedilebilirliği farklı hedeflerdir; hiçbir strateji kesin onay, sıralama veya satış garantisi vermez.

### C. Kanıt ve teslim
Her geliştirme oturumunda ilgili maddeleri **geçti / başarısız / bekliyor / uygulanmaz** olarak güncel proje denetiminde izle. Zorunlu kritik eksikleri yayın öncesi kapat; derleme, statik kontrol, otomatik test, simülatör, fiziksel cihaz, mağaza metadata ve yayın doğrulamasını ayrı raporla. Yapılmayan testi geçmiş sayma. Mevcut devir ve ilerleme dosyalarını proje kuralına göre güncelle; kullanıcı onayı olmadan yayınlama.

Resmî kaynaklardan her gönderim öncesinde geçerli kuralları tekrar doğrula:
- https://developer.apple.com/app-store/review/guidelines/
- https://developer.apple.com/support/upcoming-requirements/
- https://developer.apple.com/support/third-party-SDK-requirements/
- https://developer.apple.com/documentation/BundleResources/describing-use-of-required-reason-api
- https://developer.apple.com/app-store/search/
- https://developer.apple.com/app-store/product-page/
- https://developer.apple.com/app-store/product-page-optimization/
- https://developer.apple.com/app-store/ratings-and-reviews/
- Video referansı (deneyim/tavsiye; Apple kuralı değildir): https://www.youtube.com/watch?v=I2GG0lyb_RI

2026 AI araçlarıyla ilgili haberlerdeki “tam yasak”, “otomatik ret”, “cloud build ile incelemeyi kesin geçme” ifadelerini resmî ve evrensel kural kabul etme. Apple'ın güncel gereklilikleri ve doğrulanmış test kanıtı belirleyicidir.
<!-- /ortak-appstore-aso-v1 -->
