# Métricas e KPIs — Transformação PastorHub → ConselheiroHub

> **Objetivo:** Definir métricas quantificáveis para validar o sucesso da transformação  
> **Base:** `IMPACT-ANALYSIS.md` + `ACTION-PLAN.md`  
> **Frequência de coleta:** Contínua (CI/CD) + Semanal (Sprint Review) + Release (Go/No-Go)

---

## 1. Métricas Técnicas (Quality Gates)

### 1.1 Código & Build

| Métrica | Target | Ferramenta | Frequência | Ação se Falhar |
|---------|--------|------------|------------|----------------|
| **TypeScript strict mode** | 0 erros | `npm run typecheck` | Todo commit (pre-commit + CI) | Bloquear merge |
| **ESLint + Prettier** | 0 warnings/errors | `npm run lint` | Todo commit | Bloquear merge |
| **Testes unitários cobertura** | ≥ 80% (lines/branches/functions) | Vitest + c8 | Todo PR + CI | Bloquear merge se < 80% |
| **Testes integração cobertura** | ≥ 70% services/hooks | Vitest + MSW | Todo PR + CI | Bloquear merge se < 70% |
| **Testes E2E críticos** | 10/10 passing | Playwright | Nightly + Pre-release | Bloquear release |
| **Bundle size React (gzipped)** | < 500 KB | `vite build` + `gzip-size` | Todo build | Investigar se > 500 KB |
| **Bundle size Estático (gzipped)** | < 200 KB | `npm run build:static` | Todo build | Investigar se > 200 KB |
| **Build time React** | < 180s | CI timer | Todo build | Otimizar se > 180s |
| **Build time Estático** | < 30s | CI timer | Todo build | Otimizar se > 30s |
| **Vulnerabilidades npm audit** | 0 high/critical | `npm audit` | Diário (scheduled) | Corrigir em 24h (high), 1h (critical) |
| **Dependências desatualizadas** | 0 major behind | `npm outdated` | Semanal | Planejar atualização |

### 1.2 Performance (Lighthouse CI)

| Métrica | Target (Mobile) | Target (Desktop) | Frequência |
|---------|-----------------|------------------|------------|
| **Performance Score** | ≥ 90 | ≥ 95 | Todo PR (Lighthouse CI) |
| **Accessibility Score** | ≥ 95 | ≥ 98 | Todo PR |
| **Best Practices Score** | ≥ 90 | ≥ 95 | Todo PR |
| **SEO Score** | ≥ 90 | ≥ 95 | Todo PR |
| **LCP (Largest Contentful Paint)** | < 2.5s | < 1.5s | Todo PR |
| **FID / INP (Interaction to Next Paint)** | < 100ms | < 50ms | Todo PR |
| **CLS (Cumulative Layout Shift)** | < 0.1 | < 0.05 | Todo PR |
| **TTFB (Time to First Byte)** | < 600ms | < 300ms | Todo PR |

### 1.3 Acessibilidade (WCAG 2.1 AA)

| Critério | Target | Ferramenta | Frequência |
|----------|--------|------------|------------|
| **axe-core violations** | 0 critical/serious | axe-playwright | Todo PR |
| **Contraste mínimo** | 4.5:1 (texto), 3:1 (UI) | axe + manual | Todo PR |
| **Navegação teclado** | 100% funcional | Manual + axe | Sprint Review |
| **ARIA labels/roles** | 100% componentes interativos | axe + manual | Sprint Review |
| **Foco visível** | 100% elementos interativos | Manual | Sprint Review |
| **Screen reader (NVDA/VoiceOver)** | Sem bloqueios | Manual | Release |

### 1.4 Segurança & LGPD

| Métrica | Target | Ferramenta | Frequência |
|---------|--------|------------|------------|
| **Criptografia dados sensíveis** | 100% campos marcados | Code review + teste | Sprint Review |
| **Consentimento LGPD** | 100% usuários ativos | Dashboard admin | Diário |
| **Direito ao esquecimento** | < 24h para conclusão | Teste automatizado | Sprint Review |
| **Auditoria imutável** | 100% ações sensíveis logadas | Query Supabase/IndexedDB | Semanal |
| **Penetration test (OWASP MASVS L1)** | Pass | MobSF + manual | Release |
| **Biometria/WebAuthn funcional** | 100% devices suportados | Device farm | Release |

