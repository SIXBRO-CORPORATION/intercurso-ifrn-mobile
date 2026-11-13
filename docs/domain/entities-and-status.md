# Entidades e status

Fonte de verdade dos valores: `types/enums.ts` (cada enum tem `*Label` em pt-BR). Detalhe de campos: `types/<recurso>.ts`.

| Entidade | Status / valores |
| --- | --- |
| Temporada | `DRAFT` → `REGISTRATION_OPEN` → `REGISTRATION_CLOSED` → `IN_PROGRESS` → `FINISHED` (pode reabrir; datas editáveis) |
| Equipe | `DRAFT` → `SUBMITTED` (aguardando) → `APPROVED` \| `REJECTED` |
| Doação do membro | `PENDING_DONATION`, `DONATION_CONFIRMED` |
| Chave (bracket) | `DRAFT` → `ACTIVE` → `FINISHED` |
| Partida | `SCHEDULED` → `IN_PROGRESS` → `FINISHED` |
| Tipo de partida | `REGULAR`, `SEMIFINAL`, `THIRD_PLACE`, `FINAL` |
| Categoria de partida | `GROUP`, `KNOCKOUT` |
| Formato da modalidade | `KNOCKOUT`, `GROUP_STAGE_KNOCKOUT`, `ROUND_ROBIN`, `TRIANGULAR` |
| Modalidade (gênero) | `MALE`, `FEMALE`, `MIXED` (cota por gênero: `utils/team-gender-quota.ts`, `utils/modality-gender.ts`) |
| Placar | `GOALS`, `POINTS`, `SETS` (vôlei por sets) |
| Cartão | `YELLOW`, `RED`; pênalti: `GOAL`, `MISS` |

## Relações

Temporada 1—N modalidades. Modalidade 1—N equipes (por temporada). Equipe 1—N membros (`OWNER`/`CAPTAIN`/`MEMBER`) e convite por token (`/join/<token>`).
Temporada+modalidade 1—1 chave; chave 1—N partidas. Partida tem relógio (`clock_seconds`, `clock_running`, `current_period`) e eventos (gol, cartão, pênalti, desfazer).

## Regras visíveis no app

- Equipe só pode ser submetida quando atende às regras da modalidade (cota de gênero, mínimo de membros); aprovação/rejeição é do monitor.
- Finalizar temporada pode ser bloqueado (ver F07-A2 em [../reference/flows-and-screens.md](../reference/flows-and-screens.md)).
- Re-sortear/editar chave e desfazer evento de partida exigem confirmação.
- Cabe ao backend validar toda transição de status.
