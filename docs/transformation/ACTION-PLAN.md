# Plano de Ação — Transformação PastorHub → ConselheiroHub

> **Baseado em:** `IMPACT-ANALYSIS.md`  
> **Metodologia:** Sprints de 1 semana, definição de pronto rigorosa, validação contínua  
> **Branching:** `feat/conselheirohub-transform` → `main` via PRs pequenos e frequentes

---

## Fase 0: Preparação (Semana 0 — 2 dias)

| # | Atividade | Responsável | Critério de Pronto |
|---|-----------|-------------|---------------------|
| 0.1 | Criar branch `feat/conselheirohub-transform` com branch protection | Tech Lead | PR requer 1 review + CI verde |
| 0.2 | Provisionar projeto Supabase `conselheirohub` (ou schema isolado) | Backend | Projeto acessível, RLS habilitado |
| 0.3 | Executar script de inventário de terminologia pastoral | Dev | `TERMINOLOGY-INVENTORY.json` gerado |
| 0.4 | Criar `src/types/` + `pastorhub-static/js/types.js` (JSDoc) | Dev | Estrutura de pastas pronta |
| 0.5 | ADR-002/003: Spike criptografia + RLS (2h timebox) | Dev | PoC funcionando em branch separado |

**Entregável:** Branch base + infra pronta + inventário completo.

---

## Fase 1: Fundação — Tipos, Schema, Services (Sprints 1-2)

### Sprint 1 (Semana 1): TypeScript + Supabase Schema

| Task ID | Descrição | Arquivos | SP | DoD |
|---------|-----------|----------|----|-----|
| T1.1 | Criar `src/types/aconselhado.ts` com Zod schema | `src/types/aconselhado.ts` | 3 | `zod` valida; testes unitários passam |
| T1.2 | Criar `src/types/sessao.ts` (SessaoAconselhamento) | `src/types/sessao.ts` | 3 | Enum `TipoSessao`: inicial/retorno/crise/emergencia |
| T1.3 | Criar `src/types/planoTratamento.ts` | `src/types/planoTratamento.ts` | 3 | Versionamento semântico (major/minor/patch) |
| T1.4 | Criar `src/types/referenciaBiblica.ts` | `src/types/referenciaBiblica.ts` | 2 | Busca por tema, categoria, aplicação |
| T1.5 | Criar `src/types/index.ts` (barrel export) | `src/types/index.ts` | 1 | Imports limpos: `import type { Aconselhado } from '@/types'` |
| T1.6 | Migration Supabase: `create_table_aconselhados.sql` | `supabase/migrations/001_aconselhados.sql` | 3 | RLS: `conselheiro_id = auth.uid()` |
| T1.7 | Migration Supabase: `create_table_sessoes.sql` | `supabase/migrations/002_sessoes.sql` | 3 | FK aconselhado_id, índices, RLS |
| T1.8 | Migration Supabase: `create_table_planos.sql` | `supabase/migrations/003_planos.sql` | 2 | FK aconselhado_id, versão JSONB |
| T1.9 | Migration Supabase: `create_table_referencias.sql` | `supabase/migrations/004_referencias.sql` | 2 | FTS (pg_trgm) em `tema`, `aplicacao` |
| T1.10 | Migration Supabase: `create_table_consentimentos.sql` | `supabase/migrations/005_consentimentos.sql` | 2 | Auditoria imutável (append-only) |
| T1.11 | `src/lib/supabaseService.ts` — métodos genéricos CRUD + RLS helpers | `src/lib/supabaseService.ts` | 5 | `getById`, `list`, `create`, `update`, `delete`, `subscribe` |
| T1.12 | `src/lib/crypto.ts` — Web Crypto API wrapper (estático + React) | `src/lib/crypto.ts`, `pastorhub-static/js/crypto.js` | 3 | `encrypt`, `decrypt`, `deriveKey`, `sign`, `verify` |

### Sprint 2 (Semana 2): localStorage Schema + Migração + Services Específicos