---

## 2. Métricas de Produto (Outcome)

### 2.1 Transformação Terminológica (Hard Requirement)

| Métrica | Target | Método de Medição | Frequência |
|---------|--------|-------------------|------------|
| **Ocorrências "pastor*" no código** | 0 (exceto comentários históricos) | `grep -r "pastor" --include="*.tsx" --include="*.js" src/ pastorhub-static/js/` | Todo PR |
| **Ocorrências "pastoral*" no código** | 0 | Idem | Todo PR |
| **Ocorrências "sermão*" no código** | 0 | Idem | Todo PR |
| **Ocorrências "pregar/pregado" no código** | 0 | Idem | Todo PR |
| **Ocorrências "visitação pastoral" no código** | 0 | Idem | Todo PR |
| **Ocorrências "caderno do pastor" no código** | 0 | Idem | Todo PR |
| **Termos novos implementados** | 100% (conselheiro bíblico, aconselhado, sessão, plano, referência) | Checklist manual | Sprint Review |

### 2.2 Funcionalidades Removidas (Hard Requirement)

| Funcionalidade Legada | Status Target | Validação |
|----------------------|---------------|-----------|
| Gerador de Sermões com IA | **REMOVIDO** | `grep -r "gerar.sermão\|generateSermon" src/ pastorhub-static/js/` = 0 |
| Caderno do Pastor (biblioteca) | **REMOVIDO** | `grep -r "caderno.do.pastor\|CadernoDoPastor" ...` = 0 |
| Tipos: Visitação, Oração, Pregação | **REMOVIDOS** | Enum `Atendimento['tipo']` não contém esses valores |
| Palestras/Estudos públicos | **REMOVIDOS** | `PalestrasIA.tsx` deletado; `Views.sermoes` removido |
| Assistente de Homilética | **REMOVIDO** | `abrir-assistente` action removida |
| Exportação PDF/TXT de sermões | **REMOVIDA** | `gerarHTMLImpressao`, `exportar-txt` removidos |
| Marcar/Desmarcar "Pregado" | **REMOVIDO** | Toggle status removido |
| Chat com pastores (usuário) | **REMOVIDO** | `PASTORS` array removido; `renderChatList` reescrito |
| Perfil "Pastor" no admin | **REMOVIDO** | `admin.js` Meet IA removido/reescrito |

### 2.3 Novas Funcionalidades Implementadas (Hard Requirement)

| Funcionalidade | Target | Validação |
|----------------|--------|-----------|
| **CRUD Aconselhados** | 100% (criar, listar, buscar, editar, excluir, consentimento) | E2E tests passing |
| **CRUD Sessões** | 100% (agendar, atender, evoluir SOAP, fechar, cancelar) | E2E tests passing |
| **Plano de Tratamento** | 100% (criar, versionar, acompanhar, exportar PDF) | E2E tests passing |
| **Base Referências Bíblicas** | 100% (seed 200+, buscar, favoritar, prescrever) | E2E tests passing |
| **Editor SOAP** | 100% (estruturado, templates, assinatura digital) | E2E tests passing |
| **Avaliação Risco (PHQ-9/GAD-7/Suicídio)** | 100% (scoring automático, alertas) | Unit tests + E2E |
| **Consentimento LGPD Granular** | 100% (finalidade, retenção, compartilhamento, revogação) | E2E tests passing |
| **Criptografia Client-side** | 100% (dados sensíveis AES-GCM, chaves derivadas PBKDF2) | Security test |
| **Sincronização Offline-first** | 100% (queue, conflict resolution, background sync) | E2E offline/online |
| **Relatórios Anonimizados Supervisão** | 100% (PDF, agregação, anonimização) | E2E tests passing |
| **Dashboard Conselheiro** | 100% (estatísticas, alertas, ações rápidas) | Visual regression |
| **Dashboard Aconselhado** | 100% (progresso, próximas sessões, diário, materiais) | Visual regression |
| **Biometria/WebAuthn (React/APK)** | 100% (fallback PIN) | Device farm test |

---

## 3. Métricas de Processo (Flow)

### 3.1 Velocity & Quality

