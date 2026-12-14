# AGENTS.md: Intercurso IFRN Mobile

App do Intercurso IFRN (campeonato entre cursos do IFRN campus Pau dos Ferros, RN): jogos ao vivo, tabela, equipes, inscrição
e gestão para monitores. Expo SDK 57 (RN 0.86, React 19), expo-router, TypeScript strict, TanStack Query,
Reanimated 4, Gesture Handler. Backend em `../intercurso-ifrn-backend` via `EXPO_PUBLIC_API_URL`; ele reautoriza tudo.

> **Expo mudou.** Antes de usar API do Expo/expo-router, confira https://docs.expo.dev/versions/v57.0.0/.

**Em andamento: Design v2** (branch `refactor/design-v2`). Toda a UI está sendo refeita do zero a partir do protótipo.
Leia o design antes de tocar em UI: [docs/superpowers/specs/2026-12-14-design-v2-design.md](docs/superpowers/specs/2026-12-14-design-v2-design.md).

---

## 1. Economia de tokens

0. **Sessão nova começa por [`docs/superpowers/ESTADO.md`](docs/superpowers/ESTADO.md)**: decisões do usuário, onde paramos e próximo passo.
   Atualize-o ao fim de cada fluxo e antes de encerrar a sessão.
1. **Escopo:** trabalhe só em `intercurso-ifrn-mobile` e `intercurso-ifrn-backend`. Não leia outras pastas de `C:\Coding\projects`.
2. **Não varra a árvore.** Use o mapa (seção 4) e `Grep` pelo símbolo; leia só o trecho com `offset`/`limit`.
3. **Nunca abra:** `package-lock.json`, `node_modules/`, `android/` (gerado), `google-services.json`, `GoogleService-Info.plist`, PNGs de `assets/`.
4. **Protótipo:** artifact `78b1d5d2-9e2d-4818-9486-5837d32d5b91` (claude.ai). Arquivos de ~1 MB: baixe uma vez
   (`read_file` com `paths`) e extraia **só a `<section id="tX|mX">` do fluxo** com script; não leia o HTML inteiro.
   Seções: `ds` (design system: cores, tipo, raios, medidas, componentes, escrita), `t1`…`t9` (aluno), `m1`…`m6`, `x1`, `x2`, `android`.
   **As telas são a fonte da verdade.** `ds` resume os tokens; se ele divergir das telas, valem as telas. Resumo: `project/Resumo do projeto - Intercurso App.md`;
   mapa tela → arquivo do backend: `project/github.md`.
5. **Reuse antes de criar:** procure em `components/ui`, `components/motion` e `features/*/components`.
6. **Busca ampla** ("onde isso é usado?") → subagente `Explore`, que devolve só a conclusão.

---

## 2. Regras do Design v2 (decididas pelo usuário)

1. **O protótipo é a fonte da verdade**, inclusive de regra de negócio. Front e back mudam para encaixar nele.
   Item marcado `+ BACK` no protótipo é implementado no backend no mesmo fluxo, com testes.
2. **Nada da UI antiga é reaproveitado** (telas, componentes, tema, toast, sheet). Infra fica: `services/`, `types/`,
   `utils/`, `hooks/`, `QueryClient.ts`, `providers/QueryProvider.tsx`, `plugins/`. A infra pode ser refatorada
   para ficar organizada **só quando for realmente necessário** para o fluxo em curso; registre o motivo no PR.
3. **Escala rigorosa:** valores do protótipo (px em 390×844) viram dp 1:1. Margem lateral 20, larguras flexíveis.
4. **Todo estado do storyboard é implementado:** carregando, principal, vazio, erro, bloqueio, variantes.
5. **Skeleton desde o início, um componente por tela** (`<tela>-skeleton.tsx`). Nunca spinner de página.
6. **Transformação:** o que foi tocado vira o destino (linha → partida, botão → sheet) e volta ao fechar.
   420 ms, `cubic-bezier(.2,.8,.2,1)`. Use `components/motion/morph`. Respeite "reduzir movimento".
7. **Nunca deixe o usuário sem resposta:** toque responde em < 100 ms, mutação otimista com "enviando",
   progresso em texto em operação longa, "Desfazer" por 5 s em vez de confirmar, segurar para o irreversível.
   Microrrespostas sutis são permitidas; desviar do protótipo, não.
