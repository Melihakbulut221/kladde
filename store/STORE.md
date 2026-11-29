# Kladde'yi mağazalara yükleme

Uygulama tarafında her şey hazır. Mağaza hesaplarını açmak, ödeme yapmak ve hesaplara giriş yapmak sana kalıyor; Claude bunları senin yerine yapamaz. Hesaplar açılınca yükleme ve form doldurma adımlarını birlikte yapabiliriz.

Store metinleri, ekran görüntüleri ve form cevapları: [listing.md](listing.md)

## Hazır olanlar

| | Durum |
|---|---|
| Web sitesi | https://melihakbulut221.github.io/kladde/ (yayında) |
| Gizlilik politikası | https://melihakbulut221.github.io/kladde/datenschutz.html |
| Android paketi | `android/app/build/outputs/bundle/release/app-release.aab` (imzalı) |
| Android test APK | `android/app/build/outputs/apk/release/app-release.apk` |
| iOS projesi | `ios/App/App.xcodeproj` (derleme için Xcode gerekiyor) |
| İkonlar | `store/icon-512.png`, `store/icon-1024.png`, `store/feature-graphic-1024x500.png` |
| Ekran görüntüleri | `store/screenshots/` |

**Yükleme anahtarı (Android):** `.signing/kladde-upload.jks` ve şifresi `.signing/keystore.properties` içinde. Git'e girmez. **Bu iki dosyanın yedeğini al** (şifreli bir USB, şifre yöneticisi vb.). Kaybolursa Google Play desteğinden anahtar sıfırlama istemek gerekir.

## Google Play (bir kerelik 25 $)

1. https://play.google.com/console adresinde "Kişisel" geliştirici hesabı aç. Kimlik doğrulaması ve 25 $ ödeme gerekiyor. Doğrulama birkaç gün sürebilir.
2. **Önemli kural:** 13 Kasım 2023'ten sonra açılan kişisel hesaplar, uygulamayı herkese açmadan önce **en az 12 test kullanıcısıyla 14 gün kesintisiz kapalı test** yapmak zorunda. Yani önce "Kapalı test" kanalına yüklenir, 12 kişi davet edilir, 14 gün beklenir, sonra "Üretim" erişimi istenir.
3. Console'da "Uygulama oluştur": ad `Kladde – Wochenplaner`, varsayılan dil Almanca, ücretsiz.
4. "Uygulama içeriği" formları (cevaplar listing.md'de): gizlilik politikası URL'si, reklam yok, veri güvenliği "veri toplanmıyor", içerik derecelendirme anketi, hedef kitle 18+.
5. "Mağaza girişi": kısa/uzun açıklama, ikon 512, feature graphic, telefon ekran görüntüleri.
6. "Test > Kapalı test > Yeni sürüm": `app-release.aab` dosyasını yükle. Play App Signing'i kabul et (Google uygulamayı kendi anahtarıyla imzalar, bizim anahtar yalnızca yükleme anahtarı).

## Apple App Store (yıllık 99 $)

1. **Xcode kur:** Mac App Store'dan Xcode (yaklaşık 15 GB). Kurulumdan sonra bir kez aç, lisansı kabul et. Sonra terminalde:
   ```bash
   sudo xcode-select -s /Applications/Xcode.app/Contents/Developer
   ```
2. https://developer.apple.com/programs/ adresinden Apple Developer Program'a katıl (99 $/yıl). Onay genelde 1-2 gün.
3. Xcode > Settings > Accounts bölümünde Apple ID ile giriş yap.
4. Bundan sonrasını birlikte yapabiliriz: `ios/App/App.xcodeproj` aç, Signing & Capabilities'de Team seç, `PrivacyInfo.xcprivacy` dosyasını hedefe ekle, Product > Archive, sonra "Distribute App > App Store Connect".
5. https://appstoreconnect.apple.com'da yeni uygulama: Bundle ID `io.github.melihakbulut221.kladde`, ad `Kladde – Wochenplaner`, birincil dil Almanca. App Privacy: "Data Not Collected". Ekran görüntüleri: iPhone 6.9" ve iPad 13".

**Apple inceleme riski:** Apple, web sitesini sadece uygulama kabuğuna koyan uygulamaları 4.2 "minimum işlevsellik" kuralıyla reddedebiliyor. Kladde'nin lehine olanlar: çevrimdışı çalışıyor, kamera ve cihazda yazı tanıma kullanıyor, sistem paylaşım menüsüyle dosya veriyor, hesap veya sunucu yok. Reddedilirse inceleme notuna bunları yazarak itiraz ederiz.

## Almanya için yasal not

Almanya'da ticari sayılabilecek sitelerde ve uygulamalarda **Impressum** (ad, posta adresi, e-posta) zorunlu olabiliyor (§ 5 DDG). Ayrıca mağazalar da geliştirici adını ve iletişim bilgisini herkese açık gösteriyor. Şu an Datenschutz sayfasında sadece GitHub hesabı yazıyor. Uygulamayı mağazaya koymadan önce ad ve iletişim bilgisini ekleyelim; hangi adresin yazılacağına sen karar vermelisin.

## Yeni sürüm çıkarmak

```bash
npm run vendor && npx cap sync           # www/ değişikliklerini uygulamalara taşır
cd android && ./gradlew bundleRelease    # JAVA_HOME = .tools/jdk-21…/Contents/Home
```

Her sürümde `android/app/build.gradle` içindeki `versionCode`'u 1 artır, iOS'ta Build numarasını yükselt.
