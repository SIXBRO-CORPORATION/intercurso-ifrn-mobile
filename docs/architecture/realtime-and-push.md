# Tempo real e push

## SSE da partida (`hooks/useRealtime.ts` → `useMatchLive`)

1. `reconcile`: busca o estado atual da partida (não perde evento).
2. `realtimeService.issueTicket('match', matchId)` → ticket.
3. `openSseConnection("<API>/match/{id}/live?ticket=…")` (`utils/sse-client.ts`).
4. Cada evento grava `payload.match` em `queryKeys.matches.detail(id)`; `match_finished` invalida `brackets.all`.
5. Queda → reconexão com backoff exponencial (1s … 15s). Voltar do background → reconecta.

Status exposto à UI: `idle | connecting | open | reconnecting` (tela "reconectando" = F02-A3).

## Push (Firebase Cloud Messaging)

- `services/notification.service.ts` (`/messaging`): registra/remove device token e assina os tópicos públicos `live_matches` e `season_updates`.
- Preferência do usuário e limpeza pendente ficam no SecureStore (`pushPreference`); UI em `usePushNotificationsSetting`.
- `app/_layout.tsx` (`PushNotificationListener`): pede permissão, mostra toast em foreground e abre `/match/<match_id>` ao tocar na notificação.
- Arquivos nativos: `google-services.json`, `GoogleService-Info.plist`, plugins em `plugins/`. Push exige dev build (não funciona no Expo Go).
