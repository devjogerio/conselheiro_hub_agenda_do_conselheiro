# Análise de Impacto — Transformação PastorHub → ConselheiroHub

> **Objetivo:** Transformar o aplicativo de ferramenta pastoral para ferramenta de aconselhamento bíblico.
> **Data:** 2025-10-29
> **Versão:** 1.0

---

## Sumário Executivo

O projeto PastorHub possui **duas implementações completas e independentes** que devem ser transformadas em paralelo:

| Implementação | Pasta | Tecnologias | Deploy |
| --- | --- | --- | --- |
| **App Estático / Site Público** | `pastorhub-static/` | HTML + CSS + JS puro (26 módulos IIFE) | GitHub Pages |
| **App React / PWA / Capacitor** | `src/` | React 18 + TypeScript + Vite + Tailwind v4 + shadcn/ui + Supabase | APK via Capacitor |

Ambas compartilham a mesma **paleta de marca** (`#002645`, `#95C121`, `#3261AB`) e **ícones** (Lucide React / SVG inline), mas **não compartilham código**. Toda mudança deve ser replicada nos dois alvos.

---

## 1. Classificação por Área do Sistema

### 1.1 Terminologia & UI Strings (Alta Prioridade, Baixa Complexidade)

| Item | Localização | Complexidade | Dependências |
| --- | --- | --- | --- |
| **"Pastor" → "Conselheiro Bíblico"** | 47+ ocorrências em JS/TSX | Baixa | Nenhuma |
| **"Pastoral" → "De Aconselhamento"** | 23+ ocorrências | Baixa | Nenhuma |
| **"Atendimento" → "Sessão de Aconselhamento"** | 18+ ocorrências | Baixa | Tipos TypeScript, localStorage keys |
| **"Visitação Pastoral" → "Visita de Acompanhamento"** | 12+ ocorrências | Baixa | Enum de tipos |
| **"Caderno do Pastor" → "Caderno do Conselheiro"** | 9+ ocorrências | Baixa | Título do app, metadados |
| **"Pregado/Pregar" → "Realizado/Realizar"** | 8+ ocorrências | Baixa | Status de sessão |
| **"Igreja" → "Comunidade / Local de Atendimento"** | 7+ ocorrências | Baixa | Campos de formulário |
| **"Sermão" → "Estudo / Material de Apoio"** | 15+ ocorrências | Média | Módulo inteiro de sermões → estudos |
| **"Ovelha / Membro" → "Aconselhado / Conselheira"** | 6+ ocorrências | Baixa | Mock data, labels |
| **"Culto / Celebração" → "Encontro / Sessão"** | 5+ ocorrências | Baixa | Tipos de evento |

### 1.2 Remoção de Funcionalidades Pastor-Exclusivas (Média Complexidade)

| Funcionalidade | Arquivos Afetados | Complexidade | Dependências |
| --- | --- | --- | --- |
| **Gerador de Sermões com IA** | `sermoes.js` (estático), `PalestrasIA.tsx`, `QuickActions.tsx` (React) | Alta | SupabaseService, OpenAI integration, UI completa |
| **Caderno do Pastor (biblioteca de sermões)** | `sermoes.js`, `views.js` (Views.sermoes), `Sermoes.tsx` | Alta | Storage local, exportação PDF/TXT, sincronização |
| **Tipos de Atendimento: "Visitação", "Oração"** | `Dashboard.tsx`, `AtendimentosList.tsx`, `views.js` (AGENDA_PADRAO) | Média | Enum `Atendimento['tipo']`, filtros, mock data |
| **Palestras / Estudos Bíblicos públicos** | `PalestrasIA.tsx`, `usuario-home.js`, `usuario.js` (SERMOES) | Média | Módulo usuário, navegação |
| **Agendamento de "Visitação Pastoral"** | `usuario.js` (abrirSheetAgendar), `views.js` | Baixa | Opções de select, mock data |
| **Perfil de "Pastor" no chat do usuário** | `usuario.js` (PASTORS array, renderChatList) | Baixa | Mock data, UI de chat |
| **Exportação PDF/TXT de sermões** | `sermoes.js` (gerarHTMLImpressao, exportar-txt) | Média | Funções dedicadas, @page CSS |
| **Marcar/Desmarcar "Pregado"** | `sermoes.js`, `QuickActions.tsx` | Baixa | Toggle de status, localStorage |
| **Assistente de Homilética** | `sermoes.js` (abrir-assistente), `QuickActions.tsx` | Média | Integração IA, prompts especializados |

