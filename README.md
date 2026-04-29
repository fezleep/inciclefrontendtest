# Workflow Frontend

## Como rodar

```bash
cd remote-workflow
npm install
npm run dev

cd ../shell
npm install
npm run dev

Abrir:
http://localhost:5173

Stack
React + TypeScript
Vite
Module Federation
react-hook-form
react-window
Vitest + Testing Library
Estrutura
shell → aplicação host
remote-workflow → microfrontend
Funcionalidades
Inbox de aprovações
Atualização otimista
Tratamento de conflito (409)
Multi-tab (BroadcastChannel)
Virtualização (10k itens)
Detalhe de instância
Criação com formulário dinâmico
Delegações com detecção de ciclo
Mock

A aplicação utiliza mock local para funcionar sem backend.

Performance
Virtualização com react-window
Remote carregado de forma lazy (Module Federation)
Testes

Executar no remote:

cd remote-workflow
npm run test

Inclui:

Teste de lógica (SLA)
Teste de componente (Inbox)
Observação

A implementação prioriza comportamento (estado, concorrência e performance)
em vez de design visual, conforme o foco do desafio.

Melhorias futuras
Melhorar UI
Aumentar cobertura de testes
Usar React Query
Melhorar mock com MSW