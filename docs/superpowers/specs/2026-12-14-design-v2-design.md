# Design v2: refatoração completa da UI do app

Data: 2026-12-14 · Branch: `refactor/design-v2` (mobile) · PR por fluxo, nos dois repositórios.

## 1. Intenção

Refazer toda a interface do app para seguir o protótipo **"Intercurso App - Fluxos"** e **"Intercurso App - Android"**
(Claude Design, artifact `78b1d5d2-9e2d-4818-9486-5837d32d5b91`), app do Intercurso do IFRN campus Pau dos Ferros, RN. O protótipo é a fonte da verdade, inclusive
de regra de negócio: front e back mudam para encaixar nele.

- **Objetivo:** app fiel ao protótipo em escala, cor, tipografia, estados e movimento; componentes novos,
  reutilizáveis e organizados para crescer sem bagunça; o usuário nunca fica sem resposta.
- **Não-objetivos:** reaproveitar qualquer UI atual; galeria/storybook de estados; versão web.
- **Antiobjetivos:** desviar do protótipo "porque fica melhor"; spinner de página; botão desabilitado sem motivo;
  modal que surge do nada; cor fora da regra 60-30-10; emoji, gradiente agressivo, card com borda lateral colorida.

## 2. O que sai e o que fica

| Sai (refeito do zero) | Fica (só ajustes de contrato) |
|---|---|
| `app/**` (telas e layouts), exceto a lógica de `+native-intent.ts` | `services/`, `types/`, `utils/`, `hooks/`, `QueryClient.ts`, `providers/QueryProvider.tsx`, `plugins/` |
| `components/**` | `utils/http-client.ts` (o callback de toast passa a apontar para o novo Toast) |
| `theme/**` (tokens novos) | |
| `providers/ToastProvider.tsx` (vira `components/ui/toast`) | |
| Poppins, Lucide, `@gorhom/bottom-sheet`, `react-native-toast-message` | |

O que fica pode ser refatorado para ficar organizado, mas só quando for realmente necessário para o fluxo em curso
(decisão do usuário); o motivo vai no PR.

Acoplamentos a desfazer: `hooks/useInProgressMatchActions.ts` importa `BottomSheetHandle` e
`components/match/match-helpers.ts` (lógica pura vai para `utils/match-events.ts`); `hooks/usePushNotificationsSetting.ts`
usa `useToast` (passa a usar o novo).

Entram: Figtree (`@expo-google-fonts/figtree`), fonte de ícones Material Symbols Rounded (arquivo local em
`assets/fonts/`, mapa nome → codepoint gerado uma vez), `expo-haptics`.

## 3. Sistema visual (tokens extraídos do protótipo)

- **Cor (60-30-10):** fundo `#0E100F`; superfícies `#171a18` (card), `#1c1f1d`, `#202421` (badge/campo),
  `#262a27` (elevado), `#2a2e2b`; bordas `#1c201e`/`#1f2321`/`#222623`; texto `#f3f5f4`, `#c9cfcb`, `#a9b0ac`, `#7d8580`, `#4a514d`;
  verde `#34d27b` (texto sobre verde `#04140a`), verde escuro `#2a3a31`; amarelo monitor `#f5c84b` (fundo `#2b2418`);
  vermelho `#ff453a` só para cartão vermelho e erro crítico.
- **Tipo:** Figtree 600/700/800. Título 28/34·800 · Seção 17/22·700 · Corpo 15/20·600 · Legenda 12/16 (mínimo).
  Escala real usada: 10 (só aba), 11, 12, 13, 14, 15, 16, 17, 18, 20, 22, 26, 28, 30 e os números gigantes do placar.
  Números com `tabular-nums`. Letter-spacing: títulos −0.02em, rótulos em caixa alta +0.06em.