8. **Trabalho por fluxos**, um por vez, na ordem do design (F0, 1–8, M5, M3, M4, M1, M2, M6, 9). Cada fluxo
   termina com teste no emulador `smallphone`, PR nos dois repos e revisão do usuário antes do próximo.

---

## 3. Regras duras

### Arquitetura e componentes
1. **Direção única:** `app/` → `features/` → `components/` → `theme/`. Dados: feature → `hooks/` → `services/` → `utils/http-client.ts`.
2. **`app/` é fino:** a rota só importa a tela de `features/<domínio>/screens/` e repassa params.
3. **`components/` não importa `hooks/`, `services/` nem `features/`.** Primitivo recebe props, não busca dado.
4. **Feature → feature só pelo `index.ts`** da outra. Peça sem domínio usada por 3+ features sobe para `components/ui`.
5. **Variantes por prop tipada** (`variant: 'primary' | 'secondary'`); compound (`Sheet.Header`) quando as partes variam,
   cada parte no seu arquivo e o arquivo do compound só junta as partes.
6. **Um componente por arquivo, sem exceção.** Nunca mais de uma função de renderização (que devolve JSX) no mesmo arquivo:
   subcomponente, peça interna ou helper de render (`const row = () => <…/>`) é outro componente e vai para outro arquivo.
   Callback inline de `map` ou de prop não conta. Kebab-case, export nomeado, `StyleSheet.create` no fim, ~200 linhas no máximo.
7. **Estilo só com tokens de `@/theme`** (sem hex, sem número mágico). Texto com `Text` de `components/ui`.

### Dados
8. **Tela não importa `services/*` nem `httpClient`.** `fetch()` cru proibido. Endpoint literal só no service (`BASE_PATH`).
9. **Query key sempre de `utils/query-keys.ts`.** Mutação invalida `queryKeys.<recurso>.all`.
10. **Dado de API = React Query**, nunca `useEffect` + `useState`.
11. **Campos do backend como vêm** (snake_case). Enum e rótulo de `types/enums.ts`.
12. **Erro ao usuário:** `friendlyErrorMessage(error, 'fallback')`, nunca `error.message` cru.

### Segurança e sessão
13. **Tokens só no SecureStore** (`utils/storage.ts`). Nenhum segredo ou host no código (`EXPO_PUBLIC_*` é público).
14. **Telas de gestão dentro do guard de gestão.** Esconder a aba não protege a rota.
15. **Permissão via `utils/permissions.ts`**, não `user.role ===` solto. Sessão nova/encerrada limpa o cache (`queryClient.clear()`).
16. **Não reordene os providers de `features/shell/components/root-shell.tsx`** (`AuthProvider` antes de quem usa `useAuth`).

### Código e processo
17. `any` proibido. Imports com `@/…`. 4 espaços, aspas simples.
18. UI e erros em pt-BR; identificadores, arquivos e commits em inglês.
19. **Sem comentários no código** (nem `//`, nem `/* */`, nem `{/* */}` no JSX, nem em arquivo gerado). O código se explica
    pelos nomes; o porquê vai na mensagem do commit, no PR ou nos docs (`docs/`, este arquivo).
20. Branch `feat/*`, `fix/*`, `refactor/*`, `chore/*`; PR por fluxo. Nunca commitar em `main`.
21. **Antes de entregar:** `npx tsc --noEmit`. Não há lint nem testes no mobile; relate o que rodou. Quem testa no emulador é o usuário: entregue a lista do que olhar.
22. Mudou rota, camada, auth, tema ou realtime: atualize este arquivo ou o design no mesmo commit.

---

## 4. Mapa

```text
app/                     rotas (expo-router), finas. _layout.tsx: fontes e `RootShell` (providers, splash, push em features/shell). +native-intent.ts: callback SUAP
                         (tabs)/_layout.tsx envolve as abas no SeasonGate. match/[id].tsx: partida (sem animação do router; quem anima é o morph)
features/<domínio>/      components/, screens/<tela>/ (tela + skeleton + seções), index.ts
                         season: portão da temporada, sem temporada, sem conexão, Início. match: linha, card ao vivo, Jogos, Partida (agendada, ao vivo, encerrada). shell: raiz do app, splash, push, barra de abas
                         auth: pedido de login sob demanda (sheet, `useRequireAuth`). profile: aba Você (sem conta, com conta, convite da temporada, Minha equipe, sair)
components/ui/           primitivos sem domínio (text, icon, button, hold-button, card, sheet, toast, skeleton, tab-bar…)
components/motion/       morph (container transform), presence…
theme/                   tokens (cor, tipo, espaço, raio, movimento, háptico)
hooks/                   useAuth useSeasons useModalities useTeams useBrackets useMatches useInProgressMatchActions useRealtime useUsers usePushNotificationsSetting
services/                auth season modality team bracket match user realtime notification (*.service.ts)
types/                   api auth enums user season modality modality-list team bracket match match-list realtime
utils/                   campus-calendar team-initials http-client storage query-keys permissions api-error-message sse-client team-invite team-gender-quota modality-gender campus-label campus-time remote-document
```

