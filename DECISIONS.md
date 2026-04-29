# DECISIONS

## Arquitetura
Usei shell + remote com Module Federation, como o desafio pede.
O shell carrega o remote dinamicamente e tem ErrorBoundary.

## React compartilhado
Usei React como singleton para evitar erro de múltiplas instâncias.

## Inbox
Usei useState.
Atualização otimista:
- remove item
- chama API
- erro → rollback
- 409 → não volta e mostra mensagem

## Atualização
Usei polling (simples).
Usei BroadcastChannel para multi-tab.

## Performance
Usei react-window para suportar listas grandes.

## Formulário
Usei react-hook-form.
Troca de template mantém campos compatíveis.

## Delegações
CRUD simples + validação de ciclo.

## Mock
Usei mock local para funcionar sem backend.

## Melhorias futuras
UI melhor, testes, React Query, MSW