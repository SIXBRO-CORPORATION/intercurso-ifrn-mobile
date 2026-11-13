# Camadas e estrutura de pastas

## Cadeia (não pular nível)

`app/` (tela) → `hooks/` → `services/` → `utils/http-client.ts`

| Pasta | Papel | Pode importar |
| --- | --- | --- |
| `app/` | Rotas do expo-router. Telas finas: compõem componentes e hooks | `components`, `hooks`, `types`, `theme`, `utils` |
| `components/` | UI reutilizável por domínio (`brackets`, `match`, `teams`, `management`, `form`, `overlays`, `states`, `icons`, `auth`) | `theme`, `types`, `utils`, `hooks` |
| `hooks/` | `useQuery`/`useMutation`, contexto de auth, realtime | `services`, `types`, `utils` |
| `services/` | Uma classe por recurso, exporta **instância** (`seasonService`). Só aqui se chama a API | `utils/http-client`, `types` |
| `types/` | Contratos da API (snake_case, espelham o backend) e enums com `*Label` | nada do projeto |
| `utils/` | Funções puras, `http-client`, `storage` (SecureStore), `query-keys`, `permissions`, `sse-client` | `types` |
| `theme/` | Tokens: `colors`, `spacing`, `radius`, `shadows`, `motion`, `typography` | nada |
| `providers/` | `QueryProvider`, `ToastProvider` | — |
| `plugins/` | Config plugins do Expo (Android) | — |
| `QueryClient.ts` | Singleton do `QueryClient` (também usado para limpar cache) | — |

Alias `@/*` aponta para a raiz do repositório (`tsconfig.json`). Use sempre `@/…`, nunca `../../`.

## Regras

1. Componente/tela **não** importa `services/*` nem `httpClient`; usa hook.
2. Service **não** conhece React (sem hooks, sem estado). Retorna dados já desembrulhados (`unwrap`).
3. Endpoint = `BASE_PATH` constante no topo do service. Sem URL literal em tela/hook.
4. `fetch` cru proibido; use `httpClient` (refresh de token e toast de erro já embutidos).
5. Tipos de request/response ficam em `types/<recurso>.ts`; campos do backend **não** são renomeados.
6. Ordem dos providers em `app/_layout.tsx` é significativa (`AuthProvider` antes de quem usa `useAuth`). Não reordenar.

## Mapa de recursos

| Recurso | Service | Hook | Types | Base |
| --- | --- | --- | --- | --- |
| auth | `auth.service` | `useAuth` | `auth`, `user` | `/auth` |
| user | `user.service` | `useUsers` | `user` | `/user` |
| season | `season.service` | `useSeasons` | `season` | `/season` |
| modality | `modality.service` | `useModalities` | `modality`, `modality-list` | `/modality` |
| team | `team.service` | `useTeams` | `team` | `/team` |
| bracket | `bracket.service` | `useBrackets` | `bracket` | `/bracket` |
| match | `match.service` | `useMatches`, `useInProgressMatchActions`, `useRealtime` | `match`, `match-list` | `/match` |
| realtime | `realtime.service` | `useRealtime` | `realtime` | `/realtime` |
| push | `notification.service` | `usePushNotificationsSetting` | — | `/messaging` |