| Métrica | Target | Frequência | Ação se Desviar |
|---------|--------|------------|-----------------|
| **Story Points/sprint** | Estável (±15%) | Sprint Review | Refinar estimativas; investigar blockers |
| **Bug escape rate** | < 5% (bugs em prod / total bugs) | Release | Melhorar testes; root cause analysis |
| **Lead time (PR → deploy)** | < 24h | CI/CD dashboard | Otimizar CI; reduzir tamanho PRs |
| **Cycle time (início task → done)** | < 3 dias | GitHub Projects | WIP limits; pair programming |
| **PR size (linhas alteradas)** | < 400 linhas/PR | GitHub | Dividir tasks; feature flags |
| **Code review time** | < 4h (median) | GitHub | Bot reminder; dedicar tempo |
| **Test flakiness** | 0% | CI dashboard | Fixar/quarentenar flaky tests imediatamente |

### 3.2 LGPD & Compliance Process

| Métrica | Target | Frequência | Responsável |
|---------|--------|------------|-------------|
| **DPO sign-off por sprint** | 100% sprints | Sprint Review | Tech Lead + DPO |
| **Data Protection Impact Assessment (DPIA)** | Concluída antes Sprint 5 | Sprint 5 | DPO |
| **Registro de tratamento (Art. 30 LGPD)** | Atualizado a cada release | Release | DPO |
| **Treinamento time em LGPD** | 100% time certificado | Início projeto | Tech Lead |

---

## 4. Métricas de Usuário (Pós-Release — Leading Indicators)

> **Coletadas via:** Analytics anonimizado (Plausible/Matomo self-hosted) + Feedback in-app + Supabase logs

### 4.1 Adoção (Semanas 1-4 pós-release)

| Métrica | Target Semana 1 | Target Semana 4 | Fonte |
|---------|-----------------|-----------------|-------|
| **Usuários ativos diários (DAU)** | > 50 | > 200 | Analytics |
| **Sessões criadas/dia** | > 20 | > 100 | Supabase |
| **Aconselhados cadastrados** | > 30 | > 150 | Supabase |
| **Planos de tratamento ativos** | > 10 | > 80 | Supabase |
| **Referências bíblicas favoritadas** | > 50 | > 300 | Supabase/localStorage |
| **Taxa de uso offline** | > 30% | > 40% | Service Worker logs |

### 4.2 Engajamento Clínico

| Métrica | Target | Fonte |
|---------|--------|-------|
| **Completude notas SOAP** | > 90% sessões têm S+O+A+P | Supabase |
| **Avaliação risco por sessão** | > 80% sessões têm PHQ-9 ou GAD-7 | Supabase |
| **Revisão plano no prazo** | > 75% planos revisados na data | Supabase |
| **Exportação PDF relatórios** | > 20% sessões geram relatório | Supabase |
| **Consentimento LGPD ativo** | 100% usuários ativos | Supabase |

### 4.3 Satisfação & Qualidade

| Métrica | Target | Método |
|---------|--------|--------|
| **NPS (Conselheiros)** | > 50 | Survey in-app (trimestral) |
| **NPS (Aconselhados)** | > 40 | Survey in-app (trimestral) |
| **Taxa de erro crítica** | < 0.1% sessões | Sentry/LogRocket |
| **Tempo médio resposta suporte** | < 4h | Helpdesk |
| **Solicitações "voltar ao pastor"** | 0 | Feedback categorizado |

---

## 5. Dashboard de Métricas (Single Source of Truth)

### 5.1 CI/CD Dashboard (GitHub Actions + Lighthouse CI)

```
┌─────────────────────────────────────────────────────────────┐
│                    CONSELHEIROHUB METRICS                    │
├─────────────────────────────────────────────────────────────┤
│  BUILD STATUS     │  ✅ PASSING  │  Last: 2m 34s            │
│  TYPECHECK        │  ✅ 0 errors │                            │
│  TESTS UNIT       │  ✅ 87% cov  │  1,247 tests               │
│  TESTS E2E        │  ✅ 10/10    │  Playwright v1.45          │
│  LIGHTHOUSE MOB   │  🟢 94/100   │  PWA: ✅                   │
│  LIGHTHOUSE DESK  │  🟢 98/100   │                            │
│  A11Y (axe)       │  ✅ 0 viol.  │  WCAG 2.1 AA               │
│  BUNDLE REACT     │  🟢 412 KB   │  gzipped                   │
│  BUNDLE STATIC    │  🟢 156 KB   │  gzipped                   │
│  NPM AUDIT        │  ✅ 0 high   │  Last: 2h ago              │
├─────────────────────────────────────────────────────────────┤
│  TERMINOLOGY      │  ✅ 0 pastor │  grep check passed        │
│  LEGACY FEATURES  │  ✅ 0 found  │  legacy grep passed       │
│  NEW FEATURES     │  🟡 12/15    │  T6.5, T7.5, T10.4 pending │
│  LGPD COMPLIANCE  │  🟢 DPO OK   │  Sprint 9 signed off      │
└─────────────────────────────────────────────────────────────┘
```