- **Raio:** 4, 12, 14, 16 (card), 18, 20, 24, 28, pill = altura/2. Sheet/tela expandida 28+.
- **Espaço:** 2, 4, 6, 8, 10, 12, 14, 16, 20 (margem lateral de tela), 24, 32.
- **Alturas:** botão 48 (secundário) / 50 (primário), linha de jogo 64, aba 84 com ícone 26 e rótulo 10,
  alvo mínimo 44, mesa do monitor 56.
- **Escala:** os números do protótipo (px em 390×844) viram dp 1:1. Nada é escalado proporcionalmente; larguras
  são flexíveis (margem 20 fixa) para caber no emulador `smallphone` sem quebrar.

## 4. Princípios de experiência (valem para todo fluxo)

1. **Transformação ("o que foi tocado vira o destino").** Nenhum painel aparece do nada: a origem (linha, card,
   botão) se expande até virar a tela/sheet e, ao fechar, encolhe de volta para o mesmo lugar. Mecânica do
   protótipo: 420 ms, `cubic-bezier(.2,.8,.2,1)`; a camada de origem some em 35% do tempo, o conteúdo de destino
   entra em 60% do tempo com atraso de 30% e sobe 12 px. Com "reduzir movimento" ligado, vira fade de 150 ms.
   Uso obrigatório: linha de jogo → partida, card → detalhe, botão → sheet, chip → seletor. Fora disso, push normal.
2. **Resposta imediata.** Todo toque responde em menos de 100 ms (escala 0.97 + háptico leve nas ações principais).
   Mutação é otimista quando o backend permite, com marcador "enviando" até confirmar e volta animada se falhar.
   Operação longa mostra progresso em texto ("Enviando foto… 60%"), nunca só um spinner. Botão em ação mantém
   largura e troca o rótulo. Lista atualizada mostra "Atualizado agora".
3. **Desfazer em vez de confirmar.** Ação acontece na hora + toast "Desfazer" com barra de 5 s. Irreversível ou
   exigido por regra = **segurar o botão** (começar, encerrar, sortear).
4. **Estados completos.** Toda tela implementa todos os estados do storyboard: carregando (skeleton próprio),
   principal, vazio, erro com saída, bloqueio com motivo traduzido, variantes. Erro/bloqueio sempre com ação.
5. **Skeleton, nunca spinner, para página.** Cada tela tem seu skeleton com a mesma geometria do conteúdo, e o
   que o app já sabe (título, filtro, dados da linha tocada) aparece na hora.
6. **Android nativo no que é do sistema:** seta de voltar e título à esquerda, voltar do sistema fecha sheets,
   SUAP em Custom Tab, permissão de avisos do Android 13+, notificação ao vivo no lugar da Live Activity.
   Barra inferior, sheets e diálogos são os do Intercurso nos dois sistemas.

## 5. Organização dos componentes

```text
theme/                      tokens puros (cor, tipo, espaço, raio, movimento, háptico). Sem React.
components/ui/              primitivos sem domínio e sem dados: text, icon, pressable, button, icon-button,
                            hold-button, card, badge, avatar, divider, list-row, chip, segmented, progress-bar,
                            notice, screen, header, tab-bar, sheet, toast, undo-toast, skeleton, empty-state…
components/motion/          primitivos de movimento: morph (container transform), presence, number-roll…
features/<domínio>/         match, season, team, bracket, auth, notification, retrospective, management…
  components/               peças do domínio reutilizadas entre telas (match-row, scoreboard, team-badge…)
  screens/<tela>/           <tela>-screen.tsx, <tela>-skeleton.tsx, seções da tela
  index.ts                  API pública da feature
app/                        rotas finas: só importam a tela da feature e passam params
```

Regras:

1. **Direção única:** `app → features → components → theme`. Feature consome dados só via `hooks/`.
   `components/` nunca importa `hooks/`, `services/` ou `features/`.
2. **Feature → feature só pelo `index.ts`**. Peça usada por 3+ features e sem domínio sobe para `components/ui`.
3. **Primitivo não conhece regra de negócio:** recebe props, não busca dado. Tela orquestra; seções exibem.
4. **Variante por prop tipada** (`variant: 'primary' | 'secondary' | 'live'`), compound (`Sheet.Header`,
   `Sheet.Body`) quando as partes variam. Nada de booleanos empilhados.
