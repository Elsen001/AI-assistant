# AI Assistant

React Native (Expo) mobil uygulama altyapısı.

## Teknoloji Yığını

| Katman          | Araç                                   |
| --------------- | -------------------------------------- |
| Framework       | [Expo](https://expo.dev) (SDK 52)      |
| Dil             | TypeScript (strict)                    |
| Navigasyon      | [Expo Router](https://docs.expo.dev/router/introduction/) (dosya tabanlı) |
| State           | [Zustand](https://zustand-demo.pmnd.rs/) |
| Veri çekme      | [TanStack Query](https://tanstack.com/query) + [Axios](https://axios-http.com) |
| Stil            | [NativeWind](https://www.nativewind.dev) (Tailwind CSS) |

## Klasör Yapısı

```
app/                  # Expo Router ekranları (dosya tabanlı routing)
  _layout.tsx         # Root layout — Query & SafeArea provider'ları
  (tabs)/             # Tab navigasyon grubu
    _layout.tsx
    index.tsx         # Ana sayfa
    settings.tsx      # Ayarlar
  +not-found.tsx
src/
  api/                # Axios client + React Query client
  components/ui/      # Yeniden kullanılabilir UI bileşenleri
  config/             # Ortam değişkenleri (env)
  store/              # Zustand store'lar
  theme/              # Tasarım token'ları (renkler)
global.css            # NativeWind giriş dosyası
tailwind.config.js    # Tailwind / NativeWind yapılandırması
```

## Başlangıç

```bash
npm install

# Ortam değişkenleri
cp .env.example .env

# Geliştirme sunucusu
npm start          # QR kod ile Expo Go / dev client
npm run ios        # iOS simülatör
npm run android    # Android emülatör
npm run web        # Web

# Kontroller
npm run typecheck  # TypeScript tip kontrolü
npm run lint       # Lint
```

## Path Alias

`@/*` → `src/*` (örn. `import { Button } from "@/components/ui/Button"`).

## Sonraki Adımlar

- [ ] Kimlik doğrulama (auth store + Axios interceptor token)
- [ ] AI sohbet ekranı ve API servisi (Claude API entegrasyonu)
- [ ] Kalıcı state (AsyncStorage + Zustand persist)
- [ ] EAS Build yapılandırması (`eas.json`)