### 5.2 Sprint Dashboard (GitHub Projects)

| Sprint | SP Planned | SP Done | Bugs | LGPD | Deploy |
|--------|------------|---------|------|------|--------|
| 1      | 34         | 34      | 0    | ✅   | ✅     |
| 2      | 34         | 31      | 2    | ✅   | ✅     |
| 3      | 21         | 21      | 0    | ✅   | ✅     |
| 4      | 42         | 38      | 3    | ✅   | ✅     |
| 5      | 34         | 34      | 1    | ✅   | ✅     |
| 6      | 26         | —       | —    | ⏳   | ⏳     |

---

## 6. Alertas Automatizados (PagerDuty/Slack)

| Alerta | Condição | Severidade | Canal | Runbook |
|--------|----------|------------|-------|---------|
| **Build Failed** | Qualquer job CI falha | Critical | #dev-alerts | `RUNBOOK-build-failure.md` |
| **Test Regression** | Cobertura < 80% ou E2E falha | High | #dev-alerts | `RUNBOOK-test-regression.md` |
| **Lighthouse Drop** | Score < 90 (mobile) | Medium | #dev-alerts | `RUNBOOK-perf-regression.md` |
| **Terminologia Legada** | Grep detecta "pastor*" em PR | Critical | #dev-alerts + block merge | `RUNBOOK-terminology.md` |
| **LGPD Violation** | DPO flag em PR/Commit | Critical | #dev-alerts + #legal | `RUNBOOK-lgpd.md` |
| **Security Vuln** | `npm audit` high/critical | Critical | #dev-alerts + #security | `RUNBOOK-security.md` |
| **Prod Error Rate** | > 1% errors/5min (Sentry) | High | #oncall | `RUNBOOK-prod-errors.md` |
| **Sync Failures** | > 10% queue falhando/1h | High | #dev-alerts | `RUNBOOK-sync-failure.md` |

---

## 7. Validação de Release (Go/No-Go Checklist)

### 7.1 Pré-Release (Automatizado — CI)

- [ ] ✅ Todos os checks CI verdes (typecheck, lint, test, build, lighthouse, a11y)
- [ ] ✅ 0 ocorrências terminologia legada (`grep` check)
- [ ] ✅ 0 funcionalidades legadas detectadas
- [ ] ✅ 15/15 novas features com E2E passing
- [ ] ✅ Bundle sizes dentro do target
- [ ] ✅ `npm audit` 0 high/critical
- [ ] ✅ APK gerado e testado em 3+ devices (Firebase Test Lab)
- [ ] ✅ GitHub Pages deploy preview funcional
- [ ] ✅ Lighthouse ≥ 90 em preview URLs

### 7.2 Release Review (Manual — Squad + DPO)

- [ ] ✅ DPO sign-off: LGPD compliance verificado
- [ ] ✅ Security review: OWASP MASVS L1 checklist
- [ ] ✅ Acessibilidade: WCAG 2.1 AA validado manualmente
- [ ] ✅ UX Review: Fluxos críticos testados por 2+ pessoas
- [ ] ✅ Documentação atualizada: README, ARCHITECTURE, USER-GUIDE, API
- [ ] ✅ Release notes v2.0.0 redigidas + guia migração
- [ ] ✅ Rollback plan documentado e testado (feature flag `v1_compat`)

### 7.3 Pós-Release (Semanas 1-2)

- [ ] ✅ Monitoramento ativo: error rate < 0.1%, latency p95 < 2s
- [ ] ✅ DAU > 50 na semana 1
- [ ] ✅ 0 relatos de perda de dados / LGPD violation
- [ ] ✅ Feedback in-app: > 80% positivo
- [ ] ✅ Hotfixes ≤ 2 na primeira semana

---

## 8. Baseline Atual (Antes da Transformação)