### 1.3 Adição de Funcionalidades de Aconselhamento Bíblico (Alta Complexidade)

| Nova Funcionalidade | Descrição | Complexidade | Dependências Técnicas |
| --- | --- | --- | --- |
| **Gestão de Aconselhados (CRUD)** | Cadastro, histórico, dados sensíveis (LGPD) | Alta | Supabase (React), localStorage criptografado (estático), RLS, auditoria |
| **Sessões de Aconselhamento** | Agenda, anotações, plano de tratamento, duração | Alta | Novo tipo `SessaoAconselhamento`, relacionamento com Aconselhado |
| **Plano de Tratamento Bíblico** | Objetivos, passagens, tarefas, revisões periódicas | Alta | Entidade `PlanoTratamento`, versionamento, PDF export |
| **Base de Referências Bíblicas** | Busca por tema, categoria, aplicação prática | Média | Índice local (JSON/SQLite), busca full-text, favoritos |
| **Registro de Evolução (SOAP/DAP)** | Notas estruturadas por sessão: Subjetivo, Objetivo, Avaliação, Plano | Alta | Editor rico, templates, assinatura digital, LGPD |
| **Acompanhamento de Progresso** | Gráficos de evolução, marcos, alertas de regressão | Média | Recharts (React), Chart.js (estático), métricas definidas |
| **Checklists de Avaliação** | PHQ-9, GAD-7, escopo espiritual, risco suicida | Média | Formulários validados, scoring automático, alertas |
| **Gestão de Consentimento / Termos** | Termo de consentimento, confidencialidade, LGPD | Média | Assinatura digital, versionamento, armazenamento seguro |
| **Encaminhamento / Rede de Apoio** | Contatos de emergência, psiquiatras, pastores, serviços sociais | Baixa | CRUD simples, categorização, telefone/email |
| **Relatórios Éticos / Supervisão** | Resumo anonimizado para supervisão clínica | Média | Agregação, anonimização, exportação PDF |
| **Modo "Plantão" / Emergência** | Acesso rápido a contatos de crise, protocolo de segurança | Baixa | Configuração, notificações push (Capacitor) |
| **Diário Espiritual do Aconselhado** | Entradas privadas, compartilhamento seletivo com conselheiro | Média | Criptografia client-side, sincronização seletiva |

### 1.4 Mudanças de Arquitetura & Dados (Alta Complexidade)

| Mudança | Impacto | Complexidade |
| --- | --- | --- |
| **Modelo de Dados: Atendimento → SessaoAconselhamento** | Novos campos: aconselhadoId, tipoSessao (inicial/retorno/crise), duracao, planoId, notasSOAP, risco, evolucao | Alta |
| **Nova Entidade: Aconselhado** | nome, contato, dataNascimento, genero, comunidade, consentimentoLGPD, contatoEmergencia, historicoMedicoResumido, alergias, medicamentos | Alta |
| **Nova Entidade: PlanoTratamento** | aconselhadoId, objetivos[], passagensBase[], tarefas[], frequencia, dataInicio, dataRevisao, status, supervisorId | Alta |
| **Nova Entidade: ReferenciaBiblica** | referencia, tema[], aplicacaoPratica, tags, fonte, versao | Média |
| **localStorage Keys** | `pastorhub_atendimentos` → `conselheirohub_sessoes`, novas keys para aconselhados, planos, referencias | Baixa |
| **Supabase Schema (React)** | Novas tabelas, RLS policies, triggers, functions, migrations | Alta |
| **Tipos TypeScript** | Novos arquivos em `src/types/`, atualização de imports | Média |
| **APIs / Services** | Novo `AconselhamentoService`, `ReferenciaService`, atualização `SupabaseService` | Alta |

### 1.5 Design System & Tokens (Baixa Complexidade)

