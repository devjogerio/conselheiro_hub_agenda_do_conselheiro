# Roadmap de Ciclo de Vida — ConselheiroHub

> **Visão:** Transformar PastorHub na principal plataforma de aconselhamento bíblico do Brasil, com excelência clínica, conformidade LGPD e experiência offline-first.
> **Horizonte:** 18 meses (v2.0 → v3.0)
> **Atualização:** Trimestral (PI Planning)

---

## Visão Geral por Release

| Versão | Foco | Data Alvo | Status |
|--------|------|-----------|--------|
| **v2.0 "Fundação Clínica"** | Transformação core: terminologia, CRUD aconselhados/sessões, planos, referências, SOAP, LGPD, offline | **Mês 3** | 🟡 Em planejamento |
| **v2.1 "Excelência Operacional"** | Performance, automações, relatórios avançados, supervisão, integrações | **Mês 5** | 📋 Planejado |
| **v2.2 "Ecossistema Aconselhado"** | App do aconselhado (diário, materiais, progresso, comunicação), notificações push | **Mês 7** | 📋 Planejado |
| **v2.3 "Inteligência Clínica"** | IA assistiva (sugestão passagens, análise sentimento, alertas preditivos), benchmarking | **Mês 10** | 📋 Planejado |
| **v3.0 "Plataforma Multi-tenant"** | Organizações/igrejas, multi-conselheiro, marketplace referências, API pública | **Mês 18** | 📋 Visão |

---

## v2.0 "Fundação Clínica" — Mês 1-3 (Detalhado)

### Sprint 1-2: Fundação Técnica (Semanas 1-2)
- [ ] Types TypeScript + Zod schemas (aconselhado, sessão, plano, referência, consentimento)
- [ ] Supabase schema + RLS policies + migrations + seed referências (200+)
- [ ] Services CRUD genéricos + crypto wrapper (Web Crypto API)
- [ ] localStorage schema versionado + migração automática v1→v2
- [ ] CI/CD: typecheck, lint, test, build, lighthouse, a11y, terminology-check

### Sprint 3: Primitivos UI (Semana 3)
- [ ] 8 componentes React: `CounseleeCard`, `SessionCard`, `TreatmentPlanCard`, `BiblicalRefCard`, `SOAPEditor`, `RiskAssessment`, `ProgressChart`, `ConsentForm`
- [ ] 4 módulos estáticos equivalentes
- [ ] Design tokens: cores de risco (high/medium/low), ícones clínicos

### Sprint 4-5: Core Domain (Semanas 4-5)
- [ ] **Aconselhados:** List, Form, Detail, Consentimento LGPD granular
- [ ] **Sessões:** Calendar/Agenda, Form, Detail + SOAPEditor, RiskAssessment, Status flow
- [ ] Hooks: `useAconselhados`, `useSessoes` + stores estáticos
- [ ] E2E: 5 fluxos críticos passing

### Sprint 6-7: Tratamento + Referências (Semanas 6-7)
- [ ] **Planos:** Form (objetivos, passagens, tarefas, frequência), Versionamento semântico, Tracking, Export PDF
- [ ] **Referências:** Seed 200+, Busca full-text (tema/categoria/aplicação), Favoritos, Prescrição em plano/sessão, Export card
- [ ] Integração: Sessão sugere plano ativo; Plano sugere referências

### Sprint 8-9: Clínico Avançado + LGPD Hardening (Semanas 8-9)
- [ ] SOAP Templates (inicial, retorno, crise, alta) + Assinatura digital (Web Crypto)
- [ ] Relatórios anonimizados para supervisão (PDF)
- [ ] Dashboard supervisão (casos ativos, alertas, pendências)
- [ ] Alertas automáticos: risco alto, sessão perdida, revisão vencida
- [ ] Criptografia client-side completa (AES-GCM + PBKDF2)
- [ ] Consentimento granular v2 + Direito ao esquecimento (exclusão cascata)
- [ ] Auditoria imutável (append-only log)
- [ ] Sync Engine offline-first (queue + conflict resolution + background sync)
- [ ] Biometria (Capacitor) / WebAuthn (PWA) para dados sensíveis

