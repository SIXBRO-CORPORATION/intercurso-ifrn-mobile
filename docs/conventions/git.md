# Git e entrega

- Trabalhe em branch `feat/*`, `fix/*`, `refactor/*`, `chore/*`; `main` é a base de PR.
- Commits curtos, em inglês, estilo convencional: `feat: season flow`, `fix: ...`, `refactor: ...`, `chore: ...`.
- Não há script de lint nem de testes no `package.json`. Antes de entregar rode `npx tsc --noEmit` e teste o fluxo afetado no app (`npm run android`/`ios`/`start`).
- Mudou rota, camada, auth, tema ou realtime? Atualize o documento correspondente em `docs/` no mesmo commit.
- Mudança grande no código: regenerar o grafo com `graphify update .` (sem custo de API). Nunca editar `graphify-out/` à mão.
- Nunca versionar `.env` (só `.env.example`). `google-services.json` e `GoogleService-Info.plist` já são versionados; não adicionar outros segredos.
