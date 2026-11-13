# Roteamento (expo-router)

Rotas = arquivos em `app/`. Grupos `(x)` não aparecem na URL.

```
app/
├── _layout.tsx          # providers, splash, listeners de push
├── welcome.tsx          # boas-vindas / entrar como visitante
├── +not-found.tsx
├── +native-intent.ts    # descarta o deep link `callback` do SUAP (não vira rota)
└── (tabs)/
    ├── _layout.tsx      # tab bar customizada (expo-router/ui); 4 abas, 5 se MONITOR/ADMIN
    ├── (games)/         # feed de jogos + match/[matchId] (ao vivo)
    ├── (brackets)/      # chaves por modalidade
    ├── (teams)/         # minhas equipes, team/new, team/[id], join/[token]
    ├── profile/         # perfil, rules (regulamento em PDF)
    ├── (management)/    # painel do monitor: seasons/*, modalities/* (bracket/match dentro de seasons/[id])
    ├── (management-matches)/matches/*   # conduzir partidas
    └── (management-teams)/teams/*       # aprovar/rejeitar equipes
```

## Regras

- A aba de gestão só aparece se `user.role` é `MONITOR` ou `ADMIN` (`app/(tabs)/_layout.tsx`).
- **Toda tela de gestão envolve o conteúdo em `<ManagementGuard>`** (`components/management/management-guard.tsx`). Esconder a aba não protege a rota.
- Guard é experiência, não segurança: o backend reautoriza.
- Navegação com `router.push('/caminho')`; para rotas dinâmicas fora dos tipos gerados use `as never` (padrão já usado).
- Deep link do convite: `intercursoapp://join/<token>` (`utils/team-invite.ts`, tela `(teams)/join/[token]`). Push abre `/match/<match_id>`.
- Esquema do app: `intercursoapp` (`app.json`).
- Nova tela: [../guides/add-screen.md](../guides/add-screen.md).
