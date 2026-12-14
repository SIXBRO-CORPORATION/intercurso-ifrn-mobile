# F1 Descoberta: plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Abrir o app, entender a temporada, ver o que rola hoje e achar qualquer jogo: splash → Início (por status da temporada) → Jogos → linha que vira a Partida.

**Architecture:** Telas em `features/season` (Início, abertura, sem temporada) e `features/match` (Jogos, Partida, peças de partida). Dados só via `hooks/` com chaves de `utils/query-keys.ts`. Linha → partida com `components/motion` (`MorphSource` + `useMorph().expand/collapse`), rota sem animação do router. Backend ganha `location` na partida (`+ BACK`) e o filtro `match_type` na lista pública.

**Tech Stack:** Expo SDK 57, expo-router, TanStack Query 5, Reanimated 4, Gesture Handler. Backend FastAPI + SQLAlchemy async + Alembic + pytest.

**Spec:** `docs/superpowers/specs/2026-12-14-design-v2-design.md` + seção `t1` do protótipo (fonte da verdade visual e de regra).

**Como ler o protótipo:** baixe `project/Intercurso App - Fluxos.dc.html` do artifact `78b1d5d2-9e2d-4818-9486-5837d32d5b91` (`read_file` com `paths`) e extraia só a `<section id="t1">` (estilos inline; troque `d="…"` longos por reticências). Cada task cita o artboard pelo título que aparece nele (ex.: "PRINCIPAL · Temporada em andamento"). Medidas, cores e textos saem dali, 1:1 em dp.

## Global Constraints

- Tudo de `AGENTS.md`, seções 2 e 3. Valores do protótipo em dp 1:1, margem lateral 20, só tokens de `@/theme`.
- Verde (`colors.live`) só em: ao vivo, relógio, ação principal da tela, linha "Agora". Sem conexão: nenhum verde.
- Campus no cabeçalho: **"Pau dos Ferros"** (o protótipo diz "Natal-Central"; decisão do usuário de 2026-12-14). Constante única `CAMPUS_NAME` em `features/season`.
- Datas sempre no fuso do campus (`utils/campus-time.ts`, −03:00). Data e "Hoje" vêm do aparelho e aparecem sem esperar rede.
- Skeleton por tela, pulso de 1,2 s (`Skeleton.Group`); nunca spinner de página. Puxar para atualizar mostra "Atualizado agora", sem spinner.
- Transformação linha → partida: 420 ms, `motion.easing.standard`; "reduzir movimento" → fade 150 ms (já no `MorphProvider`).
- Ações de fluxos futuros ("Me avise quando começar", "Inscrever minha equipe", "Compartilhar resultado", "Retrospectiva 2026") aparecem como no protótipo; o toque abre a aba Você (placeholder) até o fluxo dono existir. Registrar no PR.
- Backend: `uv run task check` verde; teste unitário espelhado com `@pytest.mark.unit`; migration Alembic para schema.
- Mobile: `npx tsc --noEmit` limpo em toda task; tasks de tela fecham também no emulador `smallphone`.

## Review Focus

1. **Tela estreita (`smallphone`, ~360 dp):** nomes longos ("Informática B", "Eletrotécnica") cortam com reticências na linha de jogo e no card ao vivo; faixa de dias não estoura. Checado nas Tasks 6 e 8.
2. **Partida com `team2`/`team1` nulo:** linha mostra "A definir" e a Partida mostra o lugar tracejado, sem elencos; nada quebra por `null`. Checado nas Tasks 5 e 7.
3. **Sem rede na primeira abertura vs. com cache:** sem cache → tela "Sem conexão" com retentativa a cada 5 s que segue sozinha para o Início; com cache → faixa "Sem conexão · dados das HH:MM", placar "Pausado" e nada verde. Checado na Task 4.
4. **Voltar (gesto/botão do Android) na Partida:** encolhe para a mesma linha, inclusive se a lista rolou ou o dia mudou (cai no fade se a linha não existir mais). Checado na Task 7.
5. **Temporada sem jogos em lugar nenhum à frente:** "próximo dia com jogos" não acha nada → o Início mostra "Dia de descanso" sem o bloco do próximo dia, e o vazio de Jogos troca o "Ir para…" por nada (só o título). Checado nas Tasks 6 e 8.

---

## Backend (`../intercurso-ifrn-backend`, branch `feat/v2-f1-discovery` saindo de `main`)

### Task 1: Local da partida (`+ BACK`)

