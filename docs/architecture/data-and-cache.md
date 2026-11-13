# Dados, cache e erros

## React Query

- Config global em `QueryClient.ts`: `staleTime` 60s, `refetchOnWindowFocus` falso, `retry` 1. `QueryProvider` liga o `focusManager` ao `AppState`.
- Leitura = `useQuery` em `hooks/use*.ts`, com `queryKey` de `utils/query-keys.ts` e `queryFn: ({ signal }) => service.x(..., signal)` (cancelamento).
- Escrita = `useMutation` + `onSuccess` → `invalidateQueries({ queryKey: queryKeys.<recurso>.all })`.
  Mutação que afeta mais de um recurso invalida todos (ex.: partida mexe em `matches.all` e `brackets.all`).
- Listas de partidas usam query infinita; `useRealtime` atualiza as páginas com `setQueriesData`.
- **Query key nunca é literal**: sempre `queryKeys.*`. Chave nova entra no objeto `queryKeys`.
- Não guarde `data/loading/error` de API em `useState`/`useEffect`.

## Erros

- `httpClient` rejeita com `ApiError(message, status, code, data)` (`types/api.ts`) e já mostra toast de erro (exceto em `GET`, que usa `skipToast`).
  A mensagem de sucesso do backend (`data.message`) vira toast em métodos não-GET.
- Para texto de tela use `friendlyErrorMessage(error, 'fallback pt-BR')` (`utils/api-error-message.ts`). Nunca exiba `error.message` cru.
- Erros de campo (`VALIDATION_ERROR`/`BUSINESS_ERROR`): `fieldErrors(error)` devolve `{campo: mensagem}` para o formulário.
- Estados de tela: `LoadingState`, `ErrorState` (com `onRetry`) e `EmptyState` de `components/states/screen-states.tsx`. Toda tela com dados trata os três.

## Upload

`FormData` (criar temporada com PDF, foto de equipe) passa por XHR em `http-client` (`sendFormData`). Não use `expo/fetch` para multipart.
