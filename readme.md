# MenuPlanner — BSM447 Dönem Ödevi

## Öğrenci ve Ödev Bilgileri

| Bilgi         | Açıklama                              |
| Öğrenci No    | G231210554                            |
| Ders          | BSM447 — Mobil Uygulama Geliştirme    |
| Dönem         | 2026–2027 Güz                         |
| Konu          | K02 — Menü Planlayıcı                 |
| Varyant       | c — Tüm tarifler 1–25                 |
| Ek Kural      | 5 — Yükleniyor ve hata ekranı         |

## Proje Açıklaması

MenuPlanner, React Native ve Expo kullanılarak geliştirilmiş bir haftalık yemek planlama uygulamasıdır.

Uygulama, DummyJSON Recipes API üzerinden ilk 25 tarifi getirir. Kullanıcılar tarifleri inceleyebilir, isimlerine göre arayabilir ve istedikleri haftanın gününe kaydedebilir.

### Özellikler

- Tarifler: API üzerinden alınan tariflerin görsel, isim, zorluk ve toplam süre bilgileriyle listelenmesi; büyük/küçük harfe duyarsız arama.
- Tarif Detayı: Malzemeler, hazırlanış adımları, hazırlık ve pişirme süreleri, porsiyon sayısı ve mutfak bilgisi.
- Kaydedilenler: Tariflerin Pazartesi–Pazar günlerine atanması, güne göre gruplanması, günlerinin değiştirilmesi ve kayıttan çıkarılması.
- Yükleniyor ve Hata: API isteği sırasında yüklenme göstergesi; bağlantı hatasında hata mesajı ve yeniden deneme düğmesi.

## Kullanılan Teknolojiler

- React Native ve Expo
- JavaScript
- React Navigation (Bottom Tab ve Stack Navigator)
- AsyncStorage
- DummyJSON Recipes API
- Expo Application Services (EAS Build)

## API

Kullanılan API adresi:

`https://dummyjson.com/recipes?limit=25&skip=0`

Veriler uygulama çalışırken `fetch()` ve `useEffect()` kullanılarak alınır. Tarif verileri proje içerisinde sabit JSON olarak saklanmaz.

## Kalıcı Veri Yöntemi

Kaydedilen tarifler `@react-native-async-storage/async-storage` kullanılarak cihazda saklanır.

Her kayıt tarif bilgilerini, seçilen haftanın gününü ve kayıt zamanını içerir. Uygulama kapatılıp yeniden açıldığında kayıtlar korunur.

## Ekran Görüntüleri

### 1. Tarifler

[Tarifler ekranı](screenshots/tarifler.jpg)

### 2. Tarif Detayı

[Tarif detay ekranı](screenshots/detay.jpg)

### 3. Kaydedilenler

[Kaydedilen tarifler](screenshots/kaydedilenler.jpg)

## Android APK

APK dosyasını indir:
    https://expo.dev/accounts/darkandlighto/projects/MenuPlanner/builds/c279144f-84ec-4710-8f93-b43ea423f2dc

Uygulama, EAS Build `preview` profili kullanılarak Android APK olarak oluşturulmuştur.

## Uygulama Tanıtım Videosu

Video, uygulamanın üç ekranını ve temel işlevlerini göstermektedir.
[video linki](video/showcase_video.mp4)

## Projeyi Çalıştırma

>npm install
>npx expo start

Uygulama Expo Go üzerinden Android veya iOS cihazda çalıştırılabilir.

Bağımlılık kontrolü:

>npx expo-doctor

## Geliştirici

Öğrenci No: G231210554
Sakarya Üniversitesi — BSM447 Mobil Uygulama Geliştirme