# Consumir um endpoint novo

1. **Type** em `types/<recurso>.ts` (request/response, campos como no backend). Enum novo vai em `types/enums.ts` com `*Label`.
2. **Service** em `services/<recurso>.service.ts`: método na classe existente (ou classe nova + instância exportada, `BASE_PATH` no topo).
   ```ts
   async getThing(id: string, signal?: AbortSignal): Promise<Thing> {
       const response = await httpClient.get<Thing>(`${BASE_PATH}/${id}`, { signal });
       return unwrap(response.data, 'O backend não retornou a coisa');
   }
   ```
   Upload: `FormData` (`httpClient.post(path, form)`). Query string: `URLSearchParams`.
3. **Query key** em `utils/query-keys.ts` (se for leitura).
4. **Hook** em `hooks/use<Recurso>.ts`:
   - leitura: `useQuery({ queryKey, queryFn: ({ signal }) => service.getThing(id, signal), enabled: !!id })`
   - escrita: `useMutation` + `onSuccess` invalidando `queryKeys.<recurso>.all` (e os recursos afetados).
5. **Tela** usa só o hook, trata `isPending` / `isError` (`ErrorState` + `refetch`) / vazio / sucesso e exibe erro com `friendlyErrorMessage`.
6. Se o endpoint alterar entidade/status, atualize `docs/domain/`.

Armadilha: `httpClient.get` já usa `skipToast`; para silenciar mutação passe `{ skipToast: true }`.
