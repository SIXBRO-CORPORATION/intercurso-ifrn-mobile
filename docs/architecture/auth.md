# Autenticação e sessão

- Login via **SUAP** no navegador do sistema: `WebBrowser.openAuthSessionAsync("<API>/auth/login/suap?platform=mobile", redirect)`.
  O backend devolve `?token=…&refresh_token=…` no redirect `intercursoapp://callback` (`services/auth.service.ts`).
- Tokens ficam no **SecureStore** (`utils/storage.ts` → `tokenManager`). Nunca AsyncStorage nem estado persistido.
- `httpClient` injeta `Authorization: Bearer`. Em 401 (sem `skipAuth`) faz **um** refresh compartilhado
  (`refreshPromise`) e repete a request; se o refresh falhar, limpa os tokens.
- `AuthProvider` (`hooks/useAuth.tsx`) expõe `user`, `isAuthenticated`, `isInitializing`, `hasEnteredAsVisitor`,
  `loginWithSuap`, `logout`, `refetch`. Na inicialização chama `/auth/me`; falha → logout.
- **Visitante** (`continueAsVisitor`): vê jogos, chaves e equipes públicas; telas que exigem login usam `components/auth/login-prompt.tsx`.
- Logout: remove o device token de push, `POST /auth/logout`, limpa os tokens.
- Papéis (`USER` < `MONITOR` < `ADMIN`) e helpers: [../domain/roles-and-access.md](../domain/roles-and-access.md).

## Pontos de atenção

- `logout` não chama `queryClient.clear()`: dado de um usuário pode sobreviver ao próximo login. Ao mexer em sessão, limpe o cache (`@/QueryClient`).
- O deep link `callback` é interceptado em `app/+native-intent.ts`; não crie rota `callback`.
