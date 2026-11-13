# Fluxos de design → rotas

Pasta do PNG = `docs/<pasta>/`. Rotas relativas a `app/(tabs)/`. Índice geral: `docs/00_indice-de-fluxos.png`.

| Fluxo | Pasta | Telas principais | Rota / código |
| --- | --- | --- | --- |
| F01 Acesso e perfil | `01_F01_acesso-e-perfil` | boas-vindas, equipes (visitante), perfil | `app/welcome.tsx`, `profile/index.tsx`, `components/auth/login-prompt.tsx` |
| F02 Jogos ao vivo | `02_F02_acompanhar-jogos-ao-vivo` | feed, partida ao vivo/encerrada, vazio, carregando, reconectando | `(games)/index.tsx`, `(games)/match/[matchId].tsx` |
| F03 Chaves | `03_F03_acompanhar-chaves` | mata-mata, grupos | `(brackets)/index.tsx`, `(brackets)/[modalityId].tsx`, `components/brackets/*` |
| F04 Temporadas anteriores | `04_F04_consultar-temporadas-anteriores` | selecionar, jogos/chaves antigos, resumo | filtros em games/brackets; `(management)/seasons/history.tsx` |
| F05 Criar equipe e convidar | `05_F05_criar-equipe-e-convidar` | minhas equipes, criar, convite, entrar | `(teams)/index.tsx`, `(teams)/team/new.tsx`, `(teams)/join/*` |
| F06 Montar e submeter equipe | `06_F06_montar-e-submeter-equipe` | rascunho, menu do membro, submeter, aguardando/aprovada/rejeitada | `(teams)/team/[id].tsx`, `components/teams/*` |
| F07 Gerenciar temporada | `07_F07_gerenciar-temporada` | painel, nova, rascunho→finalizar | `(management)/index.tsx`, `seasons/*` |
| F08 Modalidades | `08_F08_gerenciar-modalidades` | lista, nova | `(management)/modalities/*` |
| F09 Aprovar equipes | `09_F09_aprovar-equipes` | gerenciar, aprovar, rejeitar | `(management-teams)/teams/*` |
| F10 Chaveamento | `10_F10_chaveamento` | formato, sorteio, gerenciar, re-sortear, editar partida | `(management)/seasons/[id]/bracket/*`, `components/brackets/bracket-management.tsx` |
| F11 Conduzir partida | `11_F11_conduzir-partida` | lista do monitor, pré-início, andamento, evento, desfazer, pênaltis, vôlei por sets, finalizar | `(management-matches)/matches/*`, `components/match/*` |

Convenção dos PNGs: `Fxx-NN_<tela>.png` (fluxo principal), `Fxx-An_…` (alternativas: vazio, carregando, erro, bloqueado), `00_mapa-do-fluxo_Fxx.png` (visão do fluxo).
