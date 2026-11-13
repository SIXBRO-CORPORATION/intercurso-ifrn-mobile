# Arquitetura

App mobile Expo (React Native + expo-router) que consome a API REST do backend `intercurso-ifrn-backend`.
Não há banco local nem regra de negócio autoritativa aqui: o backend reautoriza tudo.

```
Tela (app/) → hook (hooks/) → service (services/) → httpClient (utils/http-client.ts) → API
```

| Tarefa | Documento |
| --- | --- |
| Onde cada pasta mora, cadeia de camadas, regras de import | [layers.md](layers.md) |
| Criar/mover tela, grupos de rota, tabs, deep link | [routing.md](routing.md) |
| Login SUAP, tokens, refresh, visitante, logout | [auth.md](auth.md) |
| React Query, query keys, invalidação, erros | [data-and-cache.md](data-and-cache.md) |
| SSE da partida, push FCM, tópicos | [realtime-and-push.md](realtime-and-push.md) |