| Métrica | Valor Atual | Target Pós-Transformação |
|---------|-------------|--------------------------|
| Ocorrências "pastor*" | ~47 | 0 |
| Ocorrências "pastoral*" | ~23 | 0 |
| Ocorrências "sermão*" | ~15 | 0 |
| Funcionalidades legadas ativas | 9 | 0 |
| Funcionalidades aconselhamento | 0 | 15 |
| Cobertura testes | ~45% | ≥ 80% |
| Lighthouse Mobile | ~72 | ≥ 90 |
| A11Y (axe violations) | ~12 serious | 0 |
| LGPD compliance | Parcial | 100% |
| Offline-first | Não | Sim |
| Criptografia client-side | Não | Sim |
| Biometria/WebAuthn | Não | Sim (React) |

---

## 9. Relatório de Métricas (Template Semanal)

```markdown
# Weekly Metrics Report — Week {{N}} ({{date}})

## Sprint {{N}} Status
- **SP Completed:** {{done}}/{{planned}} ({{pct}}%)
- **Bugs Introduced:** {{count}} ({{severity_breakdown}})
- **LGPD Sign-off:** ✅/❌
- **Deploy Preview:** {{url}}

## Quality Gates
| Gate | Status | Details |
|------|--------|---------|
| TypeScript | ✅/❌ | {{errors}} errors |
| Unit Tests | ✅/❌ | {{coverage}}% coverage |
| E2E Tests | ✅/❌ | {{passed}}/{{total}} |
| Lighthouse Mobile | ✅/❌ | {{score}} |
| A11Y (axe) | ✅/❌ | {{violations}} violations |
| Terminology Check | ✅/❌ | {{count}} legacy terms |
| Legacy Features | ✅/❌ | {{count}} detected |
| Bundle React | ✅/❌ | {{size}} KB gzipped |
| Bundle Static | ✅/❌ | {{size}} KB gzipped |

## Feature Progress
| Feature | Status | E2E | Notes |
|---------|--------|-----|-------|
| Aconselhados CRUD | 🟢/🟡/🔴 | ✅/❌ | |
| Sessões CRUD | 🟢/🟡/🔴 | ✅/❌ | |
| Planos Tratamento | 🟢/🟡/🔴 | ✅/❌ | |
| Referências Bíblicas | 🟢/🟡/🔴 | ✅/❌ | |
| Editor SOAP | 🟢/🟡/🔴 | ✅/❌ | |
| Avaliação Risco | 🟢/🟡/🔴 | ✅/❌ | |
| LGPD Consentimento | 🟢/🟡/🔴 | ✅/❌ | |
| Criptografia | 🟢/🟡/🔴 | ✅/❌ | |
| Offline Sync | 🟢/🟡/🔴 | ✅/❌ | |

## Risks & Blockers
- {{risk_1}} — {{mitigation}}
- {{risk_2}} — {{mitigation}}

## Next Week Focus
1. {{priority_1}}
2. {{priority_2}}
3. {{priority_3}}
```

---

## 10. Ferramentas de Coleta

| Métrica | Ferramenta | Configuração |
|---------|------------|--------------|
| Code Quality | GitHub Actions + ESLint + TypeScript + Vitest | `.github/workflows/ci.yml` |
| Coverage | Vitest + c8 + Codecov | `vitest.config.ts` |
| E2E | Playwright + GitHub Actions | `.github/workflows/e2e.yml` |
| Lighthouse | Lighthouse CI + GitHub Actions | `lighthouserc.json` |
| A11Y | axe-playwright + axe-core | `playwright.config.ts` |
| Bundle Size | `vite build` + `gzip-size` + `rollup-plugin-visualizer` | `vite.config.mts` |
| Security | `npm audit` + Snyk + OWASP Dependency Check | Scheduled workflow |
| Terminologia | Custom script `tools/terminology-check.js` | Pre-commit + CI |
| LGPD | Checklist manual + Supabase RLS tests | Sprint Review |
| Analytics | Plausible/Matomo (self-hosted, anonimizado) | `analytics.js` module |
| Error Tracking | Sentry (React) + Custom logger (Static) | `sentry.init()` |
| Performance | Web Vitals (React) + Performance Observer (Static) | `web-vitals.js` |

---

> **Documento vivo** — Atualizar targets conforme aprendizado. Versão no Git: `docs/project/METRICS.md`