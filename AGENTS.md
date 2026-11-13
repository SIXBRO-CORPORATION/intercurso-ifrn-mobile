# AGENTS.md: Intercurso IFRN Mobile

App mobile do Intercurso IFRN: jogos ao vivo, chaves, equipes e painel de gestão para monitores. Expo SDK 57
(React Native 0.86, React 19), expo-router, TypeScript strict, TanStack Query. O backend é outro repositório
(`intercurso-ifrn-backend`), consumido via `EXPO_PUBLIC_API_URL`. Não há banco local nem autoridade de regra de
negócio aqui: o backend reautoriza tudo.

> **Expo mudou.** Antes de usar API do Expo/expo-router, confira https://docs.expo.dev/versions/v57.0.0/. Ela prevalece sobre conhecimento prévio.

Este arquivo é o **índice**. Leia-o inteiro, depois leia **só** o documento da tarefa (seção 3). Detalhe vive em `docs/`.

---

## 1. Economia de tokens (leia primeiro)

1. **Não leia a árvore.** Fluxo: `AGENTS.md` → `docs/<categoria>/README.md` → um documento → o código.
2. **Localize por índice, não por varredura.** Use a tabela da seção 3 e o mapa da seção 4 antes de `Glob`/`Grep`.
3. **Grep antes de Read.** Procure o símbolo (`Grep "useSeasons"`) e leia só o trecho (`offset`/`limit`). Arquivos de tela passam de 300 linhas.
4. **Nunca abra** (ruído, sem valor para edição):
   - `graphify-out/graph.json`, `graphify-out/cache/`, `package-lock.json`;
   - PNGs de `docs/` e `assets/`, exceto o da tela em implementação (mapa em `docs/reference/flows-and-screens.md`);
   - `google-services.json`, `GoogleService-Info.plist`.
5. **Grafo só sob demanda e filtrado:** `graphify query "<pergunta>" --graph graphify-out/graph.json`, `graphify explain "<símbolo>"`, `graphify path "<a>" "<b>"`. `GRAPH_REPORT.md` só para visão de comunidades. Fonte vence o grafo.
6. **Reuse antes de criar:** `components/` (≈50 arquivos), `utils/` e `hooks/` já cobrem estados, formulários, overlays, permissões e erros. Procure por nome (seção 4) antes de escrever.
7. **Edite o mínimo:** `Edit` cirúrgico, sem reler o arquivo inteiro depois; sem refatoração fora do pedido.
8. **Tarefa de busca ampla** (“onde isso é usado em todo o app?”) → subagente `Explore`, devolve só a conclusão.
9. **Resposta curta:** código/diff e no máximo três linhas do que ficou de fora.

---

## 2. Regras duras

Violação reprova em review mesmo que funcione.

### Arquitetura
1. **Cadeia única:** `app/` (tela) → `hooks/` → `services/` → `utils/http-client.ts`. Não pule nível.
2. **Tela/componente não importa `services/*` nem `httpClient`.** Usa hook.
3. **`fetch()` cru é proibido.** Toda chamada passa por `httpClient` (refresh de 401 e toast de erro embutidos). Multipart já usa XHR lá dentro.
4. **Endpoint nunca é literal fora do service** (`BASE_PATH` no topo do arquivo). Service exporta instância e não conhece React.
5. **Query key nunca é literal:** sempre `queryKeys.*` de `utils/query-keys.ts`. Mutação invalida `queryKeys.<recurso>.all` (e recursos afetados).
6. **Dado de API em tela = React Query.** Nada de `useEffect` + `useState` para `data/loading/error`.
7. **Não reordene os providers de `app/_layout.tsx`.** `AuthProvider` precisa vir antes de quem usa `useAuth`.

### Segurança e sessão
8. **Tokens só no SecureStore** (`utils/storage.ts` → `tokenManager`). Nunca AsyncStorage, estado persistido ou log.
9. **Nenhum segredo ou host no código.** `EXPO_PUBLIC_*` vai para o bundle: é público.
10. **Telas de gestão sempre dentro de `<ManagementGuard>`.** Esconder a aba não protege a rota. Guard é experiência, não segurança.
11. **Permissão via `utils/permissions.ts`** (`isMonitorOrAbove`, `isAdmin`…), não `user.role ===` solto.
12. **Sessão nova/encerrada limpa o cache do React Query** (`queryClient.clear()` de `@/QueryClient`). Hoje o logout não faz isso (ver docs/architecture/auth.md).