**Files:**
- Modify: `domain/match/match.py` (campo `location: str = None`), entidade e mapper de `persistence/` da partida, `web/models/request/match/match_update_request.py`, `business/bracket/update_match_adapter.py`, `web/models/response/match/match_list_response.py` (`MatchListItemResponse`), `web/models/response/match/match_management_response.py` (herdado pela pública), mapper de `web/` que monta as duas respostas
- Create: `alembic/versions/<rev>_v19.py` (coluna `location VARCHAR(60) NULL` em `match`)
- Test: `tests/unit/business/bracket/test_update_match_adapter.py`, teste do mapper de resposta onde já houver

**Interfaces:**
- Produces: `location: Optional[str]` em `MatchListItemResponse` e `MatchPublicResponse`; `PATCH` de partida (rota atual de `bracket_controller.update_match`) aceita `location: Optional[str]` (máx. 60).

- [ ] **Step 1: Testes que falham** em `test_update_match_adapter.py`:
  `test_sets_location` (contexto com `location="Ginásio"` → partida salva com `location == "Ginásio"`),
  `test_blank_location_clears_it` (`"   "` → `None`),
  `test_location_longer_than_60_is_rejected` (`"x"*61` → `BusinessException` com mensagem "O local da partida tem no máximo 60 caracteres").
- [ ] **Step 2:** `uv run pytest tests/unit/business/bracket/test_update_match_adapter.py -k location` → FAIL.
- [ ] **Step 3:** Implementar campo, coluna, migration, request, adapter (trim; vazio vira `None`; `audit_logger.log` já existente cobre a mudança) e respostas.
- [ ] **Step 4:** Teste do mapper: `to_list_response` e a resposta pública levam `location`. `uv run task check` → verde.
- [ ] **Step 5:** Atualizar a doc da rota/partida em `docs/` que descreve o modelo. Commit `feat(match): add match location`.

### Task 2: Filtro `match_type` na lista pública

**Files:** Modify `web/controllers/match_live_controller.py` (`list_matches`), `business/match/list_public_matches_adapter.py`, porta e adapter do repositório (`search_by_season`). Test: `tests/unit/business/match/test_list_public_matches_adapter.py`.

**Interfaces:** Produces `GET /api/match/?season_id&match_type=FINAL&status=FINISHED`.

- [ ] **Step 1:** Teste `test_passes_match_type_to_repository`: contexto com `match_type=MatchType.FINAL` → `search_by_season` chamado com `match_type=MatchType.FINAL`. Rodar → FAIL.
- [ ] **Step 2:** Adicionar o parâmetro (`MatchType | None = None`) no controller, no adapter e em `search_by_season` (filtro `MatchEntity.match_type == match_type.value`). Ajustar as chamadas existentes do repositório.
- [ ] **Step 3:** `uv run task check` → verde. Commit `feat(match): filter public match list by type`.

---

## Mobile (branch `feat/v2-f1-discovery`, já criada a partir de `refactor/design-v2`)

### Task 3: Dados e utilitários do fluxo

**Files:**
- Modify: `types/match-list.ts` (`location?: string | null` no item; `matchType?: MatchType` em `MatchListFilters`), `types/match.ts` (`location?: string | null` em `MatchManagementResponse`), `services/match.service.ts` (envia `match_type`), `utils/query-keys.ts`, `hooks/useMatches.ts`, `hooks/useRealtime.ts`
- Create: `utils/campus-calendar.ts`, `utils/team-initials.ts`

**Interfaces — Produces:**
- `queryKeys.matches.range(filters: MatchListFilters)` → `['matches', 'range', filters]` (lista simples, não infinita).
- `useMatchesInRange(filters: MatchListFilters, enabled = true)`: `useQuery` com `size=100`, retorna `MatchListItemResponse[]` em ordem do servidor (cronológica).
- `useNextMatch(seasonId: string | undefined, after: string, modalityId?: string)`: primeiro jogo com `scheduled_date >= after`, `size=1`; `null` se não houver.
- `useSeasonFinals(seasonId: string | undefined)`: `matchType: 'FINAL'`, `status: 'FINISHED'`.
- `useRealtime.applyMatchToLists` passa a atualizar também as queries `['matches','range']` (formato array), sem mudar o das infinitas.
- `utils/campus-calendar.ts`: `campusDayKey(iso: string): string` (`YYYY-MM-DD` no campus), `campusToday(now?: Date): string`, `addDays(dayKey: string, delta: number): string`, `dayRange(dayKey: string): { dateFrom: string; dateTo: string }`, `weekdayShort(dayKey): string` ("QUI"), `formatLongDay(dayKey): string` ("Sábado, 12 de dezembro"), `formatShortDay(dayKey): string` ("Segunda, 14 dez"), `startsIn(iso: string, now?: Date): string` ("em 1h 20", "em 35 min", "começa já" nos últimos 5 min), `daysLeft(iso: string, now?: Date): number`.
- `utils/team-initials.ts`: `teamInitials(name: string): string` ("Informática A" → "IA", "Química" → "QU", "Edificações" → "ED").