| Task ID | Descrição | Arquivos | SP | DoD |
|---------|-----------|----------|----|-----|
| T2.1 | `pastorhub-static/js/storage-schema.js` — schema versionado (v1→v2) | `pastorhub-static/js/storage-schema.js` | 3 | `migrate(v1→v2)` automática no load |
| T2.2 | `src/lib/storage.ts` — wrapper tipado localStorage (React) | `src/lib/storage.ts` | 2 | Schema Zod valida no read/write |
| T2.3 | `src/services/aconselhadoService.ts` | `src/services/aconselhadoService.ts` | 3 | CRUD + busca + sync queue |
| T2.4 | `src/services/sessaoService.ts` | `src/services/sessaoService.ts` | 3 | CRUD + filtro por aconselhado + status |
| T2.5 | `src/services/planoService.ts` | `src/services/planoService.ts` | 3 | Versionamento + PDF export |
| T2.6 | `src/services/referenciaService.ts` | `src/services/referenciaService.ts` | 2 | Busca full-text + favoritos |
| T2.7 | `pastorhub-static/js/services.js` — API unificada estático | `pastorhub-static/js/services.js` | 5 | Mesmo interface do React (Promise-based) |
| T2.8 | Testes de integração services (Vitest + MSW) | `src/services/__tests__/*.test.ts` | 5 | Cobertura ≥ 80%; mocks Supabase + IndexedDB |

**Entregável Fase 1:** Types completos, Supabase pronto, Services testados, migração localStorage funcional.

---

## Fase 2: Componentes Primitivos Novos (Sprint 3)

| Task ID | Componente | Localização | SP | DoD |
|---------|------------|-------------|----|-----|
| T3.1 | `CounseleeCard` — card de aconselhado (avatar, nome, risco, última sessão) | `src/components/ui/counselee-card.tsx` | 2 | `data-slot="counselee-card"`; acessível |
| T3.2 | `SessionCard` — card de sessão (data, tipo, duração, status, risco) | `src/components/ui/session-card.tsx` | 2 | Variantes: `compact`/`full`; ações contextuais |
| T3.3 | `TreatmentPlanCard` — card de plano (progresso, próxima revisão, status) | `src/components/ui/treatment-plan-card.tsx` | 3 | Barra de progresso; ícones de risco |
| T3.4 | `BiblicalRefCard` — card de referência (tema, passagem, aplicação, tags) | `src/components/ui/biblical-ref-card.tsx` | 2 | Botão favoritar; copiar referência |
| T3.5 | `SOAPEditor` — editor estruturado S/O/A/P com validação | `src/components/ui/soap-editor.tsx` | 5 | `contenteditable` + toolbar; assinatura digital |
| T3.6 | `RiskAssessment` — componente PHQ-9/GAD-7/Risco Suicida | `src/components/ui/risk-assessment.tsx` | 3 | Scoring automático; alerta visual |
| T3.7 | `ProgressChart` — wrapper Recharts (React) / Chart.js (estático) | `src/components/ui/progress-chart.tsx` | 3 | Props: `data`, `type` (line/bar/radar) |
| T3.8 | `ConsentForm` — termo de consentimento LGPD assinável | `src/components/ui/consent-form.tsx` | 2 | Assinatura digital; versão; PDF |
| T3.9 | Estáticos: `js/ui-counselee.js`, `js/ui-session.js`, `js/ui-plan.js`, `js/ui-soap.js` | `pastorhub-static/js/ui-*.js` | 8 | Mesmo visual; `window.UI.*` namespace |

**Entregável Fase 2:** 8 primitives React + 4 módulos estáticos, testados isoladamente (Storybook opcional), documentados.

---

## Fase 3: CRUD Aconselhados + Sessões (Sprints 4-5)

### Sprint 4 (Semana 4): Aconselhados