### Código
13. **`any` proibido;** se inevitável, comentário com o motivo.
14. **Campos do backend ficam como vêm** (`user_id`, `registration_end_date`). Não converter para camelCase.
15. **Enum de domínio vem de `types/enums.ts` com o `*Label`.** Não repita rótulo em componente.
16. **Erro exibido ao usuário:** `friendlyErrorMessage(error, 'fallback')`. Nunca `error.message` cru.
17. **Toda tela com dados trata carregando, erro (com retry), vazio e sucesso** (`components/states/screen-states.tsx`).
18. **Estilo só com tokens de `@/theme`** (sem hex, sem número mágico de espaçamento). Texto com `ThemedText`, não `<Text>`.
19. **Imports com `@/…`,** nunca `../..`.
20. **Idioma:** UI, erros e comentários em português-BR; identificadores, arquivos e commits em inglês.
21. **Comentário explica o porquê.** Sem código comentado; `console.log` fora de produção.

### Processo
22. **Branch `feat/*`, `fix/*`, `refactor/*`, `chore/*`.** Commits em inglês, curtos (`feat: season flow`).
23. **Antes de entregar:** `npx tsc --noEmit` e teste manual do fluxo afetado. Não existem scripts de lint/teste; relate o que realmente rodou.
24. **Mudou rota, camada, auth, tema ou realtime?** Atualize o documento correspondente em `docs/` no mesmo commit.
25. **Nunca edite `graphify-out/` à mão.** Após mudança grande: `graphify update .`.

---

## 3. Qual documento ler para cada tarefa

| Tarefa | Leia antes (e só isso) |
| --- | --- |
| Consumir endpoint novo | [docs/guides/add-endpoint.md](docs/guides/add-endpoint.md) |
| Criar tela / rota | [docs/guides/add-screen.md](docs/guides/add-screen.md) + [docs/architecture/routing.md](docs/architecture/routing.md) |
| Onde criar um arquivo / regras de import | [docs/architecture/layers.md](docs/architecture/layers.md) |
| Login SUAP, token, refresh, visitante, logout | [docs/architecture/auth.md](docs/architecture/auth.md) |
| Cache, query keys, erros, upload | [docs/architecture/data-and-cache.md](docs/architecture/data-and-cache.md) |
| Partida ao vivo (SSE), push, tópicos FCM | [docs/architecture/realtime-and-push.md](docs/architecture/realtime-and-push.md) |
| Papéis, permissões, gestão | [docs/domain/roles-and-access.md](docs/domain/roles-and-access.md) |
| Status/ciclos de temporada, equipe, chave, partida | [docs/domain/entities-and-status.md](docs/domain/entities-and-status.md) |
| Cores, tipografia, componentes base, acessibilidade | [docs/conventions/ui-and-theme.md](docs/conventions/ui-and-theme.md) |
| Nomenclatura, estilo, imports, idioma | [docs/conventions/code.md](docs/conventions/code.md) |
| Branch, commit, checagem de entrega | [docs/conventions/git.md](docs/conventions/git.md) |
| Biblioteca disponível, env vars, scripts, config nativa | [docs/stack/README.md](docs/stack/README.md) |
| Achar o PNG de design/rota de um fluxo | [docs/reference/flows-and-screens.md](docs/reference/flows-and-screens.md) |

Índices por categoria: [docs/README.md](docs/README.md).

---

## 4. Mapa de busca rápida

Descubra o arquivo pelo assunto; não varra a pasta.

