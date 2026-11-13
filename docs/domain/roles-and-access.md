# Papéis e acesso

| Perfil | Origem | Pode |
| --- | --- | --- |
| Visitante | `hasEnteredAsVisitor`, sem `user` | ver jogos, chaves, equipes; ler regulamento |
| `USER` (Aluno) | login SUAP | + criar/entrar em equipe, montar e submeter, perfil |
| `MONITOR` | `user.role` | + aba de gestão: temporadas, modalidades, aprovar equipes, chaveamento, conduzir partidas |
| `ADMIN` | `user.role` | tudo do monitor; `hasRole` trata ADMIN como satisfazendo qualquer papel |

Campos do `User` (`types/user.ts`): `user_id`, `name`, `email`, `matricula`, `role`, `atleta`, `active`, `gender`, `curso`, `campus`.

## Helpers (`utils/permissions.ts`)

`hasRole`, `hasAnyRole`, `isAdmin`, `isMonitorOrAbove`, `isAthlete`, `isActiveUser`. Use-os em vez de comparar `user.role`.

## Pontos de uso

- Tab bar mostra gestão para `MONITOR`/`ADMIN` (`app/(tabs)/_layout.tsx`).
- `ManagementGuard` bloqueia telas de gestão (`Acesso restrito`).
- Papel dentro da equipe é outro eixo: `TeamMemberRole` = `OWNER` | `CAPTAIN` | `MEMBER` (`types/enums.ts`).

A UI só controla experiência. A autorização efetiva é do backend.