| Task ID | Descrição | React | Estático | SP |
|---------|-----------|-------|----------|----|
| T4.1 | Lista de aconselhados (busca, filtros, paginação) | `AconselhadosList.tsx` | `Views.aconselhados` | 5 |
| T4.2 | Formulário novo/editar aconselhado (modal/drawer) | `AconselhadoForm.tsx` | `Actions.novo-aconselhado` | 5 |
| T4.3 | Detalhe do aconselhado (timeline, sessões, planos, documentos) | `AconselhadoDetail.tsx` | `Views.aconselhado-detalhe` | 5 |
| T4.4 | Consentimento LGPD integrado no cadastro | `ConsentForm` (reuso) | `ConsentForm` (reuso) | 2 |
| T4.5 | Hook `useAconselhados` (React) / `AconselhadosStore` (estático) | `hooks/useAconselhados.ts` | `js/stores/aconselhados.js` | 3 |
| T4.6 | Testes E2E: criar, editar, buscar, excluir, consentimento | Playwright/Vitest | Playwright | 5 |

### Sprint 5 (Semana 5): Sessões de Aconselhamento

| Task ID | Descrição | React | Estático | SP |
|---------|-----------|-------|----------|----|
| T5.1 | Agenda/Calendário de sessões (semana/mês/lista) | `SessoesCalendar.tsx` | `Views.sessoes` | 5 |
| T5.2 | Formulário nova sessão (tipo, duração, aconselhado, notas iniciais) | `SessaoForm.tsx` | `Actions.nova-sessao` | 5 |
| T5.3 | Detalhe da sessão + Editor SOAP | `SessaoDetail.tsx` + `SOAPEditor` | `Views.sessao-detalhe` | 5 |
| T5.4 | Avaliação de risco integrada (PHQ-9/GAD-7/Suicídio) | `RiskAssessment` (reuso) | `RiskAssessment` (reuso) | 3 |
| T5.5 | Status flow: agendada → em_andamento → realizada → cancelada | State machine (XState ou simples) | Mesmo | 2 |
| T5.6 | Hook `useSessoes` / `SessoesStore` | `hooks/useSessoes.ts` | `js/stores/sessoes.js` | 3 |
| T5.7 | Testes E2E: fluxo completo agendar → atender → evoluir → fechar | Playwright/Vitest | Playwright | 5 |

**Entregável Fase 3:** Gestão completa de aconselhados e sessões em ambos alvos, com LGPD e risco.

---

## Fase 4: Planos de Tratamento + Referências Bíblicas (Sprints 6-7)

### Sprint 6 (Semana 6): Planos de Tratamento

| Task ID | Descrição | React | Estático | SP |
|---------|-----------|-------|----------|----|
| T6.1 | Criar plano (objetivos, passagens base, tarefas, frequência) | `PlanoForm.tsx` | `Actions.novo-plano` | 5 |
| T6.2 | Versionamento semântico + diff visual entre versões | `PlanoVersionDiff.tsx` | `PlanoVersionDiff` | 3 |
| T6.3 | Acompanhamento: check-ins, marcos, alertas de revisão | `PlanoTracking.tsx` | `Views.plano-tracking` | 5 |
| T6.4 | Exportação PDF do plano (assinado pelo conselheiro/aconselhado) | `exportPlanoPDF.ts` | `exportPlanoPDF.js` | 3 |
| T6.5 | Vinculação sessão ↔ plano (auto-sugestão na sessão) | `SessaoForm` integração | `Actions.nova-sessao` | 2 |

### Sprint 7 (Semana 7): Base de Referências Bíblicas

| Task ID | Descrição | React | Estático | SP |
|---------|-----------|-------|----------|----|
| T7.1 | Seed inicial: 200+ referências categorizadas (JSON/SQL) | `supabase/seed/referencias.sql` | `js/data/referencias.json` | 3 |
| T7.2 | Busca: por texto, tema, categoria, aplicação, passagem | `ReferenciaSearch.tsx` | `Views.referencias` | 5 |
| T7.3 | Favoritos pessoais + coleções temáticas | `ReferenciaFavorites.tsx` | `Actions.favoritar-referencia` | 3 |
| T7.4 | "Prescrever" referência no plano de tratamento/sessão | Integração `PlanoForm` + `SessaoForm` | Idem | 2 |
| T7.5 | Exportação cartão de referência (PDF/imagem para WhatsApp) | `exportRefCard.ts` | `exportRefCard.js` | 2 |