- [ ] **Step 1:** Tipos, service, query keys e hooks acima. A chave `range` fica fora de `matches.lists()` para não cair no `setQueriesData` das infinitas.
- [ ] **Step 2:** Utilitários puros, com os exemplos acima como comentário de contrato só onde o nome não basta.
- [ ] **Step 3:** `npx tsc --noEmit` → limpo. Commit `feat: discovery data hooks and calendar utils`.

### Task 4: Abertura, splash e portão da temporada

Artboards: "PRINCIPAL · Splash", "ERRO · Sem conexão na primeira abertura", "VAZIO · Nenhuma temporada ativa (404)", "SKELETON · Primeiro carregamento".

**Files:**
- Modify: `app.json` (splash `backgroundColor` `#0E100F`, imagem do logo branco), `app/(tabs)/_layout.tsx` (envolve as abas no portão), `app/_layout.tsx` (monta o overlay do splash; não reordenar providers)
- Create: `features/season/components/season-gate.tsx`, `features/season/screens/no-season/no-season-screen.tsx`, `features/season/screens/offline/offline-screen.tsx`, `features/shell/components/splash-overlay.tsx`, `features/season/index.ts`, `utils/api-error-message.ts` (+ `isNetworkError(error: unknown): boolean`, se ainda não houver)

**Interfaces:**
- Produces: `<SeasonGate>{children}</SeasonGate>`: `useActiveSeason()`; 404 ou `DRAFT` → `NoSeasonScreen` (sem abas); erro de rede sem dado em cache → `OfflineScreen`; senão `children` (abas). Carregando → `children` (cada tela tem skeleton).
- Produces: `MorphSource id="home-logo"` no cabeçalho do Início (Task 5) é o alvo do splash.
- `OfflineScreen`: "Sem conexão", "Confira o Wi-Fi ou os dados móveis.", botão "Tentar de novo", legenda "Tentando sozinho em N s" com contagem 5→0 e `refetch` automático; quando volta, o portão troca sozinho.
- `SplashOverlay`: logo no centro sobre `colors.bg`; quando a primeira tela monta, mede `home-logo` e encolhe até ele, depois some. Total ≤ 600 ms; sem alvo (outra aba, sem temporada) → fade de 150 ms.

- [ ] **Step 1:** Portão, duas telas de estado e `isNetworkError`. tsc limpo.
- [ ] **Step 2:** Overlay do splash e `app.json`. Dev build novo (`npx expo run:android --device Small_Phone`).
- [ ] **Step 3:** Emulador: abrir com backend parado (tela offline, contagem, volta sozinho ao subir o backend); sem temporada ativa (404); splash encolhendo até o cabeçalho. Print de cada um.
- [ ] **Step 4:** Commit `feat: opening, splash and season gate`. Remover a pendência "Splash verde" do `ESTADO.md`.

### Task 5: Peças de partida reutilizadas

Artboards: "Temporada em andamento" (card ao vivo, linhas de Próximos), "Dia com jogos, agora no meio" (linhas, linha AGORA), "Sem conexão, com dados em cache" (Pausado).

**Files:** Create em `features/match/components/`: `team-mark.tsx`, `match-row.tsx`, `now-divider.tsx`, `live-match-card.tsx`, `offline-banner.tsx`, `match-morph.ts`; `features/match/index.ts`.

**Interfaces — Produces:**
- `TeamMark({ name: string | null; size?: number; dimmed?: boolean })`: iniciais de `teamInitials`; `null` → "?" com borda tracejada.
- `MatchRow({ match: MatchListItemResponse; layout: 'home' | 'games'; onPress: (match) => void })`: altura `sizes.row` (64); coluna da esquerda = hora (`formatCampusTime`), relógio em verde (`formatMatchClock` em minutos, ex. "14'") se `IN_PROGRESS`, "Fim" se `FINISHED`; times empilhados, "A definir" para nulo; placar à direita quando não `SCHEDULED`, perdedor em `textMuted`; legenda "Futsal, Grupo A" (`modality_name`, `group_name`) e local quando houver. Envolto em `MorphSource id={matchMorphId(match.match_id)}`. Nomes com `numberOfLines={1}`.
- `NowDivider()`: rótulo "AGORA" verde com linha.
- `LiveMatchCard({ match; offline: boolean; onPress })`: card do Início; placar com tique de 180 ms ao subir (Reanimated) e brilho verde de 1 s no card; `offline` → rótulo "Pausado", sem verde.
- `OfflineBanner({ updatedAt: number | null; reconnected: boolean })`: "Sem conexão · dados das HH:MM" (ícone `wifi_off`); `reconnected` → "Atualizado agora" por 2 s e some.
- `matchMorphId(matchId: string): string` e `openMatch(match, morph)` em `match-morph.ts`: `expand(id, { onExpanded: () => router.push(`/match/${id}`), renderPreview })` com o topo da Partida montado a partir da linha.