| Assunto | Arquivo |
| --- | --- |
| Refresh de token, toast de erro, `ApiError` | `utils/http-client.ts` (`setToastCallback`), `types/api.ts` |
| Mensagem amigável | `utils/api-error-message.ts` |
| Papéis | `utils/permissions.ts`, `types/enums.ts` (`UserRole`) |
| Convite de equipe | `utils/team-invite.ts` |
| Cota de gênero | `utils/team-gender-quota.ts`, `utils/modality-gender.ts` |
| Ações da partida ao vivo | `hooks/useInProgressMatchActions.ts` |
| SSE / realtime | `utils/sse-client.ts`, `hooks/useRealtime.ts` |
| Dia do campus (`DayKey`), "em 1h 20" | `utils/campus-calendar.ts` |
| Linha → partida (morph) | `features/match/match-morph.ts`, `hooks/use-open-match.tsx`, `hooks/use-close-match.ts` |
| Partida ao vivo (canal, gol, anulado, rede cheia) | `hooks/useRealtime.ts` (`useMatchLive`), `features/match/hooks/use-live-match.ts`, `features/match/live-timeline.ts` |
| Frase dos pênaltis | `features/match/penalty-tension.ts` |
| Ação que exige conta | `useRequireAuth()(reason, run, originId)` de `features/auth`; spinner no botão com `useLoginBusy(originId)`. Frases em `features/auth/login-reasons.ts` |
| Sessão expirada | `setSessionExpiredCallback` em `utils/http-client.ts` (só no 401 do `/auth/refresh`); nome lembrado em `lastUserName` (`utils/storage.ts`) |

---

## 5. Armadilhas

| Armadilha | O que acontece |
| --- | --- |
| Sem `EXPO_PUBLIC_API_URL` | Toda chamada rejeita com `MISSING_API_URL`. Copie `.env.example`, reinicie com `npx expo start -c` |
| Push no Expo Go | Não funciona; exige dev build (`npm run android`) |
| Rota `callback` | Interceptada em `+native-intent.ts`; não crie tela com esse nome |
| `httpClient.get` | Sempre `skipToast`; toast de sucesso só em não-GET |
| Multipart (PDF, foto) | Passa por XHR (`sendFormData`); não troque por `expo/fetch` |
| `queryKeys.matches.list` | Query infinita atualizada por `setQueriesData` em `useRealtime`; mudar o formato quebra o realtime |
| `queryKeys.matches.range` | Tudo sob `['matches','range']` tem que ser `MatchListItemResponse[]`: o realtime remenda como lista. Objeto único vai em `matches.next`/`matches.stats` |
| Id do morph | `matchMorphId(id, superfície)`: Início e Jogos ficam montados juntos; o mesmo id nas duas faz a animação sair da aba escondida |
| Navegação dinâmica | Fora dos tipos gerados: `router.push(\`/x/${id}\` as never)` |
| Pedido de login pendente | Fica só em memória no `LoginRequestProvider`. Se o app reiniciar durante o SUAP, a pessoa entra e fica no Início, sem concluir a ação |
| Erro do SUAP no app | O backend volta pelo deep link com `?erro=login_falhou` ou `state_invalido` (`AuthFailedError`). Cancelar vira `AuthCancelledError` e não mostra nada |
| Lance anulado | O backend apaga o evento; o riscado só existe na memória da tela (`useLiveMatch().annulled`). Reabrir a partida perde o histórico |
| Canal da partida | Só abre com a partida `IN_PROGRESS` (o backend devolve 409). 429 no ticket ou evento `error` `connection_limit` → estado `crowded`, consulta a cada 15 s |

Se uma instrução do usuário conflitar com uma regra daqui, aponte o conflito em uma frase e siga o usuário.
