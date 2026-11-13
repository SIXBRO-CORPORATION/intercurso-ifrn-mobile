# Criar uma tela nova

1. Escolha o grupo em `app/(tabs)/` ([../architecture/routing.md](../architecture/routing.md)). Pasta de gestão → a tela é **sempre** envolvida por `<ManagementGuard>`.
2. Crie o arquivo `app/.../<nome>.tsx` com `export default function`. Rota dinâmica: `[id].tsx` (`useLocalSearchParams`).
3. Se a pasta tem `_layout.tsx` (Stack), configure título/opções lá; se não existe, crie um seguindo o vizinho.
4. Tela fina: dados por hook, UI por `components/<domínio>/`. Componente novo só se nada existente serve.
5. Trate carregando, erro com retry, vazio e sucesso (`components/states/screen-states.tsx`).
6. Estilo só com tokens de `@/theme` ([../conventions/ui-and-theme.md](../conventions/ui-and-theme.md)); confira o PNG do fluxo em `docs/NN_Fxx_*/`.
7. Exige login? Use `LoginPrompt` para visitante. Exige papel? `ManagementGuard` / `utils/permissions.ts`.
8. Navegue com `router.push('/caminho')`; atualize os docs de roteamento e o mapa de fluxos se a rota for nova.