| Item | Ação | Complexidade |
| --- | --- | --- |
| **Cores da marca** | Mantidas (`#002645`, `#95C121`, `#3261AB`) | Nenhuma |
| **Tipografia** | Mantida (system fonts) | Nenhuma |
| **Ícones** | Substituir ícones pastorais (church, bible) por ícones de aconselhamento (heart, brain, user-check, shield) | Baixa |
| **Componentes shadcn/ui** | Reutilizar: Button, Card, Dialog, Input, Select, Badge, Calendar, Avatar, Toast | Nenhuma |
| **Novos componentes** | `SessionCard`, `CounseleeCard`, `TreatmentPlanCard`, `BiblicalRefCard`, `SOAPEditor`, `ProgressChart`, `RiskAssessment` | Média |
| **CSS Estático** | Atualizar variáveis semânticas (ex.: `--border` → `--line` no painel admin) | Baixa |

---

## 2. Matriz de Complexidade por Arquivo

### 2.1 App React (`src/`)

| Arquivo | Linhas | Complexidade | Ação Principal |
| --- | --- | --- | --- |
| `src/components/Dashboard.tsx` | 401 | **Média** | Renomear stats, tipos de atendimento, mock data, QuickActions |
| `src/components/QuickActions.tsx` | 374 | **Alta** | Remover "Gerar Sermão", "Caderno do Pastor", "Homilética"; adicionar "Nova Sessão", "Novo Aconselhado", "Plano de Tratamento" |
| `src/components/PalestrasIA.tsx` | ~300 | **Alta** | **REMOVER** — substituir por `ReferenciasBiblicas.tsx` |
| `src/components/AtendimentosList.tsx` | ~250 | **Média** | Renomear para `SessoesList.tsx`, novos campos, filtros |
| `src/components/ui/*.tsx` (48 arquivos) | — | **Baixa** | Reutilizar; criar 6-8 novos primitives |
| `src/hooks/` | — | **Média** | Novos hooks: `useSessoes`, `useAconselhados`, `usePlanosTratamento`, `useReferenciasBiblicas` |
| `src/lib/supabaseService.ts` | — | **Alta** | Novos métodos CRUD, RLS, realtime para sessões/aconselhados |
| `src/types/` | — | **Média** | Novos arquivos: `aconselhado.ts`, `sessao.ts`, `planoTratamento.ts`, `referenciaBiblica.ts` |
| `src/styles/globals.css` | 185 | **Baixa** | Tokens mantidos; adicionar `--risk-high`, `--risk-medium`, `--risk-low` |
| `src/main.tsx`, `App.tsx` | — | **Baixa** | Rotas novas, providers |

### 2.2 App Estático (`pastorhub-static/`)

| Arquivo | Linhas | Complexidade | Ação Principal |
| --- | --- | --- | --- |
| `js/views.js` | ~2000 | **Alta** | Views.sermoes → remover; Views.atendimentos → renomear para Sessoes; adicionar Views.aconselhados, Views.planos, Views.referencias |
| `js/app.js` | ~1500 | **Alta** | Remover actions de sermões/palestras; adicionar actions de aconselhamento; novo roteador |
| `js/admin.js` | ~3500 | **Média** | Painel admin: remover "Meet IA (aconselhamento)" duplicado; adicionar gestão de conselheiros, supervisão, relatórios éticos |
| `js/usuario.js` | ~1300 | **Média** | Remover PASTORS mock, chat com pastores, sermões; adicionar "Meu Aconselhador", diário, progresso |
| `js/usuario-home.js` | 193 | **Baixa** | Renomear cards: "Comunidade" → "Meu Aconselhador", "Adoração" → "Materiais", "Oração" → "Pedidos de Oração" |
| `js/sermoes.js` | 537 | **Alta** | **REMOVER** — substituir por `referencias.js` |
| `js/icons.js` | ~200 | **Baixa** | Adicionar ícones: `heart-pulse`, `brain`, `shield-check`, `clipboard-list`, `file-text`, `users-round` |
| `css/styles.css` | ~1600 | **Baixa** | Atualizar variáveis semânticas, novos componentes visuais |
| `css/admin.css` | ~1200 | **Baixa** | Idem |
| `css/usuario.css` | ~800 | **Baixa** | Idem |
| `index.html`, `tablet.html`, `desktop.html` | — | **Baixa** | Meta tags, título, manifest PWA |
| `usuario.html`, `usuario-tablet.html`, `usuario-desktop.html` | — | **Baixa** | Idem |
| `admin.html`, `site.html`, `docs/*.html` | — | **Baixa** | Títulos, descrições, SEO |