**Entregável Fase 4:** Plano de tratamento versionado + base de referências pesquisável + integração.

---

## Fase 5: Clínico Avançado + LGPD Hardening (Sprints 8-9)

### Sprint 8 (Semana 8): Notas Clínicas + Relatórios

| Task ID | Descrição | React | Estático | SP |
|---------|-----------|-------|----------|----|
| T8.1 | Editor SOAP com templates (inicial, retorno, crise, alta) | `SOAPEditor` templates | `SOAPEditor` templates | 3 |
| T8.2 | Assinatura digital (Web Crypto) + timestamp confiável | `signNote.ts` | `signNote.js` | 3 |
| T8.3 | Relatório de evolução (PDF) — anonimizado para supervisão | `generateEvolutionReport.ts` | `generateEvolutionReport.js` | 5 |
| T8.4 | Dashboard de supervisão (casos ativos, alertas, pendências) | `SupervisionDashboard.tsx` | `AdminViews.supervisao` | 5 |
| T8.5 | Alertas automáticos: risco alto, sessão perdida, revisão vencida | `useAlerts.ts` / `AlertsStore.js` | `js/alerts.js` | 3 |

### Sprint 9 (Semana 9): LGPD + Segurança + Offline

| Task ID | Descrição | React | Estático | SP |
|---------|-----------|-------|----------|----|
| T9.1 | Criptografia client-side dados sensíveis (AES-GCM + PBKDF2) | `crypto.ts` (completo) | `crypto.js` (completo) | 5 |
| T9.2 | Consentimento granular (finalidade, retenção, compartilhamento) | `ConsentForm` v2 | `ConsentForm` v2 | 3 |
| T9.3 | Direito ao esquecimento: exclusão cascata + anonimização | `deleteAconselhado.ts` | `deleteAconselhado.js` | 3 |
| T9.4 | Auditoria imutável (append-only log em Supabase/IndexedDB) | `auditLog.ts` | `auditLog.js` | 3 |
| T9.5 | Sincronização offline-first (queue + conflict resolution) | `syncEngine.ts` | `syncEngine.js` | 5 |
| T9.6 | Biometria (Capacitor) / WebAuthn para acesso a dados sensíveis | `auth-biometric.ts` | N/A (PWA) | 3 |
| T9.7 | Penetration test básico (OWASP MASVS) | Checklist | Checklist | 2 |

**Entregável Fase 5:** Sistema clinicamente robusto, LGPD-compliant, offline-first, auditável.

---

## Fase 6: Integração, Polish, Deploy (Sprints 10-11)

### Sprint 10 (Semana 10): Dashboards + Navegação + UX

| Task ID | Descrição | React | Estático | SP |
|---------|-----------|-------|----------|----|
| T10.1 | Dashboard Conselheiro (estatísticas, alertas, ações rápidas) | `Dashboard.tsx` (rewrite) | `Views.dashboard` | 5 |
| T10.2 | Dashboard Aconselhado (progresso, próximas sessões, diário, materiais) | `AconselhadoDashboard.tsx` | `Views.usuario-home` (rewrite) | 5 |
| T10.3 | Navegação unificada (bottom nav mobile, sidebar desktop) | `App.tsx` + `Layout.tsx` | `app.js` + shells | 3 |
| T10.4 | Deep links: `conselheirohub://sessao/:id`, `conselheirohub://aconselhado/:id` | Capacitor deep links | PWA URL handlers | 2 |
| T10.5 | Onboarding: primeiro acesso, tutorial interativo, consentimento | `OnboardingFlow.tsx` | `OnboardingFlow.js` | 3 |
| T10.6 | Acessibilidade: WCAG 2.1 AA (foco, ARIA, contraste, teclado) | axe-core + manual | axe-core + manual | 3 |

