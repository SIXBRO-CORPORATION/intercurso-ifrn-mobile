# Stack

App Expo SDK 57, React 19.2, React Native 0.86, TypeScript 6 (strict). Docs do Expo: https://docs.expo.dev/versions/v57.0.0/ (prevalece sobre conhecimento prévio).

## Bibliotecas e para que servem (não reimplemente)

| Necessidade | Use |
| --- | --- |
| Rotas, deep link, tabs | `expo-router` (+ `expo-router/ui` na tab bar), `expo-linking` |
| Dados do servidor, cache | `@tanstack/react-query` v5 |
| HTTP | `utils/http-client.ts` (sobre `expo/fetch`; XHR só para multipart) |
| Tokens/preferências seguras | `expo-secure-store` |
| Login SUAP | `expo-web-browser` (`openAuthSessionAsync`) |
| Push | `@react-native-firebase/app` + `messaging` |
| Animação / gestos | `react-native-reanimated`, `react-native-gesture-handler` |
| Bottom sheet | `@gorhom/bottom-sheet` |
| Toast | `react-native-toast-message` (via `ToastProvider`) |
| Ícones | `lucide-react-native` (+ `components/icon.tsx`) |
| SVG, QR Code | `react-native-svg`, `react-native-qrcode-svg` |
| PDF (regulamento) | `react-native-pdf`, `react-native-blob-util` |
| Seleção de arquivo/imagem | `expo-document-picker`, `expo-image-picker` |
| Clipboard | `expo-clipboard` |
| Fonte | `@expo-google-fonts/poppins` |
| Gradiente | `expo-linear-gradient` |
| Devtools | `@dev-plugins/react-navigation`, `@dev-plugins/react-query` |

Não há bibliotecas de formulário, validação (zod), estado global (redux/zustand), testes nem lint instaladas. Formulários usam `useState` + `components/form/*`. Antes de adicionar dependência, verifique se algo acima ou a plataforma já resolve.

## Variáveis de ambiente

| Variável | Uso |
| --- | --- |
| `EXPO_PUBLIC_API_URL` | URL base da API (ex.: `http://192.168.0.10:8000/api`). Copie `.env.example` para `.env`; reinicie com `npx expo start -c` |

Sem ela, `httpClient` rejeita toda chamada com `MISSING_API_URL`.

## Scripts (`package.json`)

| Comando | Função |
| --- | --- |
| `npm start` | Metro / Expo dev |
| `npm run android` / `npm run ios` | dev build nativo (`expo run:*`) — necessário para push |
| `npm run web` | web (suporte parcial) |

## Config nativa

`app.json`: scheme `intercursoapp`, bundle/package `com.sixbro.intercursoifrn`, plugins (router, secure-store, firebase, build-properties, splash, image-picker). Plugins próprios em `plugins/` (`withAndroidNotificationIcon`, `withCmakeObjectPathMax`).
