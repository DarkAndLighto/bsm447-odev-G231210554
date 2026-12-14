# MenuPlanner — BSM447 Dönem Ödevi

React Native ve Expo ile Haftalık Menü Planlama Uygulaması

Sakarya Üniversitesi — Bilgisayar Mühendisliği  
BSM447 — Mobil Uygulama Geliştirme

---

## 1. Öğrenci ve Ödev Bilgileri

| Bilgi             | Açıklama |
| Öğrenci No        | G231210554 |
| Ders              | BSM447 — Mobil Uygulama Geliştirme |
| Dönem             | 2026–2027 Güz |
| Konu              | K02 — Menü Planlayıcı |
| Varyant           | c — Tüm tarifler 1–25 |
| Ek Kural          | 5 — Yükleniyor ve hata ekranı |
| Geliştirme Ortamı | React Native / Expo |
| Hedef Platform    | Android |

## 2. Proje Açıklaması

MenuPlanner, kullanıcıların yemek tariflerini keşfetmesini ve haftalık yemek planlarını düzenlemesini sağlayan bir mobil uygulamadır.

React Native ve Expo kullanılarak geliştirilen uygulama, yemek tariflerini DummyJSON Recipes API üzerinden dinamik olarak alır. Ödev kapsamında API'deki ilk 25 tarif kullanılmıştır.

Kullanıcılar tarifleri listeleyebilir, isimlerine göre arayabilir, tariflerin detaylarını görüntüleyebilir ve seçtikleri haftanın gününe kaydedebilir.

Uygulamanın temel amacı, tarif inceleme ve haftalık yemek planlama işlemlerini basit, anlaşılır ve kullanışlı bir arayüzde birleştirmektir.

### Projenin Temel İşlevleri

- Tarif listeleme: API'den gelen 25 tarifin görsel, isim, zorluk derecesi ve toplam hazırlanma süresiyle gösterilmesi.
- Tarif arama: Tarif isimlerinin büyük/küçük harf duyarlılığı olmadan filtrelenmesi.
- Tarif detayları: Malzemeler, hazırlanış adımları, hazırlık ve pişirme süreleri, porsiyon sayısı ve mutfak türünün görüntülenmesi.
- Haftalık planlama: Tariflerin Pazartesi–Pazar günlerinden birine atanması.
- Kayıt yönetimi: Kaydedilen tariflerin görüntülenmesi, günlerinin güncellenmesi ve kayıttan çıkarılması.
- Kalıcı depolama: Kaydedilen tariflerin uygulama kapatıldıktan sonra da korunması.
- Yüklenme ve hata yönetimi: API isteği sırasında yüklenme göstergesi; bağlantı hatalarında açıklayıcı mesaj ve yeniden deneme seçeneği.

## 3. Kullanılan Teknolojiler

| Teknoloji                 | Kullanım Amacı |
| React Native              | Mobil kullanıcı arayüzünün geliştirilmesi |
| Expo                      | Projenin geliştirilmesi ve çalıştırılması |
| JavaScript                | Uygulama mantığı ve kullanıcı etkileşimleri |
| React Navigation          | Ekranlar arasında geçiş ve navigasyon |
| React Hooks               | Bileşen durumlarının ve yan etkilerin yönetilmesi |
| FlatList                  | Tariflerin performanslı biçimde listelenmesi |
| Context API               | Kaydedilen tariflerin ekranlar arasında paylaşılması |
| AsyncStorage              | Tariflerin cihazda kalıcı olarak saklanması |
| DummyJSON Recipes API     | Gerçek zamanlı tarif verilerinin alınması |
| EAS Build                 | Android APK dosyasının oluşturulması |

## 4. Uygulama Ekranları

Uygulama, tariflerin incelenmesi ve haftalık menü planının yönetilmesi için üç temel ekrandan oluşmaktadır.

### 4.1. Tarifler Ekranı

Uygulamanın ana ekranıdır.

API üzerinden alınan tarifler FlatList bileşeniyle listelenir. Her tarif kartında tarifin görseli, adı, zorluk derecesi ve toplam hazırlama/pişirme süresi bulunur.

Ekranın üst kısmındaki arama alanı sayesinde tarifler isimlerine göre filtrelenebilir.

Ekran görüntüsü: [Tarifler ekranı](screenshots/tarifler.jpg)

### 4.2. Tarif Detayı Ekranı

Listeden seçilen tarifin ayrıntılarını gösterir.

Bu ekranda tarifin görseli, malzemeleri, hazırlanış adımları, hazırlık ve pişirme süreleri, toplam süresi, porsiyon sayısı ve mutfak türü görüntülenir.