### Sprint 11 (Semana 11): Testes Finais + Build + Documentação + Release

| Task ID | Descrição | Critério de Pronto |
|---------|-----------|---------------------|
| T11.1 | Testes E2E completos (Playwright): 10 fluxos críticos | 100% pass; CI verde |
| T11.2 | Testes de carga: 100 aconselhados, 500 sessões, offline/online | < 2s p95; sem memory leaks |
| T11.3 | Auditoria LGPD externa (checklist DPO) | Relatório assinado |
| T11.4 | `npm run typecheck && npm run test && npm run build` | Zero erros |
| T11.5 | `npm run check:static && npm run build:static` | Zero erros |
| T11.6 | `npm run apk:generate` → testar em device real (Android 10+) | APK instalável; biometria funciona |
| T11.7 | Deploy GitHub Pages (estático) + validação Lighthouse ≥ 90 | URL pública funcional |
| T11.8 | Documentação: `README.md`, `ARCHITECTURE.md`, `USER-GUIDE.md`, `API.md` | Publicado no repo |
| T11.9 | Release notes v2.0.0 + guia de migração usuários v1.x | Changelog + email template |
| T11.10 | Merge `feat/conselheirohub-transform` → `main` + tag `v2.0.0` | PR aprovado; CI verde; deploy automático |

---

## Rastreabilidade: Requisitos → Tasks

| Requisito (do usuário) | Tasks Relacionadas |
|------------------------|---------------------|
| Substituir "pastor" por "conselheiro bíblico" | T1.1-T1.5 (tipos), T3.1-T3.8 (UI), T4.1-T5.7 (features) |
| Remover sermões/palestras/visitas pastorais | T1.6-T1.10 (schema limpo), T3.x (sem componentes legado), T4-T5 (novas features) |
| Adicionar gestão de aconselhados | T4.1-T4.6 |
| Adicionar sessões de aconselhamento | T5.1-T5.7 |
| Adicionar plano de tratamento | T6.1-T6.5 |
| Adicionar base referências bíblicas | T7.1-T7.5 |
| Adicionar notas SOAP/evolução | T8.1-T8.3 |
| LGPD/compliance | T9.1-T9.7 |
| Offline-first | T2.1-T2.2, T9.5 |
| Build APK + GitHub Pages | T11.6-T11.7 |

---

## RACI Matrix

| Atividade | Tech Lead | Dev React | Dev Estático | Backend/Supabase | QA | DPO/Legal |
|-----------|-----------|-----------|--------------|------------------|-----|-----------|
| Planejamento + ADRs | R/A | C | C | C | I | I |
| Types + Schema | A | R | R | R | C | C |
| Services + Crypto | A | R | R | C | C | R |
| UI Primitives | A | R | R | I | C | I |
| Features (CRUD, Planos, Refs) | A | R | R | C | R | C |
| LGPD + Auditoria | A | C | C | C | C | R/A |
| Testes + CI | A | R | R | C | R | I |
| Build + Deploy | A | R | R | C | C | I |
| Documentação | A | R | R | C | C | C |

**Legenda:** R=Responsible, A=Accountable, C=Consulted, I=Informed

---

## Riscos e Mitigações (Registro Ativo)