### Sprint 10-11: Integração + Polish + Release (Semanas 10-11)
- [ ] **Dashboard Conselheiro:** Stats, alertas, ações rápidas, deep links
- [ ] **Dashboard Aconselhado:** Progresso, próximas sessões, diário, materiais
- [ ] Navegação unificada (bottom nav mobile, sidebar desktop)
- [ ] Onboarding interativo + consentimento first-run
- [ ] Acessibilidade WCAG 2.1 AA (axe + manual)
- [ ] Testes E2E completos (10 fluxos) + Carga (100 aconselhados, 500 sessões)
- [ ] Auditoria LGPD externa (DPO sign-off)
- [ ] Build APK + Device farm (3+ devices) + GitHub Pages deploy
- [ ] Lighthouse ≥ 90 + Documentação completa + Release notes v2.0.0

---

## v2.1 "Excelência Operacional" — Mês 4-5

### Tema: Automação, Qualidade de Dados, Supervisão

| Epic | Histórias Principais | Valor |
|------|---------------------|-------|
| **Automações Clínicas** | Lembretes automáticos (WhatsApp/Email/Push), Agendamento recorrente, Pré-preenchimento SOAP por template, Detecção de padrões de risco | Reduzir admin 40% |
| **Qualidade de Dados** | Validação cruzada (sessão sem plano ativo → warning), Deduplicação aconselhados, Auditoria completude prontuário, Exportação estruturada (JSON/CSV/FHIR) | Confiabilidade 99.9% |
| **Supervisão Avançada** | Dashboard tempo real, Relatórios comparativos (pares), Assinatura digital supervisor, Trilha de auditoria imutável | Governança clínica |
| **Integrações** | Calendário (Google/Outlook), WhatsApp Business API, E-mail transacional (SendGrid/SES), Backup automático (S3/Wasabi) | Ecossistema |
| **Performance** | Virtualização listas (1000+ itens), Lazy loading módulos, Service Worker otimizado, Bundle splitting, Índices Supabase | < 1s LCP |

### Métricas de Sucesso v2.1
- Tempo médio criação sessão: < 60s
- Taxa completude prontuário: > 95%
- Uptime: 99.9%
- Zero vulnerabilidades críticas
- NPS conselheiros: > 60

---

## v2.2 "Ecossistema Aconselhado" — Mês 6-7

### Tema: Empoderamento do Aconselhado, Engajamento Contínuo

| Epic | Histórias Principais | Valor |
|------|---------------------|-------|
| **Diário Espiritual** | Entradas privadas (criptografadas), Compartilhamento seletivo com conselheiro, Prompts guiados (gratidão, confissão, louvor), Exportação PDF | Adesão terapia |
| **Materiais Personalizados** | Biblioteca referências "prescritas", Áudios devocionais, Planos de leitura bíblica, Checklists aplicação prática | Continuidade |
| **Progresso Visual** | Gráficos evolução (humor, ansiedade, espiritual), Marcos celebrados, Certificados conquistas, Compartilhamento opcional | Motivação |
| **Comunicação Segura** | Chat criptografado E2E (consilheiro↔aconselhado), Pedidos de oração estruturados, Agendamento self-service, Lembretes push | Acesso |
| **Onboarding Aconselhado** | Tour guiado, Consentimento LGPD simplificado, Configuração biometria, Tutorial diário | Ativação |

### Métricas de Sucesso v2.2
- % Aconselhados ativos semanalmente: > 60%
- Entradas diário/semana: > 3
- Taxa resposta chat: < 2h
- Retenção 30 dias: > 70%
- NPS aconselhados: > 50

---

## v2.3 "Inteligência Clínica" — Mês 8-10

### Tema: IA Assistiva, Preditividade, Benchmarking Ético

| Epic | Histórias Principais | Valor |
|------|---------------------|-------|
| **IA Sugestão Passagens** | Dado tema/sintoma → top 5 passagens com aplicação prática, RAG sobre base referências + comentários bíblicos públicos, Feedback loop (útil/não útil) | Qualidade atendimento |
| **Análise Sentimento SOAP** | NLP em notas (anonimizadas) → detectar: desesperança, raiva, culpa, progresso, estabilidade, Alertas sutis para conselheiro | Detecção precoce |
| **Predição Risco** | Modelo leve (on-device TensorFlow.js): PHQ-9/GAD-7 trajectory → risco recaída/agravamento, Explicabilidade (SHAP values) | Segurança |
| **Benchmarking Anonimizado** | Agregação diferencial privacy: taxa melhora por protocolo, duração média tratamento, eficácia passagens/temas, Comparação percentis (sem identificação) | Evidência baseada |
| **Assistente Preparação Sessão** | Resumo último atendimento + alertas + sugestões passagens + tarefas pendentes → "Briefing 1-min" | Eficiência |

