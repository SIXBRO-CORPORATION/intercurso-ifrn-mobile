# Estado do Design v2: passagem entre sessões

Este arquivo existe para trocar de sessão sem perder o rumo. Uma sessão nova lê, nesta ordem:

1. `AGENTS.md` (regras de trabalho e regras duras);
2. este arquivo (decisões do usuário, onde paramos, próximo passo);
3. `docs/superpowers/specs/2026-12-14-design-v2-design.md`, só a parte que o fluxo em curso pedir.

**Ao fim de cada fluxo, e antes de encerrar uma sessão, atualize "Onde paramos" e "Pendências"** no mesmo commit do trabalho.
Decisão nova do usuário entra em "Decisões do usuário" com a data, nas palavras dele quando der.

Para abrir uma sessão nova, o usuário cola:

> Leia `intercurso-ifrn-mobile/AGENTS.md` e `intercurso-ifrn-mobile/docs/superpowers/ESTADO.md` e continue o Design v2 de onde parou.

---

## Decisões do usuário

Decisões que não cabem como regra no `AGENTS.md`, ou que explicam o porquê de uma regra. As regras do Design v2 estão na seção 2 do `AGENTS.md`.

| Data | Decisão |
| --- | --- |
| 2026-12-14 | Só as pastas `intercurso-ifrn-backend` e `intercurso-ifrn-mobile`; não ler nenhuma outra. |
| 2026-12-14 | Apagar a UI antiga de uma vez e reconstruir fluxo a fluxo. A ordem dos fluxos é escolha do Claude (está no design). |
| 2026-12-14 | Sem galeria de estados no app: os estados são implementados normalmente e o usuário valida quando aparecerem. |
| 2026-12-14 | O usuário deixa o emulador `smallphone` (AVD `Small_Phone`) aberto. O fim de cada fluxo passa por ele. |
| 2026-12-14 | Uma branch e um PR por fluxo. |
| 2026-12-14 | Campus **Pau dos Ferros, RN** (não Natal-Central). |
| 2026-12-14 | Infra pode ser refatorada só se for realmente necessário. |
| 2026-12-14 | Um agente só; subagente para fluxos com backend pesado (7, M4, 9) depois que o contrato estiver fechado. Execução inline do plano ("Nativo"). |
| 2026-12-14 | **As telas do protótipo são a fonte da verdade.** A aba `ds` resume os tokens; se divergir das telas, valem as telas. |
| 2026-12-14 | O usuário troca de sessão para o contexto não crescer: este arquivo é a passagem. |
| 2026-12-14 | "Deixa que eu testo": o Claude verifica só por código (tsc, testes do backend, revisão). Emulador, dev build e backend local são do usuário. |
| 2026-12-14 | Sem comentários no código; os existentes foram removidos (AGENTS.md, regra 19). |
| 2026-12-14 | Um componente por arquivo, sem exceção: nunca mais de uma função de renderização no mesmo arquivo (AGENTS.md, regra 6). |

Jeito de responder: em português, curto, com microrrespostas cuidadas. Quando a próxima ação é do usuário, terminar com uma pergunta só.

---

## Onde paramos

