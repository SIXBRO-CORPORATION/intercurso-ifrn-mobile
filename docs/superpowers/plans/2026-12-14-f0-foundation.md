# F0 Fundação — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Apagar a UI antiga e entregar a base do Design v2: tokens, fontes, ícones, primitivos, skeleton, toast/desfazer, segurar-para-confirmar, sheet que nasce da origem, `Morph` e o shell com as duas barras de abas, com placeholders nas rotas.

**Architecture:** `app/` fino → `features/` → `components/{ui,motion}` → `theme/`. Infra (`services`, `types`, `utils`, `hooks`, `QueryClient`, `providers/QueryProvider`) fica. Movimento com Reanimated 4 + Gesture Handler. Ícones como SVG gerados de `@material-symbols/svg-400`.

**Tech Stack:** Expo SDK 57, expo-router, RN 0.86, Reanimated 4.5, Gesture Handler 2.32, react-native-svg, Figtree, expo-haptics.

**Spec:** `docs/superpowers/specs/2026-12-14-design-v2-design.md`

## Global Constraints

- Valores do protótipo em dp 1:1; margem lateral 20; nada escalado proporcionalmente.
- Cores só de `theme/colors.ts`; verde `#34d27b` só para "agora"/ação principal; amarelo `#f5c84b` só modo monitor; vermelho `#ff453a` só cartão vermelho/erro crítico.
- Figtree 600/700/800; mínimo 12 px fora da aba (10).
- Transição padrão 420 ms `cubic-bezier(.2,.8,.2,1)`; "reduzir movimento" → fade 150 ms.
- Alvo mínimo 44 dp (56 na mesa do monitor). Toque responde < 100 ms (escala 0.97).
- 4 espaços, aspas simples, export nomeado, kebab-case, imports `@/…`, pt-BR na UI.
- Mobile não tem testes automatizados: cada task fecha com `npx tsc --noEmit` limpo; tasks visuais também com checagem no emulador `smallphone`.

## Review Focus

1. **Tela estreita (smallphone < 390 dp):** nada estoura horizontalmente; carrossel e textos longos cortam com reticências. Checado na Task 9.
2. **Voltar do Android com sheet aberto:** fecha o sheet, não a tela. Checado na Task 7.
3. **Dois toasts seguidos / desfazer depois de sair da tela:** o segundo substitui o primeiro; o `onUndo` do primeiro não roda depois de expirar. Checado na Task 6.
4. **Soltar o segurar antes do fim:** a barra volta animada e nada acontece; só completa uma vez. Checado na Task 6.
5. **Visitante abrindo rota de monitor por deep link:** o guard mostra estado de bloqueio, nunca a tela. Checado na Task 8.

---

### Task 1: Remover a UI antiga e ajustar dependências

**Files:**
- Delete: `app/(tabs)/**`, `app/welcome.tsx`, `app/+not-found.tsx`, `components/**`, `theme/**`
- Create: `utils/match-events.ts` (recebe `eventDeletionPreview` e o que ele usar de `components/match/match-helpers.ts`, sem React)
- Modify: `hooks/useInProgressMatchActions.ts` (importa de `@/utils/match-events`; troca `BottomSheetHandle` por tipo local `type SheetControls = { present: () => void; dismiss: () => void }`), `package.json`

**Interfaces:**
- Produces: `eventDeletionPreview` em `@/utils/match-events` com a mesma assinatura de hoje.

- [ ] **Step 1:** Mover a lógica pura de `components/match/match-helpers.ts` usada por hooks para `utils/match-events.ts`; descartar o que for só visual.
- [ ] **Step 2:** Apagar as pastas/arquivos listados.
- [ ] **Step 3:** `npm uninstall @expo-google-fonts/poppins lucide-react-native @gorhom/bottom-sheet react-native-toast-message` (e `expo-linear-gradient` se nenhum arquivo restante usar).
- [ ] **Step 4:** `npx expo install @expo-google-fonts/figtree expo-haptics` e `npm i -D @material-symbols/svg-400`.
- [ ] **Step 5:** `npx tsc --noEmit` — esperado: só erros em `app/_layout.tsx` e `providers/ToastProvider.tsx` (resolvidos nas Tasks 6 e 8). Nenhum erro em `hooks/`, `services/`, `utils/`.
- [ ] **Step 6:** Commit `refactor: remove legacy ui`.

### Task 2: Tokens do tema

**Files:** Create `theme/colors.ts`, `theme/typography.ts`, `theme/spacing.ts`, `theme/radius.ts`, `theme/sizes.ts`, `theme/motion.ts`, `theme/haptics.ts`, `theme/navigation.ts`, `theme/index.ts`