### Princípios Éticos IA (Non-negotiáveis)
1. **Human-in-the-loop:** IA apenas sugere; conselheiro decide
2. **On-device first:** Dados sensíveis não saem do dispositivo
3. **Transparência:** Explicar *por que* a sugestão foi feita
4. **Opt-out:** Conselheiro/aconselhado pode desativar 100%
5. **Auditoria:** Log de todas interações IA para revisão ética
6. **Viés:** Testes contínuos por gênero, idade, denominação, região

### Métricas de Sucesso v2.3
- Precisão sugestão passagens (útil): > 80%
- Antecipação alertas risco: > 70% casos (7 dias antes)
- Adoção briefing IA: > 60% sessões
- Satisfação IA (survey): > 4.0/5.0
- Zero incidentes éticos IA

---

## v3.0 "Plataforma Multi-tenant" — Mês 11-18

### Tema: Escala Organizacional, Ecossistema, Sustentabilidade

| Epic | Histórias Principais | Valor |
|------|---------------------|-------|
| **Multi-organização** | Tenant isolation (igrejas, clínicas, missões), Admin organizacional (gestão conselheiros, roles, políticas), Billing por assento/usage, SSO (SAML/OIDC), Custom branding | Escala B2B |
| **Colaboração Conselheiros** | Casos compartilhados (com consentimento), Supervisão em grupo, Discussão de casos anonimizados, Biblioteca organizacional referências | Qualidade coletiva |
| **Marketplace Referências** | Autores/publicadores submetem materiais, Curadoria editorial, Licenciamento (CC BY, royalty), Revenue share | Sustentabilidade conteúdo |
| **API Pública + Webhooks** | REST/GraphQL para integrações, Webhooks eventos (sessão.created, risco.detectado), SDK React Native/Flutter, Documentação OpenAPI | Ecossistema dev |
| **Analytics Avançado** | BI embeddado (Metabase/Superset), Dashboards personalizáveis, Exportação programada, Alertas de negócio | Decisão baseada em dados |
| **Compliance Avançado** | SOC 2 Type II, ISO 27001, HIPAA readiness (se expandir), LGPD DPO-as-a-service para tenants | Enterprise ready |

### Métricas de Sucesso v3.0
- Organizações ativas: > 50
- Conselheiros na plataforma: > 500
- Aconselhados atendidos: > 10.000
- Receita recorrente (MRR): R$ 100k+
- Churn organizacional: < 5%/ano
- NPS organizacional: > 70

---

## Dependências Entre Releases

```mermaid
graph LR
    v20[v2.0 Fundação] --> v21[v2.1 Excelência]
    v20 --> v22[v2.2 Ecossistema Aconselhado]
    v21 --> v23[v2.3 IA Clínica]
    v22 --> v23
    v21 --> v30[v3.0 Multi-tenant]
    v22 --> v30
    v23 --> v30
```

- **v2.1 e v2.2 podem rodar em paralelo** (squads separados)
- **v2.3 requer v2.1 (dados estruturados) + v2.2 (volume aconselhados)**
- **v3.0 requer todos anteriores estáveis + compliance enterprise**

---

## Capacidade & Team Topology

| Squad | Foco | Composição | Releases |
|-------|------|------------|----------|
| **Squad Fundação** | Core domain, LGPD, Offline, Infra | 2 Dev (1 React, 1 Static) + 0.5 Backend + 0.25 DPO | v2.0, v2.1 |
| **Squad Aconselhado** | App usuário, Diário, Materiais, Push | 1 Dev React + 1 Dev Static + 0.5 Designer | v2.2 |
| **Squad Inteligência** | IA, ML, Analytics, Benchmarking | 1 ML Engineer + 1 Dev Fullstack + 0.5 Ética | v2.3 |
| **Squad Plataforma** | Multi-tenant, Billing, API, Compliance | 2 Dev Backend + 1 DevOps + 0.5 Sec | v3.0 |
| **Platform Team** (transversal) | CI/CD, Design System, Observabilidade, Segurança | 1 DevOps + 1 Frontend Architect | Todas |

> **Princípio:** *Team Topologies* — Stream-aligned squads + Enabling team (Platform)

---

## Orçamento Estimado (18 Meses)

