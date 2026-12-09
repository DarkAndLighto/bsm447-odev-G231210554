## APK Oluşturma

Uygulama, Expo Application Services (EAS Build) kullanılarak
Android APK formatında oluşturulmuştur.

### Bağımlılık Kontrolü

npx expo-doctor

### APK Derleme

eas build -p android --profile preview

APK yapılandırması, projenin ana dizinindeki
eas.json dosyasında bulunmaktadır.

Oluşturulan APK, Android telefona yüklenerek test edilmiştir.