**Interfaces — Produces:**
- `colors`: `bg #0e100f`, `surface #171a18`, `surfaceAlt #1c1f1d`, `field #202421`, `raised #262a27`, `raisedAlt #2a2e2b`, `toast #2a2e2b`, `sheet #1c1f1d`, `skeleton #1c1f1d`, `border #1f2321`, `divider #1c201e`, `handle #3a3f3c`, `text #f3f5f4`, `textSoft #c9cfcb`, `textMuted #a9b0ac`, `textFaint #7d8580`, `textDisabled #4a514d`, `live #34d27b`, `onLive #04140a`, `liveDim #2a3a31`, `monitor #f5c84b`, `monitorDim #2b2418`, `danger #ff453a`, `onLight #0e100f`, `scrim rgba(0,0,0,.55)`, `tabBar rgba(14,16,15,.94)`.
- `fonts` (mapa para `useFonts`: `Figtree_600SemiBold`, `Figtree_700Bold`, `Figtree_800ExtraBold`), `textStyles` com variantes `title` 28/34·800·−0.02em, `section` 17/22·700, `body` 15/20·600, `bodyStrong` 15/20·700, `subtitle` 13/18·600, `caption` 12/16·600, `label` 13·700·+0.06em caixa alta, `tab` 10·600, `button` 15·700, `score` 64·800 tabular; tipo `TextVariant`.
- `spacing` (2,4,6,8,10,12,14,16,20,24,32 como `s2…s32` + `screen: 20`), `radius` (4,12,14,16,18,20,24,28,40 + `pill: 999`), `sizes` (`hit 44`, `hitMonitor 56`, `button 50`, `buttonSecondary 48`, `row 64`, `tabBar 84`, `tabIcon 26`, `avatar 40`, `handle {w:36,h:5}`).
- `motion`: `duration {fast 150, base 250, morph 420}`, `easing.standard = Easing.bezier(.2,.8,.2,1)`, `easing.spring = Easing.bezier(.34,1.56,.64,1)`, `pressScale 0.97`, `undoMs 5000`, `holdMs 1200`, `morphPhases {sourceOut .35, contentIn .6, contentDelay .3, contentRise 12}`.
- `haptics`: `press()`, `success()`, `warning()`, `holdComplete()` sobre `expo-haptics`.
- `navigationTheme` dark com `colors.bg`.

- [ ] **Step 1:** Criar os arquivos com os valores acima.
- [ ] **Step 2:** `npx tsc --noEmit` sem erro novo em `theme/`.
- [ ] **Step 3:** Commit `feat: design v2 tokens`.

### Task 3: Ícones Material Symbols Rounded

**Files:** Create `scripts/generate-icons.mjs`, `scripts/icons.json` (lista de nomes), `components/ui/icon/icon-paths.ts` (gerado), `components/ui/icon/icon.tsx`

**Interfaces — Produces:** `Icon({ name: IconName; size?: number = 24; color?: string = colors.text; filled?: boolean = false })`; `type IconName` (união literal gerada).

- [ ] **Step 1:** `scripts/icons.json` com os 111 nomes usados no protótipo.
- [ ] **Step 2:** Script lê `node_modules/@material-symbols/svg-400/rounded/<name>.svg` e `<name>-fill.svg`, extrai `d` dos `<path>` e escreve `icon-paths.ts` (`{ outline: string; fill: string }` por nome, viewBox `0 -960 960 960`). Script falha listando nomes inexistentes.
- [ ] **Step 3:** `node scripts/generate-icons.mjs` — esperado: "111 icons written".
- [ ] **Step 4:** `icon.tsx` com `react-native-svg`, `accessible={false}`.
- [ ] **Step 5:** tsc limpo em `components/ui/icon`; commit `feat: material symbols icons`.

### Task 4: Primitivos de UI

**Files (components/ui/):** `text.tsx`, `pressable.tsx`, `button.tsx`, `icon-button.tsx`, `card.tsx`, `badge.tsx`, `avatar.tsx`, `divider.tsx`, `list-row.tsx`, `notice.tsx`, `empty-state.tsx`, `chip.tsx`, `progress-bar.tsx`, `index.ts`