- [ ] **Step 1:** Componentes acima, um por arquivo, ≤ 200 linhas, só tokens.
- [ ] **Step 2:** tsc limpo. Conferência visual na Task 6/7 (a peça não tem tela própria). Commit `feat: match row, live card and offline banner`.

### Task 6: Início

Artboards: "SKELETON · Primeiro carregamento", "Temporada em andamento", "VAZIO · Sem jogos hoje", "ERRO · Sem conexão, com dados em cache", "TEMPORADA · Inscrições abertas", "TEMPORADA · Temporada encerrada".

**Files:**
- Create em `features/season/screens/home/`: `home-screen.tsx`, `home-skeleton.tsx`, `home-header.tsx` (logo como `MorphSource id="home-logo"`, "Intercurso 2026", `CAMPUS_NAME`, botão `person` → aba Você), `today-section.tsx` (Hoje + data longa + "(N jogos)", Ao vivo, Próximos, "Ver agenda" → aba Jogos), `rest-day-section.tsx` ("Dia de descanso", "Os jogos voltam amanhã." ou o dia certo, bloco do próximo dia com 2 primeiras linhas e "Ver todos de <dia>" → Jogos naquele dia), `registration-section.tsx` (prazo com barra de progresso de `registration_start_date` a `registration_end_date`, "faltam N dias", CTA "Inscrever minha equipe", "Ler o regulamento" via `resolveDocumentUrl`, lista de modalidades "5 a 10 atletas" / "6 a 12, misto"; `REGISTRATION_CLOSED` → mesmo layout sem CTA e "Chaveamento em preparação"), `finished-section.tsx` ("Fim de temporada", "N jogos em N semanas", Campeões a partir de `useSeasonFinals`: "3 x 1 na final", vôlei "2 sets a 1", card "Retrospectiva 2026")
- Modify: `app/(tabs)/home/index.tsx` (só importa a tela)

**Interfaces:**
- Consumes: `useActiveSeason`, `useMatchesInRange` (dia de hoje), `useNextMatch`, `useSeasonFinals`, `useModalities`, `useSeasonLive(season_id)` só com `IN_PROGRESS`; peças da Task 5; `campus-calendar`.
- Rota Jogos com dia: `router.navigate({ pathname: '/games', params: { day: 'YYYY-MM-DD' } })`.

- [ ] **Step 1:** Skeleton (cabeçalho, "Hoje" e data reais; resto em `Skeleton.*` com a geometria do artboard).
- [ ] **Step 2:** Tela e seções por status. Puxar para atualizar com "Atualizado agora". Contagem "faltam N dias" e "N jogos em N semanas" vindas dos dados (semanas = do primeiro jogo ao `finished_at`, arredondado para cima).
- [ ] **Step 3:** tsc limpo. Emulador com seeds do backend: cada artboard acima, lado a lado com o protótipo; gol via SSE (tique + brilho); backend parado com cache (faixa, Pausado, sem verde) e volta ("Atualizado agora" 2 s).
- [ ] **Step 4:** Commit `feat: home screen by season status`.

### Task 7: Partida

Artboards: "SKELETON · Durante a transição", "PROTÓTIPO · Toque em qualquer partida", "PRINCIPAL · Agendada", "VARIANTE · Adversário a definir", "VARIANTE · Encerrada", "VARIANTE · Em andamento".

**Files:**
- Create em `features/match/screens/match/`: `match-screen.tsx`, `match-skeleton.tsx` (só local, formato e elencos), `match-hero.tsx` (fase "Handebol, Grupo A", dois `TeamMark` + nomes, centro = hora / placar "0 x 1" / "?" do lado nulo, sublinha "Hoje, em 1h 20" via `startsIn` ou "Encerrada"), `match-facts.tsx` (`location_on` local, `timer` "2 tempos de 20 min" de `modality_configuration`, ou `hourglass_top` "Adversário sai da fase de grupos"), `rosters-section.tsx` (abas por equipe, "C" para capitã/capitão, sem matrícula; some com time nulo), `goals-section.tsx` (Lances: gols da `timeline` com minuto, jogador e equipe; vazio → "Sem gols")
- Create: `app/match/[id].tsx` (rota fina; `Stack.Screen` com `animation: 'none'`)