```text
app/                     rotas (expo-router)           → docs/architecture/routing.md
  _layout.tsx            providers, splash, push listeners
  welcome.tsx            boas-vindas / visitante
  (tabs)/_layout.tsx     tab bar (5ª aba só MONITOR/ADMIN)
  (tabs)/(games|brackets|teams)/, profile/        público/aluno
  (tabs)/(management*)/                           gestão (ManagementGuard)
components/              UI por domínio: auth brackets form icons management match overlays states teams + raiz (button, icon, themed-text, list-row, filter-chips, match-card)
hooks/                   useAuth useSeasons useModalities useTeams useBrackets useMatches useInProgressMatchActions useRealtime useUsers usePushNotificationsSetting
services/                auth season modality team bracket match user realtime notification (*.service.ts)
types/                   api auth enums user season modality modality-list team bracket match match-list realtime
utils/                   http-client storage query-keys permissions api-error-message sse-client team-invite team-gender-quota modality-gender campus-label campus-time remote-document
theme/                   colors spacing radius shadows motion typography navigation
providers/  QueryClient.ts  plugins/
```

### Onde está…

| Assunto | Arquivo |
| --- | --- |
| Refresh de token, toast de erro, `ApiError` | `utils/http-client.ts`, `types/api.ts` |
| Mensagem amigável / erros de campo | `utils/api-error-message.ts` |
| Query keys | `utils/query-keys.ts` |
| Papéis | `utils/permissions.ts`, `types/enums.ts` (`UserRole`) |
| Convite de equipe (link/token) | `utils/team-invite.ts`, `app/(tabs)/(teams)/join/` |
| Cota de gênero / modalidade | `utils/team-gender-quota.ts`, `utils/modality-gender.ts` |
| Regulamento PDF | `utils/remote-document.ts`, `app/(tabs)/profile/rules.tsx` |
| Placar, relógio, eventos da partida | `components/match/*`, `hooks/useInProgressMatchActions.ts` |
| Chaves (mata-mata, grupos, tabela) | `components/brackets/*`, `hooks/useBrackets.ts` |
| Tab bar customizada | `app/(tabs)/_layout.tsx` |
| Deep link `callback` do SUAP | `app/+native-intent.ts`, `services/auth.service.ts` |

---

## 5. Armadilhas conhecidas

| Armadilha | O que acontece |
| --- | --- |
| Sem `EXPO_PUBLIC_API_URL` | Toda chamada rejeita com `MISSING_API_URL`. Copie `.env.example` e reinicie com `npx expo start -c` |
| Push no Expo Go | Não funciona; exige dev build (`npm run android` / `ios`) |
| Rota `callback` | Interceptada em `+native-intent.ts`; não crie tela com esse nome |
| Rota de gestão sem `ManagementGuard` | Qualquer usuário que chegue por deep link vê a tela |
| `httpClient.get` | Sempre `skipToast`; sucesso só vira toast em métodos não-GET |
| Multipart (PDF, foto) | Passa por XHR (`sendFormData`); não troque por `expo/fetch` |
| `queryKeys.matches.list` | A query é infinita e é atualizada por `setQueriesData` em `useRealtime`; mudar o formato quebra o realtime |
| Navegação dinâmica | Fora dos tipos gerados, o padrão do repo é `router.push(\`/x/${id}\` as never)` |
| Logout | Não limpa o cache do React Query hoje |
| Grafo `graphify-out/` | Pode estar defasado (compare `git rev-parse HEAD` com o commit do relatório) |

---

## 6. Protocolo de trabalho

1. **Localize antes de editar** (seções 3 e 4). Um documento, não todos.
2. **Verifique se já existe** componente, util ou hook equivalente.
3. **Siga o arquivo vizinho:** o padrão local vence o geral (4 espaços, aspas simples, `export function`, estilos em `StyleSheet.create` no fim).
4. **Mudança de domínio começa pela fonte única:** enum em `types/enums.ts`, contrato em `types/<recurso>.ts`, endpoint no service, chave em `query-keys.ts`.
5. **Valide:** `npx tsc --noEmit` + teste manual. Relate a saída real; se falhar, diga que falhou.
6. **Atualize `docs/`** afetado e, se a mudança for grande, o grafo.

Se uma instrução do usuário conflita com uma regra deste arquivo, aponte o conflito em uma frase e siga a instrução do usuário.