**Interfaces — Produces:**
- `Text({ variant?: TextVariant = 'body'; color?: ColorToken; numberOfLines?; tabular?: boolean; children })`.
- `Pressable({ onPress; haptic?: 'press' | 'none'; scale?: boolean = true; hitSlop; disabled; accessibilityLabel; children })` — escala `motion.pressScale` no UI thread, garante área ≥ `sizes.hit`.
- `Button({ label; onPress; variant?: 'primary' | 'live' | 'secondary' | 'monitor' = 'primary'; icon?: IconName; pending?: boolean; pendingLabel?: string; size?: 'md' | 'lg' })` — primary: fundo `text`, texto `onLight`, h50 r25 ·700; live: `live`/`onLive`; secondary: `field`/`text`, h48 ·600; `pending` mantém largura e troca o rótulo por `pendingLabel`.
- `IconButton({ icon; onPress; accessibilityLabel; tone?: 'default' | 'raised' })` 36×36 r18 (alvo 44).
- `Card({ children; onPress?; padding?: 'none' | 'md' })` fundo `surface` r16.
- `Badge({ label; tone?: 'neutral' | 'live' | 'monitor' | 'danger' })` neutro `field`/`textSoft`, r4, 11·700.
- `Avatar({ initials; size?: 40; tone? })` círculo `raised`, 13·800.
- `ListRow({ icon?; title; subtitle?; trailing?: ReactNode | 'chevron'; onPress? })` padding 14×16, ícone 22 em coluna 40.
- `Notice({ tone: 'warning' | 'danger' | 'info'; title; message?; action?: { label; onPress } })` card neutro `surface`, cor só no ícone e no rótulo.
- `EmptyState({ icon; title; message?; action? })`.
- `Chip({ label; selected; onPress })`, `ProgressBar({ value: 0..1; tone? })` (anima a largura).

- [ ] **Step 1:** Implementar cada arquivo; `index.ts` reexporta.
- [ ] **Step 2:** tsc limpo; commit `feat: ui primitives`.

### Task 5: Skeleton

**Files:** Create `components/ui/skeleton.tsx`

**Interfaces — Produces:** `Skeleton.Group({ children })` (um único pulso compartilhado: opacidade 1 → 0.55 → 1, 1200 ms, em loop; parado com reduzir movimento), `Skeleton.Bar({ width; height = 12 })` (fundo `skeleton`, raio = altura/2), `Skeleton.Block({ width?; height; radius = 16 })` (fundo `surface`), `Skeleton.Circle({ size })`. Fora de um `Group`, renderiza estático.

- [ ] **Step 1:** Implementar com contexto + `useSharedValue` único no `Group`.
- [ ] **Step 2:** tsc; commit `feat: skeleton primitives`.

### Task 6: Toast, desfazer e segurar-para-confirmar

**Files:** Create `components/ui/toast.tsx`, `components/ui/hold-button.tsx`; Rewrite `providers/ToastProvider.tsx`

**Interfaces:**
- Produces: `useToast()` com `success(msg)`, `error(msg)`, `info(msg)` (mesma API usada hoje pelos hooks) + `undo({ message; onUndo: () => void; onCommit?: () => void })`. Toast: r24, fundo `toast`, h64, padding 0 12 0 18, sombra, entra de baixo acima da barra de abas; undo tem botão "Desfazer" (pill `text`/`onLight` h40 ·800) e barra de 5 s. Novo toast substitui o atual; o substituído chama `onCommit`. `onUndo` só roda se tocado antes de expirar.
- Produces: `HoldButton({ label; icon?; onConfirm; holdMs = motion.holdMs; tone?: 'default' | 'live' | 'danger' })` h72 r36 fundo `field`, preenchimento da esquerda para a direita enquanto segura, háptico leve ao começar e `holdComplete` ao terminar; soltar antes volta a barra em 250 ms; dispara uma vez.
- Consumes: `setToastCallback` de `utils/http-client.ts` (erros de API viram `error`).

- [ ] **Step 1:** Implementar `toast.tsx` (visual) e o provider (fila de 1, timer, `onCommit`).
- [ ] **Step 2:** Implementar `hold-button.tsx` com `Gesture.LongPress`/`Pan` + `withTiming` no UI thread, `runOnJS(onConfirm)` só ao completar.
- [ ] **Step 3:** tsc limpo em `hooks/usePushNotificationsSetting.ts` e `hooks/useInProgressMatchActions.ts`; commit `feat: toast, undo and hold button`.

### Task 7: Morph e Sheet

**Files:** Create `components/motion/morph-provider.tsx`, `components/motion/morph-source.tsx`, `components/motion/use-reduced-motion.ts`, `components/ui/sheet.tsx`

**Interfaces — Produces:**
- `MorphProvider` (na raiz, acima do navigator): camada absoluta que desenha a transformação.
- `MorphSource({ id: string; children; style? })` registra o retângulo da origem (`measureInWindow` ao tocar); `useMorph()` → `{ expand(id, target: 'screen' | SheetFrame, onExpanded: () => void), collapse(id, onCollapsed?) }`. Fases de `motion.morphPhases`: retângulo anima `top/left/width/height/borderRadius/background` de origem → destino em 420 ms; conteúdo de origem some em 35%; destino entra em 60% com atraso de 30% subindo 12. Se a origem não estiver mais montada ao fechar, encolhe com fade para o centro.
- `Sheet({ visible; onClose; originId?: string; children })` + `Sheet.Header({ eyebrow?; eyebrowTone?: 'monitor' | 'muted'; title; subtitle? })`, `Sheet.Body`, `Sheet.Actions`. Frame: left/right/bottom 8, r40, fundo `sheet`, padding 10 20 24, alça 36×5 `handle`; scrim `scrim`. Com `originId` nasce da origem via `useMorph`; sem, sobe de baixo. Arrastar para baixo > 120 dp ou velocidade fecha; `BackHandler` do Android fecha o sheet.
- `useReducedMotion()` → boolean (`AccessibilityInfo`).