---

## 3. Dependências Técnicas Críticas

### 3.1 Ordem de Implementação (Topológica)

```mermaid
graph TD
    A[1. Tipos TypeScript + Interfaces] --> B[2. Supabase Schema + Migrations]
    A --> C[2b. localStorage Schema Estático]
    B --> D[3. Services / API Layer]
    C --> D
    D --> E[4. Hooks React + Utils Estáticos]
    E --> F[5. Componentes UI Primitivos Novos]
    F --> G[6. Telas Principais React]
    E --> H[6b. Views Estáticas]
    G --> I[7. Integração Dashboard + Navegação]
    H --> I
    I --> J[8. Testes + Validação LGPD]
    J --> K[9. Build + Deploy]
```

### 3.2 Riscos Técnicos

| Risco | Probabilidade | Impacto | Mitigação |
| --- | --- | --- | --- |
| **Quebra de localStorage existente** | Alta | Alto | Migração automática na primeira carga; versionamento de schema |
| **RLS policies Supabase complexas** | Média | Alto | Testes automatizados de acesso por role; auditoria manual |
| **LGPD / Dados sensíveis** | Certa | Crítico | Criptografia client-side (Web Crypto API); consentimento explícito; DPIA |
| **Sincronização offline-first** | Média | Alto | Conflict resolution strategy (last-write-wins + manual merge); queue persistida |
| **Performance gráficos (Progresso)** | Baixa | Médio | Virtualização, lazy loading, Web Workers para cálculos |
| **Compatibilidade Capacitor/APK** | Baixa | Médio | Testes em device real; plugins de criptografia, biometria |

---

## 4. Estimativa de Esforço (Story Points / Dias)

| Fase | React (SP) | Estático (SP) | Total (SP) | Dias (2 devs) |
| --- | --- | --- | --- | --- |
| **1. Fundação: Tipos, Schema, Services** | 21 | 13 | 34 | 5 |
| **2. Components Primitivos Novos** | 13 | 8 | 21 | 3 |
| **3. CRUD Aconselhados + Sessões** | 21 | 21 | 42 | 6 |
| **4. Planos de Tratamento + Referências** | 21 | 13 | 34 | 5 |
| **5. Notas SOAP + Evolução + Relatórios** | 13 | 13 | 26 | 4 |
| **6. Dashboards + Navegação + Integração** | 13 | 13 | 26 | 4 |
| **7. LGPD, Segurança, Testes** | 13 | 8 | 21 | 3 |
| **8. Polimento, Deploy, Documentação** | 8 | 5 | 13 | 2 |
| **TOTAL** | **123** | **94** | **217** | **~32 dias** |

> **Nota:** 1 SP ≈ 0,5 dia/homem. Estimativa conservadora incluindo buffer 20%.

---

## 5. Métricas de Sucesso (KPIs)

### 5.1 Métricas Técnicas
- [ ] **Cobertura de testes** ≥ 80% (unit + integration)
- [ ] **Build time** < 3 min (React), < 30s (estático)
- [ ] **Bundle size** < 500 KB gzipped (React), < 200 KB (estático)
- [ ] **Lighthouse** ≥ 90 (Performance, A11y, Best Practices, SEO)
- [ ] **Zero vulnerabilidades** `npm audit` / `OWASP`
- [ ] **LGPD compliance** 100% (checklist validado)

### 5.2 Métricas de Produto
- [ ] **Terminologia** 100% consistente ("conselheiro bíblico", "aconselhado", "sessão")
- [ ] **Funcionalidades pastorais removidas** 100% (sem dead code)
- [ ] **Novas funcionalidades** 100% implementadas e testadas
- [ ] **Migração de dados** automática e reversível
- [ ] **Offline-first** funcional em ambos alvos

---

## 6. Roadmap de Entregas (Lifecycle)

### Sprint 1-2 (Semanas 1-2): Fundação
- [ ] Tipos TypeScript + interfaces Zod
- [ ] Supabase migrations + RLS
- [ ] localStorage schema versionado + migração
- [ ] Services base (CRUD genérico)