- **F0 (fundação):** mergeada em `refactor/design-v2` (PR #1).
- **Fluxo 1, Descoberta:** mergeado (mobile PR #2 em `refactor/design-v2`; backend PR #87 em `main`).
  - Para testar com dados é preciso backend com temporada: produção (`.env`) não tem nenhuma. Opção local: `compose.dev.yml` + `seeds/dev_seed.py`.
  - O `android/` precisa de `npx expo prebuild --platform android` antes do dev build, para o splash novo entrar.
- **Fluxo 2, Ao vivo:** mergeado (mobile PR #4 em `refactor/design-v2`).
  - Mobile só (sem `+ BACK`). Canal com estados (conectando, ao vivo, reconectando,
    falhou, rede cheia), topo ao vivo, Lances em duas colunas, Elencos com gols e cartões, vôlei por sets, pênaltis, apito final.
  - Para testar: backend local com uma partida `IN_PROGRESS` e a mesa (gestão) registrando lances. Rede cheia: baixar
    `DEFAULT_MAX_REQUESTS` em `core/realtime/ip_rate_limiter.py` no backend local.
- **Fluxo 3, Entrar quando precisar:** código pronto, aguardando o teste do usuário no `smallphone` e o merge.
  - Backend `feat/v2-f3-login` → `main`: callback mobile volta ao app com `?erro=` em vez de 400 JSON.
  - Mobile `feat/v2-f3-login` → `refactor/design-v2`: `features/auth` (sheet de pedido com variantes por ação, sessão
    expirada, erro do SUAP e sem rede via `expo-network`), `features/profile` (Você sem conta, skeleton, com conta, sair).
  - Você com conta (2026-12-14, estados novos do protótipo): cabeçalho centralizado (avatar 96, "Primeira temporada" para
    quem nunca teve equipe), convite com prazo das inscrições para aluno sem equipe na temporada, linha "Minha equipe"
    para quem tem. Números da temporada, selos, cartão trancado e aviso de retrospectiva ficam para o fluxo 9.
    "Ver modalidades" e "Criar equipe" abrem o Início; a linha "Minha equipe" ainda não abre nada (fluxo 4).
    Sessão só expira no 401 do `/auth/refresh`; queda de rede não desloga mais.
  - Precisa de dev build novo (`expo-network` é nativo).
  - Escopo combinado: conquistas, selos e foto ficam para o fluxo 9; "Me avise" e sino pedem login mas a ação chega
    no fluxo 8; "Inscrever" pede login e abre a aba Você até o fluxo 4; a engrenagem do Você abre "Sair da conta?" até os Ajustes (fluxo 8).
- **Ordem restante:** 4–8, M5, M3, M4, M1, M2, M6, 9.

## Fluxo de trabalho por fluxo

1. Extraia só a `<section id="...">` do fluxo do protótipo (veja AGENTS.md, seção 1, item 4).
2. Plano em `docs/superpowers/plans/`, aprovado pelo usuário.
3. Implemente com todos os estados e um skeleton por tela; `+ BACK` vai para o backend, com testes, numa branch `feat/v2-<fluxo>`.
4. `npx tsc --noEmit`, revisão final da branch por um revisor novo, uma rodada de correções.
5. PR nos repos tocados; o usuário testa no `smallphone`; atualize este arquivo.

## Ambiente do emulador

| O quê | Como |
| --- | --- |
| Emulador | `"$LOCALAPPDATA/Android/Sdk/emulator/emulator.exe" -avd Small_Phone` (1080×2340, 320 dpi ≈ 540 dp de largura) |
| Metro | `npx expo start --dev-client --port 8081` em segundo plano; depois `adb reverse tcp:8081 tcp:8081` |
| Abrir o app | `adb shell monkey -p com.sixbro.intercursoifrn -c android.intent.category.LAUNCHER 1` |
| Deep link | esquema `intercursoapp://` (ex.: `intercursoapp://today`). Só navega com o app fechado (`adb shell am force-stop com.sixbro.intercursoifrn` antes) |
| Print | `adb exec-out screencap -p > <scratchpad>/x.png`; reduza com PIL antes de ler |
| Tela de testes | `app/dev-playground.tsx`, só local (em `.git/info/exclude`). Para abrir, troque temporariamente `app/(tabs)/you/index.tsx` por `export { default } from '@/app/dev-playground';` e desfaça depois |
| Dev build novo | `npx expo run:android --device Small_Phone` (~6 min). Se o `install` falhar por memória, espere o serviço `package` e rode `adb install -r -d` no APK |

## Pendências

- Ícone adaptativo do Android ainda é o verde antigo (`app.json`).
- Log de 401 `ApiError` ao abrir o app deslogado: investigar.
- Deep link com o app já aberto não navega no dev client (com o app fechado funciona): confirmar se é só do dev client.
- Esqueletos ainda não vistos no aparelho.
- Menores adiados da revisão da F0:
  - toast por trás do sheet aberto;
  - os 5 s do desfazer sem ajuste para leitor de tela;
  - barra do segurar enche no início de uma rolagem;
  - `ListRow` sem feedback de toque;
  - aba ativa vazia ao trocar de papel;
  - números mágicos em toast, tab-bar, badge, notice, hold-button, activity-icon e list-row;
  - `app/+not-found.tsx` monta UI direto (deveria ser tela em `features/shell`).
- Menores adiados da revisão do fluxo 1:
  - Jogos sem próximo jogo mostra "Nenhum jogo marcado depois deste dia." (o plano pedia só o título);
  - num dia passado vazio, "O próximo é…" pula dias com jogos já encerrados (filtro `SCHEDULED`);
  - "AGORA" fica antes do primeiro jogo agendado (os ao vivo ficam acima): conferir com o protótipo;
  - semana com mais de 100 jogos é cortada (`RANGE_PAGE_SIZE`);
  - `today` é calculado uma vez: com o app aberto na virada do dia, "Hoje" fica velho;
  - números soltos (`paddingVertical: 1` no elenco, `opacity: 0.9`, `EMPTY_TOP`, `BANNER_HEIGHT`, `CAPTAIN_PADDING`);
  - nome longo da temporada pode empurrar o botão de perfil no cabeçalho do Início;
  - "Adversário sai da fase de grupos" também aparece quando a vaga vem de uma semifinal;
  - `offline-screen` chama `onRetry` dentro do updater do estado (roda duas vezes no StrictMode);
  - `types/match.ts` declara `team1`/`team2` como não nulos (o backend manda `null`);
  - backend: teste do mapper só cobre a resposta de lista, não a pública.
- Menores adiados da revisão do fluxo 2:
  - o aviso "FIM" pode ser trocado por "N lances enquanto você estava fora" se os dois chegarem na mesma consulta;
  - anulado e lances novos na mesma consulta: só o segundo aviso aparece;
  - cache velho `IN_PROGRESS` pode mostrar o layout ao vivo para um jogo que já tinha acabado;
  - grade de pênaltis desalinha depois de 7 cobranças (morte súbita longa);
  - GET duplicado na abertura da partida ao vivo;
  - `BUMP_SCALE`/`BUMP_MS` fora dos tokens de movimento; `hooks/useRealtime.ts` passou de 200 linhas;
  - a passagem de verde para cinza no apito é instantânea (o protótipo pede 600 ms).
- Menores adiados da revisão do fluxo 3:
  - o sheet de sessão expirada pode abrir com a frase genérica e trocar para "Entre de novo, {nome}" (nome lido depois);
  - pedido novo com o sheet aberto mantém a origem do morph do primeiro botão;
  - ação que expira no meio mostra o toast genérico de erro junto com o sheet;
  - expiração da sessão não mexe no cache (regra 15); o login seguinte invalida;
  - `lastUserName.clear()` fora do `finally` no logout;
  - botão travado/desabilitado não é anunciado como desabilitado ao leitor de tela;
  - medidas soltas no `you-skeleton` (mesmo padrão dos outros skeletons);
  - "Entrar com SUAP" da aba Você não trava sem rede (o do sheet trava).
