# Workflow Frontend

## Visão Geral / Overview

Este projeto implementa a interface de um sistema de workflow de aprovações utilizando arquitetura de microfrontend com Module Federation.

The project implements a workflow approvals frontend using a microfrontend architecture based on Module Federation.

O foco da implementação foi atender aos requisitos do desafio, priorizando comportamento (estado, concorrência e performance).

The implementation focuses on behavior (state consistency, concurrency, and performance) rather than visual design.

---

## Como rodar / Running the project

### 1. Clonar o repositório / Clone the repository

```bash
git clone https://github.com/fezleep/inciclefrontendtest.git
cd inciclefrontendtest
2. Configurar variáveis de ambiente / Setup environment variables

Copiar o arquivo .env.example:

cp .env.example .env

Windows (PowerShell):

copy .env.example .env
3. Rodar o Remote (microfrontend)
cd remote-workflow
npm install
npm run dev
4. Rodar o Shell (host)
cd ../shell
npm install
npm run dev
5. Acessar / Open in browser

http://localhost:5173

Variáveis de ambiente / Environment variables

Arquivo .env.example:

VITE_API_URL=
VITE_USE_MOCK=true
VITE_APP_PORT=5173
Tecnologias / Tech Stack
React + TypeScript
Vite
Module Federation
react-hook-form
react-window
Vitest + Testing Library
Arquitetura / Architecture
shell → aplicação host responsável por carregar o remote
remote-workflow → microfrontend com as funcionalidades de workflow
Funcionalidades / Features
Inbox de aprovações / Approval inbox
Atualização otimista / Optimistic updates
Tratamento de conflito (409) / Conflict handling (409)
Sincronização entre abas / Multi-tab sync (BroadcastChannel)
Virtualização de lista (10k itens) / List virtualization
Detalhe de instância / Instance detail view
Criação com formulário dinâmico / Dynamic form
Delegações com detecção de ciclo / Delegation cycle detection
Mock

A aplicação utiliza mock local para simular o backend.

The application uses a local mock API to simulate backend behavior.

Performance
Virtualização com react-window
Remote carregado de forma lazy (Module Federation)
Virtualization with react-window
Lazy-loaded remote via Module Federation
Testes / Testing

Executar testes no remote:

cd remote-workflow
npm run test

Inclui:

Teste de lógica (SLA)
Teste de componente (Inbox)

Includes:

Unit test (SLA)
Component test (Inbox)
Decisões técnicas / Technical decisions

As principais decisões de arquitetura estão documentadas em:

DECISIONS.md

The main architectural decisions are documented in:

DECISIONS.md

Observação / Notes

A implementação prioriza comportamento e consistência de estado ao invés de design visual.

The implementation prioritizes correctness and state consistency over UI design.

Melhorias futuras / Future Improvements
Melhorar interface
Aumentar cobertura de testes
Adicionar cache de dados (React Query)
Melhorar mock com MSW
Improve UI
Increase test coverage
Add data caching (React Query)
Improve mock strategy (MSW)