### Sprint 3-4 (Semanas 3-4): Core Domain
- [ ] CRUD Aconselhados (React + Estático)
- [ ] CRUD Sessões de Aconselhamento
- [ ] Componentes: `CounseleeCard`, `SessionCard`, `SessionForm`
- [ ] Hooks: `useAconselhados`, `useSessoes`

### Sprint 5-6 (Semanas 5-6): Tratamento & Referências
- [ ] Plano de Tratamento (CRUD, versionamento, PDF)
- [ ] Base de Referências Bíblicas (busca, favoritos, categorias)
- [ ] Componentes: `TreatmentPlanCard`, `BiblicalRefCard`, `ReferenceSearch`
- [ ] Exportação PDF de plano/sessão

### Sprint 7-8 (Semanas 7-8): Clínico & LGPD
- [ ] Editor SOAP/DAO estruturado
- [ ] Checklists PHQ-9, GAD-7, Risco Suicida
- [ ] Consentimento digital + auditoria
- [ ] Criptografia client-side (dados sensíveis)
- [ ] Relatórios anonimizados para supervisão

### Sprint 9-10 (Semanas 9-10): Integração & Polish
- [ ] Dashboards unificados (Conselheiro + Aconselhado)
- [ ] Navegação, roteamento, deep links
- [ ] Modo offline + sincronização
- [ ] Testes E2E (Playwright/Vitest)
- [ ] Build APK + GitHub Pages deploy

### Sprint 11 (Semana 11): Validação & Entrega
- [ ] Auditoria LGPD externa
- [ ] Testes de usabilidade com conselheiros reais
- [ ] Documentação técnica + manual do usuário
- [ ] Release notes + migração guiada

---

## 7. Checklist de Validação Final (Definition of Done)

### Por Feature
- [ ] TypeScript strict mode passa
- [ ] Testes unitários ≥ 80% cobertura
- [ ] Testes de integração (API + UI)
- [ ] A11y: WCAG 2.1 AA (axe-core)
- [ ] LGPD: consentimento, criptografia, retenção, exclusão
- [ ] Offline-first: funciona sem rede, sincroniza ao reconectar
- [ ] Responsivo: mobile (375px), tablet (768px), desktop (1440px)
- [ ] Tema escuro/claro consistente
- [ ] Internacionalização pt-BR (futuro: en, es)

### Por Release
- [ ] `npm run typecheck` ✅
- [ ] `npm run test` ✅
- [ ] `npm run build` ✅
- [ ] `npm run check:static` ✅
- [ ] `npm run apk:generate` ✅ (React)
- [ ] GitHub Pages deploy ✅ (estático)
- [ ] Smoke test em device real (Android + iOS PWA)

---

## 8. Decisões Arquiteturais Registradas (ADR)

| ADR | Decisão | Justificativa |
| --- | --- | --- |
| **ADR-001** | Manter dual implementation (React + Estático) | Público-alvo diferente: conselheiros (React/APK) vs aconselhados (Web/PWA) |
| **ADR-002** | localStorage criptografado (Web Crypto API) no estático | LGPD exige proteção de dados sensíveis em client-side |
| **ADR-003** | Supabase RLS por `conselheiro_id` + `aconselhado_id` | Isolamento total de dados; multi-tenancy nativo |
| **ADR-004** | Notas SOAP com assinatura digital (Web Crypto) | Validade jurídica/ética; rastreabilidade |
| **ADR-005** | Referências bíblicas como JSON local (estático) + Postgres (React) | Offline-first; busca full-text via FTS5 (SQLite WASM) ou pg_trgm |
| **ADR-006** | Migração automática de `pastorhub_*` → `conselheirohub_*` keys | Zero-downtime para usuários existentes; rollback automático se falhar |

---

## 9. Próximos Passos Imediatos

1. **Criar branch `feat/conselheirohub-transform`** (protegida, PR obrigatório)
2. **Configurar Supabase project** novo ou schema separado (`conselheirohub_*`)
3. **Executar script de inventário** para mapear todas as strings "pastor*" no código
4. **Criar tipos TypeScript** em `src/types/` (aconselhado, sessao, plano, referencia)
5. **Iniciar ADR-002/003** — protótipo de criptografia + RLS

---

> **Documento vivo** — Atualizar a cada sprint. Versão no Git: `docs/architecture/IMPACT-ANALYSIS.md`