Aynı ekranda bulunan haftalık menü planlayıcı aracılığıyla kullanıcı bir gün seçerek tarifi kaydedebilir. Daha önce kaydedilmiş bir tarifin günü değiştirilebilir veya tarif kayıtlardan çıkarılabilir.

Ekran görüntüsü: [Tarif detay ekranı](screenshots/detay.jpg)

### 4.3. Kaydedilenler Ekranı

Kullanıcının haftalık yemek planını görüntülediği ekrandır.

Kaydedilmiş tarifler haftanın günlerine göre gruplanır. Böylece kullanıcı hangi gün için hangi tarifleri seçtiğini kolayca görebilir ve ilgili tarifin detay sayfasına yeniden ulaşabilir.

Ekran görüntüsü: [Kaydedilen tarifler](screenshots/kaydedilenler.jpg)

## 5. API Entegrasyonu

Projede DummyJSON tarafından sağlanan Recipes API kullanılmıştır.

API adresi:

text
https://dummyjson.com/recipes?limit=25&skip=0


API isteğinde kullanılan parametreler:

| Parametre | Değer | Açıklama |
| limit     | 25    | Getirilecek tarif sayısı |
| skip      | 0     | İlk tariften itibaren veri alınması |

### Veri Çekme Süreci

1. Tarifler ekranı açıldığında useEffect() aracılığıyla veri yükleme işlemi başlatılır.
2. fetch() kullanılarak API'ye HTTP isteği gönderilir.
3. Gelen JSON yanıtı kontrol edilir ve tarif dizisi uygulama durumuna aktarılır.
4. Tarifler FlatList aracılığıyla ekranda gösterilir.
5. Kullanıcının arama alanına yazdığı metin doğrultusunda liste filtrelenir.

Önemli: Tarif verileri proje içerisine sabit bir JSON dosyası olarak eklenmemiştir. Uygulama çalışırken internet üzerinden alınmaktadır.

Tarif görselleri de API yanıtında bulunan uzak görsel adreslerinden yüklenmektedir. Bu nedenle tariflerin ve görsellerin görüntülenebilmesi için internet bağlantısı gereklidir.

## 6. State Yönetimi ve Kalıcı Veri

Projede React'in useState, useEffect ve Context API yapıları kullanılmıştır.

### State Yönetimi

- useState: Tarif listesi, arama metni, yüklenme durumu, hata durumu ve seçilen gün gibi değişkenlerin yönetilmesi.
- useEffect: Ekran açıldığında API verilerinin yüklenmesi ve ilgili durumların güncellenmesi.
- Context API: Kaydedilen tarif bilgilerinin farklı ekranlarda ortak olarak kullanılabilmesi.

### Kalıcı Depolama

Kaydedilen tarifler, @react-native-async-storage/async-storage kütüphanesi kullanılarak cihaz üzerinde saklanır.

Kayıt işlemleri kapsamında tarif bilgileri ve seçilen haftanın günü yönetilir. Kullanıcı bir tarifi farklı bir güne atadığında ilgili kayıt güncellenir; kayıttan çıkardığında ise silinir.

Uygulama yeniden başlatıldığında önceden kaydedilen tarifler AsyncStorage üzerinden yüklenir.

Bu sayede haftalık menü planı, uygulama kapatıldığında kaybolmaz.

## 7. Yüklenme ve Hata Yönetimi

Ödevin 5 numaralı ek kuralı, yüklenme ve hata durumlarının kullanıcıya açık biçimde gösterilmesidir.

Bu gereksinim için aşağıdaki işlemler uygulanmıştır:

| Durum                             | Uygulama Davranışı |
| API isteği devam ediyor           | Yüklenme göstergesi ve bilgilendirme mesajı gösterilir. |
| API isteği başarılı               | Tarifler listesi görüntülenir. |
| API isteği başarısız              | Bağlantı/yükleme hatası mesajı gösterilir. |
| Kullanıcı tekrar denemek istiyor  | Tekrar dene düğmesiyle API isteği yeniden başlatılır. |
| Arama sonucu bulunamadı           | Kullanıcıya sonuç bulunamadığı bildirilir. |

Bu yaklaşım, internet bağlantısı sorunlarında uygulamanın kullanıcıya anlaşılır geri bildirim vermesini sağlar.

## 8. Proje Yapısı