5. **Um componente por arquivo**, kebab-case, export nomeado, `StyleSheet.create` no fim, só tokens.
6. **Todo skeleton é um componente próprio da tela** (`<tela>-skeleton.tsx`), montado com `Skeleton.*` de `ui`.
7. **Arquivo passou de ~200 linhas → divida em seções.** Lógica de tela grande vai para um hook da feature.
8. **Texto do usuário em pt-BR; identificadores em inglês.** Campos do backend em snake_case como vêm.

## 6. Backend (`+ BACK`)

O protótipo marca com `+ BACK` o que o backend não tem. Em cada fluxo, essas mudanças entram no backend no mesmo
ciclo: branch `feat/<fluxo>`, caso de uso hexagonal, migration se mudar schema, testes unitários espelhados,
`uv run task check` verde, docs do backend atualizadas. Uma mudança do protótipo que contradiga uma regra do
regulamento é levada ao usuário antes de codar.

## 7. Fluxos e ordem

| # | Fluxo | Entrega |
|---|---|---|
| F0 | Fundação | tokens, fontes, ícones, primitivos `ui`, `motion/morph`, toast/undo, hold-button, sheet, skeleton, shell com as duas barras de abas, guard de gestão, remoção da UI antiga |
| 1 | Descoberta | abertura por status da temporada, Início, Jogos, linha → partida |
| 2 | Ao vivo | placar, relógio do servidor, linha do tempo, reconexão SSE, encerramento, pênaltis |
| 3 | Entrar quando precisar | login SUAP nascido da ação, volta para onde estava |
| 4 | Minha equipe | criar, vagas, convite, capitã, sair/remover |
| 5 | Convite | prévia, entrar em um toque, recusas como saídas |
| 6 | Inscrição e doações | submeter, doações, QR, aprovada / precisa de ajuste, cota, frequência |
| 7 | Tabela | grupos, ao vivo "se terminar assim", mata-mata, sorteio, campeã (rota pública `+ BACK`) |
| 8 | Avisos | permissão no momento certo, seguir jogos/equipes, central, ajustes |
| M5 | Temporada | ciclo de status, modalidades, inscrições |
| M3 | Inscrições | fila, balcão de doações, analisar, pedir ajuste, aprovar em lote |
| M4 | Chaveamento | formatos, rascunho, agenda, sorteio, publicar |
| M1 | Mesa da partida | pré-jogo, mesa ao vivo, cartões, intervalo, encerrar, offline |
| M2 | Corrigir lances | desfazer, impacto, histórico |
| M6 | Painel do dia | agora / pendências / depois |
| 9 | Retrospectiva | stories, cards, GOAT |

X1 e X2 são aplicados dentro dos fluxos que tocam. Cada fluxo: ler a seção do protótipo → listar telas e estados →
backend → mobile → rodar no emulador `smallphone` e comparar com o protótipo → PR nos dois repos → revisão do usuário.

## 8. Abordagens consideradas

- **Transformação:** (a) primitivo próprio `Morph` com Reanimated (mede a origem, anima o retângulo até o destino);
  (b) `sharedTransitionTag` do Reanimated (experimental, instável entre rotas); (c) transição padrão do router
  (não cumpre o princípio). **Escolhido (a).**
- **Sheet e toast:** próprios (Reanimated + Gesture Handler) para nascerem da origem e seguirem o protótipo;
  bibliotecas atuais saem.
- **Migração:** apagar a UI de uma vez e reconstruir fluxo a fluxo; rota ainda não feita mostra placeholder.
  (Decidido pelo usuário.)

## 9. Deixado para o construtor

Detalhes de implementação do `Morph` entre rotas, a origem do arquivo da fonte de ícones e o formato exato do mapa
de codepoints, a curva de háptico por ação. Cada escolha relevante é registrada no PR do fluxo.