| Categoria | v2.0 (3m) | v2.1 (2m) | v2.2 (2m) | v2.3 (3m) | v3.0 (8m) | Total |
|-----------|-----------|-----------|-----------|-----------|-----------|-------|
| Pessoal (devs, DPO, ML) | R$ 180k | R$ 120k | R$ 120k | R$ 180k | R$ 480k | R$ 1.08M |
| Infra (Supabase, Vercel, Sentry, Device Farm) | R$ 15k | R$ 10k | R$ 15k | R$ 25k | R$ 60k | R$ 125k |
| Ferramentas (Licenças, Auditoria, Certificações) | R$ 20k | R$ 10k | R$ 10k | R$ 30k | R$ 100k | R$ 170k |
| Contingência (15%) | R$ 32k | R$ 21k | R$ 22k | R$ 35k | R$ 96k | R$ 206k |
| **TOTAL** | **R$ 247k** | **R$ 161k** | **R$ 167k** | **R$ 270k** | **R$ 736k** | **R$ 1.58M** |

---

## Riscos Estratégicos & Mitigações

| Risco | Prob. | Impacto | Mitigação |
|-------|-------|---------|-----------|
| **Adoção baixa por conselheiros tradicionais** | Média | Alto | Onboarding presencial/vídeo; mentoria early adopters; casos de sucesso |
| **LGPD muda / ANPD nova regulamentação** | Baixa | Crítico | DPO retainer; arquitetura privacy-by-design; feature flags para compliance |
| **IA gera sugestão teologicamente inadequada** | Média | Alto | Curadoria humana inicial; feedback loop obrigatório; opt-out total; logs auditoria |
| **Concorrente grande entra (Google, Meta, Igreja grande)** | Baixa | Médio | Diferenciação: offline-first + LGPD nativo + teologia bíblica + comunidade |
| **Burnout time (escopo ambicioso)** | Alta | Médio | WIP limits; retrospectivas sérias; contratação antecipada; cut scope se necessário |
| **Supabase muda preços / limits** | Baixa | Médio | Abstração repository pattern; migração planejada para Postgres gerido (RDS/Cloud SQL) |
| **App Store / Play Store rejeita por "conteúdo sensível"** | Baixa | Alto | Documentação clínica clara; rating apropriado; apelação preparada; PWA fallback |

---

## Checkpoints de Decisão (Go/No-Go)

| Checkpoint | Critério | Decisão |
|------------|----------|---------|
| **Fim v2.0 Sprint 5** | Core domain funcional + LGPD básico | Continue → v2.1/v2.2 paralelos |
| **Fim v2.0 Sprint 11** | Release criteria 100% met | Launch v2.0 público |
| **Mês 5 (pós v2.1)** | DAU > 200, NPS > 60, 0 incidentes LGPD | Investir v2.2 + v2.3 |
| **Mês 7 (pós v2.2)** | Aconselhados ativos > 60%, retenção > 70% | Investir v2.3 pesado |
| **Mês 10 (pós v2.3)** | IA precisão > 80%, adoção > 60%, zero ético | Business case v3.0 |
| **Mês 14 (v3.0 beta)** | 10 orgs pilot, MRR > R$ 20k, churn < 10% | Launch v3.0 GA |

---

## Métricas Norteadoras (North Star Metrics)

| Fase | North Star Metric | Target |
|------|-------------------|--------|
| **v2.0** | **Sessões de aconselhamento completadas/semana** | > 500 |
| **v2.1** | **Tempo administrativo por sessão (min)** | < 15 |
| **v2.2** | **Aconselhados engajados semanalmente (%)** | > 60% |
| **v2.3** | **Alertas de risco antecipados validados (%)** | > 70% |
| **v3.0** | **Organizações ativas pagantes** | > 50 |

---

## Próximos Passos Imediatos (Esta Semana)

1. [ ] Aprovar roadmap com stakeholders
2. [ ] Definir squad Fundação (contratar/alocar 2 devs + 0.5 backend)
3. [ ] Provisionar Supabase project `conselheirohub-prod` + `staging`
4. [ ] Criar repo `conselheirohub` (ou branch protected no atual)
5. [ ] Agendar PI Planning v2.0 (2 dias, time completo + DPO)
6. [ ] Contratar DPO retainer (se não tiver interno)
7. [ ] Comprar licenças: Sentry, Playwright Cloud, Firebase Test Lab, Lighthouse CI
8. [ ] Criar `tools/terminology-inventory.js` + `tools/terminology-check.js` para CI

---

> **Documento vivo** — Revisado a cada PI Planning (trimestral). Versão no Git: `docs/strategy/ROADMAP.md`