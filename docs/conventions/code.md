# Convenções de código

## Idioma

- Texto de interface, mensagens de erro e comentários: **português-BR**.
- Identificadores, nomes de arquivo e commits: **inglês**.
- Campos de API ficam como o backend (`user_id`, `registration_end_date`, `match_id`); não converter para camelCase.

## Estilo (seguir o arquivo vizinho)

- TypeScript `strict`. `any` proibido; se inevitável, comentário com o motivo.
- 4 espaços, aspas simples, ponto e vírgula, vírgula final em multilinha.
- Arquivos em kebab-case (`season-hero.tsx`, `team-invite.ts`); hooks em `useCamelCase.ts`; services em `nome.service.ts`.
- Componente = função nomeada com `export function`, props em `type`/`interface` no topo do arquivo. Sem `React.FC`.
- Telas de rota usam `export default function`. Services exportam instância (`export const xService = new XService()`).
- Um componente por arquivo; helpers puros de um domínio ficam ao lado (`components/match/match-helpers.ts`) ou em `utils/`.
- `utils/`: funções puras e pequenas; antes de criar uma, procure se já existe.
- Comentário explica **por quê**, nunca o quê. Sem código comentado.
- `console.log` não vai para produção; `console.warn/error` só em falhas tratadas, com prefixo `[contexto]`.

## Dados

- Busca = React Query via hook; nunca `useEffect` + `useState` para API (ver [../architecture/data-and-cache.md](../architecture/data-and-cache.md)).
- Valores enumerados vêm de `types/enums.ts` com o respectivo `*Label` para exibição. Não repetir rótulos em componentes.
- Permissão: helpers de `utils/permissions.ts`, não comparar `user.role` solto (exceção histórica: tab bar).
- Segredos nunca no código. `EXPO_PUBLIC_*` é público por definição.

## Imports

Ordem: libs externas → `@/…` internos → relativos. Sem `../..`.