- [ ] **Step 1:** Implementar provider, source, hook e reduzir movimento.
- [ ] **Step 2:** Implementar `sheet.tsx` sobre o Morph.
- [ ] **Step 3:** tsc; commit `feat: morph transitions and sheet`.

### Task 8: Shell, abas e guard

**Files:**
- Rewrite: `app/_layout.tsx` (fontes Figtree, `MorphProvider` dentro do `GestureHandlerRootView`, novo `ToastProvider`; sem `BottomSheetModalProvider`; sem o gate de `welcome`, porque a leitura é pública — o Fluxo 1 cria a Abertura)
- Create: `components/ui/tab-bar.tsx`, `components/ui/screen.tsx`, `components/ui/header.tsx`
- Create: `features/shell/screens/coming-soon/coming-soon-screen.tsx`, `features/shell/index.ts`
- Create: `features/management/components/management-guard.tsx`, `features/management/index.ts`
- Create rotas: `app/(tabs)/_layout.tsx`; aluno `app/(tabs)/(home)/index.tsx`, `(games)/index.tsx`, `(table)/index.tsx`, `(you)/index.tsx`; monitor `app/(tabs)/(today)/index.tsx`, `(registrations)/index.tsx`, `(brackets)/index.tsx`, `(season)/index.tsx`; `app/+not-found.tsx`

**Interfaces:**
- `TabBar({ state, descriptors, navigation })` (prop `tabBar` do `Tabs`): h84 + inset inferior, fundo `tabBar`, borda superior `border`, 4 colunas, ícone 26 (`filled` no ativo), rótulo `tab`, ativo `text`, inativo `textFaint`, háptico `press`.
- Abas do aluno: Início `home`, Jogos `calendar_month`, Tabela `leaderboard`, Você `person`. Abas do monitor (`isMonitorOrAbove(user)`): Hoje `sports_score`, Inscrições `fact_check`, Chaves `account_tree`, Temporada `event_note`. As do outro grupo ficam com `href: null`.
- `Screen({ children; scroll?: boolean; tabBarInset?: boolean })` fundo `bg`, safe area. `Header({ title; subtitle?; back?: boolean; trailing? })`: título 28·800 à esquerda; com `back`, seta `arrow_back` (Android) / `chevron_left` (iOS) à esquerda.
- `ManagementGuard({ children })`: sem permissão → `EmptyState` de bloqueio com ação "Voltar ao início".
- `ComingSoonScreen({ title })`: `Header` + `EmptyState` "Em construção".

- [ ] **Step 1:** Componentes `tab-bar`, `screen`, `header`.
- [ ] **Step 2:** Guard e placeholder; rotas finas usando-os (rotas do monitor dentro do guard).
- [ ] **Step 3:** Reescrever `app/_layout.tsx` mantendo push listener e `SplashGate`.
- [ ] **Step 4:** `npx tsc --noEmit` — esperado: 0 erros.
- [ ] **Step 5:** Commit `feat: app shell with student and monitor tabs`.

### Task 9: Verificação no emulador e entrega

- [ ] **Step 1:** Dev build (`npx expo run:android` no `smallphone`, pois entram módulos nativos) e Metro.
- [ ] **Step 2:** Conferir: barra de abas igual ao protótipo (alturas, ícones, cores, ativo preenchido); visitante vê 4 abas do aluno; nada estoura na largura do `smallphone`; toque responde com escala; deep link para rota de monitor como visitante mostra bloqueio.
- [ ] **Step 3:** Tela temporária de dev só local (não commitada) para exercitar toast/undo (dois seguidos), hold (soltar antes), sheet (voltar do Android, arrastar), morph e skeleton; corrigir o que divergir.
- [ ] **Step 4:** Atualizar mapa do `AGENTS.md` se algo mudou; commit; push e PR `feat/v2-f0-foundation` → `refactor/design-v2` com o resumo do F0; revisão do usuário.

**Branches:** `refactor/design-v2` é a branch de integração (a `main` só recebe o app completo). Cada fluxo sai dela
como `feat/v2-<fluxo>` e volta por PR. Backend: `feat/v2-<fluxo>` → `main` do backend, só quando houver `+ BACK`.