| Risco | Prob. | Impacto | Detecção | Mitigação | Owner |
|-------|-------|---------|----------|-----------|-------|
| Supabase RLS complexo causa bugs de acesso | Média | Alto | Testes integração | Suite de testes RLS por role; revisão de código obrigatória | Backend |
| Criptografia client-side quebra em browsers antigos | Baixa | Alto | Canary deploy | Feature detection + fallback graceful; polyfill Web Crypto | Dev React/Estático |
| Migração localStorage falha para usuários existentes | Média | Crítico | Beta testers | Script idempotente + rollback automático + telemetria | Dev Estático |
| LGPD: DPO exige mudanças tardias | Média | Alto | Revisão semanal DPO | Envolver DPO desde Sprint 1; checklist contínuo | Tech Lead + DPO |
| Performance gráficos (muitos aconselhados) | Baixa | Médio | Testes carga | Virtualização + Web Workers + pagination | Dev React |
| Capacitor plugins (biometria, crypto) instáveis | Média | Médio | Device farm | Testes em 3+ devices; fallback PIN | Dev React |
| Escopo cresce (feature creep) | Alta | Médio | Sprint review | Change control: toda nova feature = nova task + estimativa + PO approval | Tech Lead |

---

## Critérios de Aceite por Sprint (Definition of Done)

| Sprint | Critérios Obrigatórios |
|--------|------------------------|
| 1-2 | `typecheck` ✅, `test` ✅, migrations aplicadas, services com 80% cobertura |
| 3 | 8 primitives React + 4 estáticos; Storybook/visual regression ✅ |
| 4-5 | CRUD completo aconselhados+sessões; E2E 5 fluxos; LGPD no cadastro |
| 6-7 | Planos versionados + PDF; Referências buscáveis + favoritos; integração sessão↔plano |
| 8-9 | SOAP assinado; relatórios anonimizados; criptografia ativa; offline sync; auditoria |
| 10 | Dashboards ambos perfis; navegação unificada; a11y AA; deep links; onboarding |
| 11 | **Tudo acima** + build APK + Pages deploy + Lighthouse ≥ 90 + auditoria LGPD assinada + docs + release notes |

---

## Comunicação e Rituais

| Ritual | Frequência | Participantes | Artefato |
|--------|------------|---------------|----------|
| Sprint Planning | Início de sprint | Todo time | Sprint Backlog no GitHub Projects |
| Daily Standup | Diário 9h | Devs + Tech Lead | Impedimentos no Slack |
| Sprint Review | Fim de sprint | Time + Stakeholders | Demo gravada + métricas |
| Retrospective | Fim de sprint | Time | Action items no repo |
| LGPD Check-in | Semanal | Tech Lead + DPO | Checklist atualizado |
| Code Review | Por PR | Mínimo 1 approver | PR template + checklist |

---

## Orçamento de Tempo (Resumo)

| Fase | Semanas | Dias Úteis | Buffer (20%) | Total |
|------|---------|------------|--------------|-------|
| 0. Preparação | 0.5 | 2 | 0.5 | 2.5 |
| 1. Fundação | 2 | 10 | 2 | 12 |
| 2. Primitivos | 1 | 5 | 1 | 6 |
| 3. CRUD Core | 2 | 10 | 2 | 12 |
| 4. Planos + Refs | 2 | 10 | 2 | 12 |
| 5. Clínico + LGPD | 2 | 10 | 2 | 12 |
| 6. Integração + Polish | 2 | 10 | 2 | 12 |
| **TOTAL** | **11.5** | **57** | **11.5** | **~68.5 dias** |

> Com 2 devs full-time + 0.5 backend + 0.25 DPO: **~8-9 semanas calendário**

---

## Próxima Ação Imediata

```bash
# 1. Criar branch protegida
git checkout -b feat/conselheirohub-transform
git push -u origin feat/conselheirohub-transform
# Configurar branch protection no GitHub: require PR + 1 review + CI

# 2. Executar inventário de terminologia
node tools/terminology-inventory.js > TERMINOLOGY-INVENTORY.json

# 3. Criar estrutura de types
mkdir -p src/types pastorhub-static/js/types
# ... criar arquivos base

# 4. Abrir PR #1 "chore: fundação types + schema supabase" com tasks T1.1-T1.12
```

---

> **Documento vivo** — Atualizar a cada Sprint Review. Versão no Git: `docs/project/ACTION-PLAN.md`