text
MenuPlanner/
├── App.js
├── Screens/
│   ├── List.js
│   ├── Details.js
│   └── Saved.js
├── Context/
│   └── SavedRecipesContext.js
├── assets/
├── screenshots/
│   ├── tarifler.jpg
│   ├── detay.jpg
│   └── kaydedilenler.jpg
├── video/
│   └── showcase_video.mp4
├── app.json
├── eas.json
├── package.json
├── package-lock.json
└── readme.md


### Dosyaların Görevleri

- App.js: Uygulamanın başlangıç noktası ve navigasyon yapısı.
- Screens/List.js: Tariflerin API'den alınması, listelenmesi ve aranması.
- Screens/Details.js: Tarif detayları ve haftalık menüye kaydetme işlemleri.
- Screens/Saved.js: Kaydedilen tariflerin haftanın günlerine göre görüntülenmesi.
- Context/SavedRecipesContext.js: Kaydedilen tariflerin ortak durum yönetimi ve AsyncStorage işlemleri.
- app.json: Expo uygulama yapılandırması.
- eas.json: EAS Build profili ve Android derleme ayarları.

## 9. Projeyi Çalıştırma

Projeyi yerel ortamda çalıştırmak için bilgisayarda Node.js ve npm kurulu olmalıdır.

### 9.1. Bağımlılıkları Yükleme

Projenin ana dizininde terminal açılarak aşağıdaki komut çalıştırılır:

bash
npm install


### 9.2. Geliştirme Sunucusunu Başlatma

bash
npx expo start


Geliştirme sunucusu başladıktan sonra uygulama, uyumlu bir Android veya iOS geliştirme ortamında açılabilir.

### 9.3. Proje Kontrolü

Expo proje yapılandırmasını ve bağımlılık uyumluluğunu kontrol etmek için:

bash
npx expo-doctor


Bu komut proje kontrollerini gerçekleştirir ve varsa yapılandırma uyarılarını bildirir.

## 10. Android APK

Uygulama, Expo Application Services (EAS Build) kullanılarak Android APK formatında derlenmiştir.

Derleme sırasında preview profili tercih edilmiştir. Bu profil, uygulamanın Android cihazlara doğrudan yüklenebilen APK dosyası olarak oluşturulmasını sağlar.

[Android APK — Expo Build sayfası](https://expo.dev/accounts/darkandlighto/projects/MenuPlanner/builds/1307140a-3836-4996-b4cb-437c8e391d64)

APK dosyası build sayfasından indirilebilir ve Android cihazlara yüklenebilir.

Not: Expo Build dosya indirme bağlantılarının geçerlilik süresi sınırlı olabilir.

## 11. Uygulama Tanıtım Videosu

Projenin temel özelliklerini gösteren kısa bir tanıtım videosu hazırlanmıştır.

Video; tarif listesini, tarif detaylarını ve kaydedilen tariflerin yönetimini içermektedir.

[Uygulama tanıtım videosunu görüntüle](video/showcase_video.mp4)

## 12. Test ve Doğrulama

Android APK üzerinde uygulamanın temel işlevleri kontrol edilmiştir.

| Test Senaryosu                                    | Sonuç     |
| Uygulamanın Android cihazda açılması              | Başarılı  |
| Tariflerin API'den yüklenmesi                     | Başarılı  |
| Tarif görsellerinin görüntülenmesi                | Başarılı  |
| Tarif arama ve filtreleme                         | Başarılı  |
| Tarif detaylarının görüntülenmesi                 | Başarılı  |
| Tarifin haftanın bir gününe kaydedilmesi          | Başarılı  |
| Kaydedilen tariflerin görüntülenmesi              | Başarılı  |
| Kayıtların uygulama yeniden açıldığında korunması | Başarılı  |

Testler sırasında tarif görsellerinin internet bağlantısına bağlı olduğu doğrulanmıştır.

## 13. Sonuç

MenuPlanner projesiyle React Native ve Expo ortamında API tabanlı bir mobil uygulama geliştirilmiştir.

Proje kapsamında uzak bir API'den veri çekme, FlatList ile listeleme, kullanıcı etkileşimlerinin state üzerinden yönetilmesi, ekranlar arası navigasyon ve AsyncStorage ile kalıcı veri saklama işlemleri bir araya getirilmiştir.

Haftalık menü planlama özelliği sayesinde uygulama yalnızca tarifleri listelemekle kalmayıp kullanıcıların tariflerini günlere göre düzenleyebildiği işlevsel bir yapı sunmaktadır.

---

Geliştirici: G231210554  
Üniversite: Sakarya Üniversitesi  
Ders: BSM447 — Mobil Uygulama Geliştirme  
Dönem: 2026–2027 Güz