**Interfaces:**
- Consumes: `useMatchDetails(id)`, `matchMorphId`, `useMorph().collapse`.
- Voltar (botão `chevron_left` e voltar do Android via `BackHandler`/`beforeRemove`) → `collapse(matchMorphId(id), router.back)`.
- `ios_share` e "Compartilhar resultado" → `Share.share` com texto do jogo (card de story fica no Fluxo 9). "Me avise quando começar" → aba Você (Global Constraints).
- `IN_PROGRESS` neste fluxo: mesmo layout de Encerrada com placar e relógio verdes; a tela ao vivo completa é do Fluxo 2.
- Vencedor em `text`, perdedor em `textMuted`; sem troféu nem cor.

- [ ] **Step 1:** Rota, skeleton e herói montado com o que veio da linha (o topo nunca carrega).
- [ ] **Step 2:** Variantes Agendada, A definir, Encerrada, Em andamento.
- [ ] **Step 3:** tsc limpo. Emulador: toque numa linha do Início e de Jogos → cresce até a Partida; voltar encolhe para a mesma linha; "reduzir movimento" ligado → fade. Cada variante comparada ao artboard.
- [ ] **Step 4:** Commit `feat: match screen with row morph`.

### Task 8: Jogos

Artboards: "SKELETON · Lista do dia", "Dia com jogos, agora no meio", "VAZIO · Dia sem jogos", "VAZIO · Filtro sem resultado".

**Files:**
- Create em `features/match/screens/games/`: `games-screen.tsx`, `games-skeleton.tsx` (só a lista; faixa e chips são reais), `day-strip.tsx` (dia da semana curto + número, "HOJE", pontinho = tem jogo, dia sem jogo apagado mas tocável; rolagem horizontal por semana), `modality-chips.tsx` ("Todas" + modalidades da temporada), `games-list.tsx` (linhas `layout="games"` com `NowDivider` antes do primeiro jogo ainda não encerrado; abre já rolada até "Agora" no dia de hoje), `games-empty.tsx` ("Nenhum jogo no domingo" + "O próximo é segunda, às 08:00." + "Ir para segunda"; com filtro: "Nenhum jogo de Handebol na segunda", "O próximo é quarta, 16, às 14:00.", "Ver todas" e "Ir para quarta")
- Modify: `app/(tabs)/games/index.tsx`

**Interfaces:**
- Consumes: `useMatchesInRange` com a semana visível (pontinhos e lista do dia vêm da mesma query, filtrada no aparelho por `campusDayKey`), `useNextMatch(seasonId, fimDoDia, modalityId)`, `useModalities(seasonId)`, param opcional `day`.
- Estado de tela: `selectedDay` (padrão hoje ou `day`), `modalityId` lembrado entre dias. Trocar de dia refaz só o skeleton da lista. Arrastar a lista para o lado troca de dia (`Gesture.Pan` com `activeOffsetX`, sem atrapalhar a rolagem vertical).

- [ ] **Step 1:** Faixa, chips e skeleton da lista.
- [ ] **Step 2:** Lista com "Agora" e rolagem inicial; vazios com o próximo dia concreto.
- [ ] **Step 3:** tsc limpo. Emulador: cada artboard; trocar dia por toque e por arrasto; filtro mantido ao trocar de dia; tela estreita sem estouro.
- [ ] **Step 4:** Commit `feat: games screen`.

### Task 9: Fechamento do fluxo

- [ ] **Step 1:** `npx tsc --noEmit` limpo; passada completa no `smallphone` por todos os artboards de `t1`, com prints no scratchpad.
- [ ] **Step 2:** Revisão da branch inteira por um revisor novo (mobile + backend); uma rodada de correções.
- [ ] **Step 3:** Atualizar `AGENTS.md` (mapa: `features/season`, `features/match`, rota `app/match/[id]`) e `ESTADO.md` (onde paramos, pendências, próximo: Fluxo 2).
- [ ] **Step 4:** PR no backend (`feat/v2-f1-discovery` → `main`) e no mobile (`feat/v2-f1-discovery` → `refactor/design-v2`), registrando: CTAs de fluxos futuros levando à aba Você, `IN_PROGRESS` provisório, campus Pau dos Ferros.
