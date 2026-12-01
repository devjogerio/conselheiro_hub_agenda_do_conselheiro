# Estratégia de Validação — ConselheiroHub v2.0

> **Objetivo:** Garantir que a transformação PastorHub → ConselheiroHub atenda requisitos funcionais, não-funcionais, clínicos, legais (LGPD) e de experiência do usuário.
> **Escopo:** Validação contínua (CI/CD) + Validação por Sprint + Validação de Release + Validação Pós-Produção

---

## 1. Pirâmide de Validação

```
                    ┌─────────────────────┐
                    │  Validação Pós-Prod │  ← Métricas reais, usuários reais
                    │  (Semanas 1-4)      │
                    └──────────┬──────────┘
                               │
                    ┌──────────▼──────────┐
                    │  Validação Release  │  ← Go/No-Go, E2E completo, LGPD, Security
                    │  (Sprint 11)        │
                    └──────────┬──────────┘
                               │
            ┌──────────────────┼──────────────────┐
            ▼                  ▼                  ▼
    ┌───────────────┐  ┌───────────────┐  ┌───────────────┐
    │ Validação     │  │ Validação     │  │ Validação     │
    │ Sprint        │  │ Sprint        │  │ Sprint        │
    │ (Funcional)   │  │ (Não-Func)    │  │ (Clínico/LGPD)│
    │ Semanal       │  │ (CI/CD)       │  │ (DPO + Ética) │
    └───────────────┘  └───────────────┘  └───────────────┘
            ▲                  ▲                  ▲
            └──────────────────┼──────────────────┘
                               │
                    ┌──────────▼──────────┐
                    │  Validação Contínua │  ← Pre-commit, PR checks, Terminology guard
                    │  (Todo Commit/PR)   │
                    └─────────────────────┘
```

---

## 2. Validação Contínua (Shift-Left)

### 2.1 Pre-Commit Hooks (Husky + lint-staged)

```json
// package.json - husky config
{
  "husky": {
    "hooks": {
      "pre-commit": "lint-staged",
      "commit-msg": "commitlint -E HUSKY_GIT_PARAMS"
    }
  },
  "lint-staged": {
    "*.{ts,tsx,js,jsx}": [
      "eslint --fix --max-warnings=0",
      "prettier --write",
      "node tools/terminology-check.js"
    ],
    "*.{css,scss,json,md}": [
      "prettier --write"
    ]
  }
}
```

### 2.2 Terminology Guard (Bloqueia Merge)

```javascript
// tools/terminology-check.js
// Executa em pre-commit + CI
// Falha se encontrar termos legados no código MODIFICADO no PR

const FORBIDDEN_TERMS = [
  { pattern: /\bpastor(al|es?|il)\b/i, replacement: "conselheiro bíblico" },
  { pattern: /\batendimento(s?)\b/i, replacement: "sessão(ões) de aconselhamento" },
  { pattern: /\bvisita(ç|c)ão pastoral\b/i, replacement: "visita de acompanhamento" },
  { pattern: /\bserm[ãa]o(s?)\b/i, replacement: "estudo(s) / material de apoio" },
  { pattern: /\bpregar\b/i, replacement: "realizar" },
  { pattern: /\bpregado\b/i, replacement: "realizado" },
  { pattern: /\bcaderno do pastor\b/i, replacement: "caderno do conselheiro" },
  { pattern: /\bovelha(s?)\b/i, replacement: "aconselhado(s)" },
  { pattern: /\bmembro(s?)\b/i, replacement: "aconselhado(s)" },
  { pattern: /\bhomilética\b/i, replacement: "aconselhamento bíblico" },
];

// Permite em: comentários, strings de migração, documentação histórica
const ALLOW_LIST = [
  /^\s*\/\//,           // comentários linha
  /^\s*\/\*/,           // comentários bloco
  /pastorhub_/i,        // localStorage keys legadas (migração)
  /TERMINOLOGY-INVENTORY/, // arquivo de inventário
  /CHANGELOG/,          // changelog histórico
];
```

### 2.3 PR Checks Obrigatórios (Branch Protection)

| Check | Tool | Threshold | Bloqueia Merge |
|-------|------|-----------|----------------|
| **TypeScript** | `tsc --noEmit` | 0 erros | ✅ |
| **ESLint** | `eslint --max-warnings=0` | 0 warnings | ✅ |
| **Prettier** | `prettier --check` | Formatado | ✅ |
| **Terminology** | `node tools/terminology-check.js` | 0 ocorrências | ✅ |
| **Unit Tests** | `vitest run --coverage` | ≥ 80% lines/branches/functions | ✅ |
| **Integration Tests** | `vitest run --project=integration` | ≥ 70% services | ✅ |
| **Build React** | `vite build` | Sucesso + bundle < 500KB gz | ✅ |
| **Build Static** | `npm run build:static` | Sucesso + bundle < 200KB gz | ✅ |
| **Lighthouse CI** | `lhci autorun` | Mobile ≥ 90, Desktop ≥ 95 | ✅ |
| **A11y (axe)** | `playwright test --project=a11y` | 0 critical/serious | ✅ |
| **npm audit** | `npm audit --audit-level=high` | 0 high/critical | ✅ |

---

## 3. Validação por Sprint (Semanal)

### 3.1 Sprint Review Checklist

#### Funcional (Product Owner + Squad)

- [ ] **User Stories Done:** Todas as stories do Sprint Backlog atendem DoD
- [ ] **Terminologia:** 0 termos legados nas novas features (grep manual + automatizado)
- [ ] **Funcionalidades Legadas:** Confirmado remoção completa (sermões, visitas, pregação, caderno pastor)
- [ ] **Novas Features:** CRUD Aconselhados, Sessões, Planos, Referências, SOAP, Risco, LGPD, Offline
- [ ] **Fluxos Críticos:** Demonstrados ao vivo (happy path + edge cases)
- [ ] **Dados de Teste:** Cenários realistas (aconselhados com histórico, risco alto, LGPD)
- [ ] **Acessibilidade:** Navegação teclado, screen reader (NVDA/VoiceOver), contraste

#### Não-Funcional (Tech Lead + DevOps)

- [ ] **Performance:** Lighthouse ≥ 90 mobile / 95 desktop no preview deploy
- [ ] **Bundle Size:** React < 500KB gz, Static < 200KB gz
- [ ] **Test Coverage:** Unit ≥ 80%, Integration ≥ 70%, E2E fluxos críticos 100%
- [ ] **Security:** `npm audit` 0 high/critical; OWASP MASVS L1 checklist parcial
- [ ] **Observabilidade:** Logs estruturados, métricas Prometheus, alertas configurados
- [ ] **Offline:** Service Worker funcional; sync queue testada (desconectar/conectar)

#### Clínico & LGPD (DPO + Conselheiro Consultor)

- [ ] **Consentimento:** Granular, versionado, revogável, auditável
- [ ] **Criptografia:** Dados sensíveis AES-GCM client-side; chaves PBKDF2
- [ ] **Direito ao Esquecimento:** Exclusão cascata testada (< 24h)
- [ ] **Auditoria:** Log imutável de acessos a dados sensíveis
- [ ] **SOAP:** Assinatura digital válida (Web Crypto verify)
- [ ] **Risco:** PHQ-9/GAD-7 scoring automático + alertas visuais
- [ ] **Relatórios:** Anonimização verificada (sem PII em relatórios supervisão)
- [ ] **DPIA:** Atualizada para novas features do sprint

### 3.2 Sprint Retrospective Actions

| Métrica | Target | Ação se Falhar |
|---------|--------|----------------|
| **Stories Done / Planned** | ≥ 85% | Refinar estimativas; reduzir WIP |
| **Bugs Escapados** | 0 critical, ≤ 2 major | Root cause; adicionar teste regressão |
| **Technical Debt** | ≤ 10% capacity | Alocar sprint tech debt a cada 3 sprints |
| **DPO Sign-off** | 100% sprints | Bloquear sprint review sem sign-off |

---

## 4. Validação de Release (Go/No-Go)

### 4.1 Release Candidate Checklist (Automatizado + Manual)

#### Fase 1: Pipeline Automatizado (CI/CD)

```yaml
# .github/workflows/release-validation.yml
# Disparado em tag v2.0.0-rc.*
jobs:
  full-regression:
    runs-on: ubuntu-latest
    steps:
      - checkout
      - setup-node
      - cache
      - install
      - run: npm run typecheck
      - run: npm run lint
      - run: npm run test:coverage
      - run: npm run test:e2e
      - run: npm run build
      - run: npm run build:static
      - run: npm run lighthouse:ci
      - run: npm run a11y:ci
      - run: npm run terminology:check
      - run: npm run legacy:check
      - run: npm run security:scan
      - run: npm run apk:generate
      - run: npm run deploy:preview
```

#### Fase 2: Validação Manual (Squad + DPO + Stakeholders)

| Área | Validador | Critério | Evidência |
|------|-----------|----------|-----------|
| **Funcional Completa** | PO + 2 Devs | 15/15 features E2E passing | TestRail/Zephyr report |
| **LGPD Compliance** | DPO | Checklist 100% + DPIA assinada | PDF assinado |
| **Segurança** | Sec Champion | OWASP MASVS L1 + Pen test básico | Relatório MobSF |
| **Acessibilidade** | UX + Dev | WCAG 2.1 AA manual + axe | Checklist preenchido |
| **Performance** | Tech Lead | Lighthouse ≥ 90/95 + Web Vitals p75 | Relatório Lighthouse CI |
| **Offline-First** | 2 Devs | 10 cenários offline/online | Vídeo + logs |
| **APK Android** | Mobile Dev | 3 devices (API 29, 31, 34) + biometria | Firebase Test Lab report |
| **GitHub Pages** | DevOps | Preview URL funcional + CSP ok | URL + headers check |
| **Documentação** | Tech Writer | README, ARCHITECTURE, USER-GUIDE, API, CHANGELOG | Links no repo |
| **Rollback Plan** | Tech Lead | Feature flag `v1_compat` testada | Runbook + vídeo |

#### Fase 3: Go/No-Go Meeting (30 min)

**Participantes:** Tech Lead, PO, DPO, Sec Champion, Mobile Dev, DevOps

**Decisão:**
- 🟢 **GO:** Todos critérios ✅, riscos conhecidos mitificados
- 🟡 **CONDITIONAL GO:** Itens menores com plano de correção ≤ 48h
- 🔴 **NO-GO:** Qualquer critério bloqueador ❌

**Artefato:** `RELEASE-DECISION-v2.0.0.md` assinado por todos

---

## 5. Validação Pós-Produção (Semanas 1-4)

### 5.1 Monitoramento Ativo (Dashboards + Alertas)

| Métrica | Target | Alerta | Runbook |
|---------|--------|--------|---------|
| **Error Rate (Sentry)** | < 0.1% | > 0.5% / 5min | `RUNBOOK-prod-errors.md` |
| **Latency p95 (API)** | < 500ms | > 2s / 5min | `RUNBOOK-latency.md` |
| **Crash Free Users (APK)** | > 99.5% | < 99% | `RUNBOOK-apk-crashes.md` |
| **Sync Success Rate** | > 98% | < 95% / 1h | `RUNBOOK-sync-failure.md` |
| **LGPD Violations** | 0 | Qualquer | `RUNBOOK-lgpd.md` (CRITICAL) |
| **DAU** | > 50 (semana 1) | < 20 / dia | `RUNBOOK-adoption.md` |
| **Sessões Criadas/Dia** | > 20 | < 10 / dia | `RUNBOOK-adoption.md` |

### 5.2 Coleta de Feedback Estruturado

#### In-App Feedback (Semana 1-2)
```typescript
// Disparado após 3 sessões completadas
const FEEDBACK_QUESTIONS = [
  { id: 'nps', type: 'nps', question: 'O quanto você recomendaria o ConselheiroHub a outro conselheiro?' },
  { id: 'terminology', type: 'single', question: 'A terminologia "conselheiro bíblico / aconselhado / sessão" está clara e natural?', options: ['Muito clara', 'Clara', 'Confusa', 'Prefiro os termos antigos'] },
  { id: 'workflow', type: 'multi', question: 'Quais fluxos mais lhe dão trabalho?', options: ['Cadastro aconselhado', 'Agendamento sessão', 'Editor SOAP', 'Plano tratamento', 'Busca referências', 'Relatórios', 'LGPD/Consentimento'] },
  { id: 'missing', type: 'text', question: 'O que está faltando para seu dia a dia?' },
  { id: 'bugs', type: 'text', question: 'Encontrou algum erro ou comportamento estranho?' },
];
```

#### Entrevistas Profundas (Semana 2-3)
- 5 conselheiros early adopters (30 min cada)
- Roteiro: workflow real, dores, sugestões, validação clínica
- Gravação + transcrição + análise temática

#### Validação Clínica Externa (Semana 3-4)
- 2 conselheiros seniores (não do time) revisam:
  - Qualidade notas SOAP geradas
  - Adequação planos de tratamento
  - Relevância referências bíblicas
  - Segurança avaliação risco
- Relatório: `CLINICAL-VALIDATION-v2.0.md`

### 5.3 Critérios de Estabilização (Fim Semana 4)

| Critério | Target | Ação se Falhar |
|----------|--------|----------------|
| **NPS Conselheiros** | > 40 | Sprint bugfix + UX improvements |
| **Taxa Erro Crítica** | < 0.1% | Hotfix imediato + postmortem |
| **Adoção DAU** | > 100 | Campanha onboarding + suporte dedicado |
| **LGPD Incidents** | 0 | Auditoria emergencial + correção |
| **Feedback "Termos Antigos"** | < 10% | Reforçar terminologia no onboarding |
| **Crash Free APK** | > 99.5% | Rollback APK + investigação |

---

## 6. Testes Específicos por Categoria

### 6.1 Testes de Terminologia (Automatizados)

```typescript
// tests/terminology.test.ts
describe('Terminologia ConselheiroHub', () => {
  const FORBIDDEN = [
    'pastor', 'pastoral', 'pastoris',
    'atendimento', 'atendimentos',
    'visitaçao pastoral', 'visitação pastoral',
    'sermão', 'sermoes', 'pregar', 'pregado',
    'caderno do pastor', 'ovelha', 'ovelhas',
    'membro', 'membros', 'homilética'
  ];

  FORBIDDEN.forEach(term => {
    test(`Não deve conter "${term}" no código fonte`, () => {
      const files = glob.sync('src/**/*.{ts,tsx}');
      const staticFiles = glob.sync('pastorhub-static/js/**/*.js');
      [...files, ...staticFiles].forEach(file => {
        const content = readFileSync(file, 'utf-8');
        // Permite em comentários, migrações, inventário
        const lines = content.split('\n').filter(l => 
          !l.trim().startsWith('//') && 
          !l.trim().startsWith('/*') &&
          !l.includes('pastorhub_') &&
          !file.includes('TERMINOLOGY-INVENTORY')
        );
        expect(lines.join('\n')).not.toMatch(new RegExp(term, 'i'));
      });
    });
  });

  test('Deve conter termos novos nas features', () => {
    const REQUIRED = [
      'conselheiro bíblico', 'aconselhado', 'aconselhada',
      'sessão de aconselhamento', 'plano de tratamento',
      'referência bíblica', 'nota SOAP', 'avaliação de risco'
    ];
    // Verifica se aparecem em componentes/labels das novas features
  });
});
```

### 6.2 Testes LGPD (Automatizados + Manuais)

```typescript
// tests/lgdpr.test.ts
describe('LGPD Compliance', () => {
  test('Consentimento granular: criar, versionar, revogar, auditar', async () => {
    // 1. Criar aconselhado com consentimento v1
    // 2. Atualizar para v2 (nova finalidade)
    // 3. Verificar histórico de versões
    // 4. Revogar uma finalidade
    // 5. Verificar que processamento para
    // 6. Verificar log de auditoria imutável
  });

  test('Criptografia client-side: dados sensíveis nunca em plaintext no storage', async () => {
    // 1. Salvar aconselhado com dados sensíveis
    // 2. Ler localStorage/IndexedDB diretamente
    // 3. Verificar que campos sensíveis são ciphertext
    // 4. Descriptografar via crypto.ts → plaintext correto
  });

  test('Direito ao esquecimento: exclusão cascata < 24h', async () => {
    // 1. Criar aconselhado com sessões, planos, referências, logs
    // 2. Solicitar exclusão
    // 3. Verificar que TODOS os dados relacionados removidos
    // 4. Verificar que logs de auditoria mantêm apenas hash anonimizado
    // 5. Medir tempo total < 24h
  });

  test('Relatórios anonimizados: zero PII', async () => {
    // 1. Gerar relatório de evolução para supervisão
    // 2. Verificar: sem nome, email, telefone, endereço, IP
    // 3. Verificar: IDs hasheados (não reversíveis)
    // 4. Verificar: dados agregados apenas
  });
});
```

### 6.3 Testes Clínicos (Validação de Domínio)

```typescript
// tests/clinical.test.ts
describe('Validação Clínica', () => {
  test('SOAP Editor: estrutura obrigatória S-O-A-P', () => {
    // Subjetivo: queixa principal, história presente
    // Objetivo: observações, sinais vitais, escalas (PHQ-9, GAD-7)
    // Avaliação: diagnóstico/impressão clínica, risco
    // Plano: condutas, referências, tarefas, próxima sessão
  });

  test('Risk Assessment: PHQ-9 scoring correto + alertas', () => {
    // 0-4: Mínimo → sem alerta
    // 5-9: Leve → alerta amarelo (monitorar)
    // 10-14: Moderado → alerta laranja (intervenção)
    // 15-19: Moderadamente grave → alerta vermelho (urgente)
    // 20-27: Grave → alerta crítico (emergência + protocolo suicídio)
    // Item 9 (pensamentos suicidas) > 0 → SEMPRE alerta crítico
  });

  test('Plano de Tratamento: objetivos SMART + revisão programada', () => {
    // Específico, Mensurável, Alcançável, Relevante, Temporal
    // Vinculado a passagens bíblicas
    // Tarefas semanais/quinzenais
    // Data de revisão automática
  });

  test('Referências Bíblicas: busca por aplicação prática retorna relevantes', () => {
    // Tema "ansiedade" → Fp 4:6-7, Mt 6:25-34, 1Pe 5:7, Sl 55:22
    // Tema "perdão" → Ef 4:32, Cl 3:13, Mt 18:21-35, Lc 15:11-32
    // Tema "luto" → 1Ts 4:13-18, Sl 23, 2Co 1:3-4, Ap 21:4
  });
});
```

### 6.4 Testes Offline-First (Automatizados)

```typescript
// tests/offline.test.ts
describe('Offline-First', () => {
  test('Criar sessão offline → sincronizar online', async () => {
    // 1. Desconectar rede (Service Worker + fetch mock)
    // 2. Criar aconselhado + sessão + nota SOAP
    // 3. Verificar queue local persistida
    // 4. Reconectar rede
    // 5. Verificar sync automática
    // 6. Verificar dados no Supabase
    // 7. Verificar resolução de conflitos (last-write-wins + manual)
  });

  test('Conflito: mesmo aconselhado editado offline em 2 devices', async () => {
    // 1. Device A: edita nome offline
    // 2. Device B: edita telefone offline
    // 3. Ambos online → sync
    // 4. Verificar merge automático (campos diferentes)
    // 5. Verificar log de conflito para auditoria
  });

  test('Queue persistida sobrevive a reinício app', async () => {
    // 1. Adicionar 5 operações na queue offline
    // 2. Fechar app / recarregar página
    // 3. Abrir app → queue intacta
    // 4. Online → sync processa tudo
  });
})
```

### 6.5 Testes de Carga (k6 / Artillery)

```javascript
// tests/load/k6-script.js
export const options = {
  stages: [
    { duration: '2m', target: 10 },   // Ramp up
    { duration: '5m', target: 50 },   // Carga normal
    { duration: '2m', target: 100 },  // Pico
    { duration: '5m', target: 100 },  // Sustentado
    { duration: '2m', target: 0 },    // Ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<2000'],     // 95% < 2s
    http_req_failed: ['rate<0.01'],        // < 1% erro
    checks: ['rate>0.99'],                 // 99% checks pass
  },
};

export default function () {
  // Cenários: login, listar aconselhados, criar sessão, salvar SOAP, buscar referências
  // Dados: 100 aconselhados, 500 sessões, 200 referências
}
```

---

## 7. Matriz de Rastreabilidade (Requirements → Tests)

| Requisito (User Story) | Testes Unitários | Testes Integração | Testes E2E | Testes Clínicos | Testes LGPD | Testes Offline | Testes Carga |
|------------------------|------------------|-------------------|------------|-----------------|-------------|----------------|--------------|
| **US-001: CRUD Aconselhados** | ✅ | ✅ | ✅ | - | ✅ | ✅ | ✅ |
| **US-002: CRUD Sessões** | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| **US-003: Editor SOAP** | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | - |
| **US-004: Avaliação Risco** | ✅ | ✅ | ✅ | ✅ | - | - | - |
| **US-005: Plano Tratamento** | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | - |
| **US-006: Referências Bíblicas** | ✅ | ✅ | ✅ | ✅ | - | ✅ | ✅ |
| **US-007: Consentimento LGPD** | ✅ | ✅ | ✅ | - | ✅ | ✅ | - |
| **US-008: Criptografia Client-side** | ✅ | ✅ | - | - | ✅ | - | - |
| **US-009: Direito ao Esquecimento** | ✅ | ✅ | ✅ | - | ✅ | - | - |
| **US-010: Relatórios Anonimizados** | ✅ | ✅ | ✅ | ✅ | ✅ | - | - |
| **US-011: Sync Offline-First** | ✅ | ✅ | ✅ | - | - | ✅ | ✅ |
| **US-012: Dashboard Conselheiro** | ✅ | ✅ | ✅ | - | - | - | ✅ |
| **US-013: Dashboard Aconselhado** | ✅ | ✅ | ✅ | - | ✅ | ✅ | ✅ |
| **US-014: Biometria/WebAuthn** | ✅ | ✅ | ✅ | - | ✅ | - | - |
| **US-015: Terminologia Nova** | ✅ (terminology-check) | - | ✅ (visual) | - | - | - | - |

---

## 8. Ferramentas & Infraestrutura de Teste

| Camada | Ferramenta | Configuração | Onde Roda |
|--------|------------|--------------|-----------|
| **Unit** | Vitest + @testing-library/react + JSDOM | `vitest.config.ts` | Pre-commit, CI, Local |
| **Integration** | Vitest + MSW (Mock Service Worker) | `vitest.config.integration.ts` | CI, Local |
| **E2E** | Playwright (Chromium, Firefox, WebKit) | `playwright.config.ts` | CI (nightly), Pre-release, Local |
| **A11y** | axe-playwright + axe-core | `playwright.config.a11y.ts` | CI, PR |
| **Performance** | Lighthouse CI + Web Vitals | `lighthouserc.json` | CI, PR |
| **Security** | npm audit + Snyk + OWASP Dependency Check + MobSF | Scheduled workflows | Daily, Pre-release |
| **Terminologia** | Custom Node script | `tools/terminology-check.js` | Pre-commit, CI |
| **Load** | k6 | `tests/load/k6-script.js` | Pre-release, Monthly |
| **Mobile** | Firebase Test Lab (Android) + Xcode Simulator (iOS PWA) | `npm run apk:generate` | Pre-release |
| **Visual Regression** | Playwright + pixelmatch (opcional) | `playwright.config.visual.ts` | PR (components) |

---

## 9. Critérios de Aceite por Tipo de Teste

| Tipo | Critério de Passe | Critério de Falha (Bloqueia) |
|------|-------------------|------------------------------|
| **Unit** | ≥ 80% coverage (lines/branches/functions); 0 flaky | < 80% ou qualquer teste falhando |
| **Integration** | ≥ 70% services/hooks; contratos API válidos | Falha em contrato crítico (auth, CRUD) |
| **E2E** | 15/15 fluxos críticos passing; 0 flaky | Qualquer fluxo crítico falhando |
| **A11y** | 0 violations critical/serious (axe); WCAG 2.1 AA manual | Qualquer critical/serious |
| **Performance** | Lighthouse Mobile ≥ 90, Desktop ≥ 95; Web Vitals p75 verdes | Qualquer score abaixo do target |
| **Security** | 0 high/critical vulns; MASVS L1 checklist 100% | Qualquer high/critical |
| **Terminologia** | 0 ocorrências termos legados em código novo | Qualquer ocorrência |
| **LGPD** | Checklist 100% + DPIA assinada + testes automatizados passing | Qualquer item ❌ |
| **Clínico** | Validação conselheiro consultor + testes domínio passing | Parecer negativo consultor |
| **Offline** | 10/10 cenários passing; queue persistida; sync resolvida | Qualquer cenário falhando |
| **Carga** | p95 < 2s; error rate < 1%; 99% checks pass | Qualquer threshold violado |

---

## 10. Processo de Defeitos (Bug Lifecycle)

```
NOVO → TRIAGEM → ATRIBUÍDO → EM CORREÇÃO → REVISÃO → TESTE → FECHADO
  │        │          │            │           │        │        │
  │        │          │            │           │        │        └─ Verificado em staging/prod
  │        │          │            │           │        └─ QA/Dev valida fix + teste regressão
  │        │          │            │           └─ Code review + testes passam
  │        │          │            └─ Dev implementa + testes unitários
  │        │          └─ Tech Lead prioriza (P0-P3) + assina dev
  │        └─ Tech Lead + PO: severidade, impacto, sprint target
  └─ Qualquer um reporta (GitHub Issues template)
```

### Severidade (SLA)

| Severidade | Definição | SLA Correção | Exemplo |
|------------|-----------|--------------|---------|
| **P0 - Crítico** | Perda dados, LGPD violation, crash 100% usuários, segurança | **1 hora** (hotfix) | Criptografia falha; direto ao esquecimento não funciona |
| **P1 - Alto** | Funcionalidade core quebrada, muitos usuários afetados | **4 horas** (same day) | SOAP não salva; sync offline falha; login quebrado |
| **P2 - Médio** | Funcionalidade parcial, workaround existe | **1 sprint** | Filtro referências lento; gráfico não renderiza mobile |
| **P3 - Baixo** | Cosmético, melhoria, documentação | **Backlog** | Texto tooltip; cor badge; typo doc |

---

## 11. Relatórios de Validação (Artefatos)

| Relatório | Frequência | Audiência | Template |
|-----------|------------|-----------|----------|
| **CI/CD Dashboard** | Tempo real | Squad, Tech Lead | GitHub Actions + Grafana |
| **Sprint Validation Report** | Semanal | PO, Squad, DPO | `docs/validation/sprint-{N}.md` |
| **Release Validation Report** | Por release | Stakeholders, DPO, Sec | `docs/validation/release-v2.0.0.md` |
| **Post-Production Report** | Semanas 1, 2, 4 | PO, Tech Lead, Diretoria | `docs/validation/post-prod-{week}.md` |
| **Clinical Validation Report** | Release | Conselheiro Consultor, DPO | `docs/validation/clinical-v2.0.0.md` |
| **LGPD Audit Report** | Release + Trimestral | DPO, ANPD (se solicitado) | `docs/validation/lgpd-audit-{date}.md` |
| **Security Assessment** | Release + Semestral | Sec Champion, Diretoria | `docs/validation/security-{date}.md` |

---

## 12. Checklist Final de Validação v2.0 (Definition of Done)

### Funcional
- [ ] 15/15 user stories Done (DoD: code review + testes + doc + deploy preview)
- [ ] 0 termos legados ("pastor*", "sermão*", "pregar", "visitação pastoral", "caderno do pastor")
- [ ] 9/9 funcionalidades legadas removidas completamente
- [ ] Fluxos críticos demonstrados: aconselhado → sessão → SOAP → plano → relatório → supervisão

### Técnico
- [ ] TypeScript strict: 0 erros
- [ ] Testes: Unit ≥ 80%, Integration ≥ 70%, E2E 15/15 passing
- [ ] Lighthouse: Mobile ≥ 90, Desktop ≥ 95
- [ ] A11y: WCAG 2.1 AA (axe 0 critical/serious + manual)
- [ ] Bundle: React < 500KB gz, Static < 200KB gz
- [ ] Security: 0 high/critical; MASVS L1 100%
- [ ] Offline: 10/10 cenários; sync automática; queue persistida

### Clínico & LGPD
- [ ] DPO sign-off: Checklist LGPD 100% + DPIA assinada
- [ ] Conselheiro consultor: Validação SOAP, Risco, Plano, Referências ✅
- [ ] Criptografia: Dados sensíveis AES-GCM client-side verificado
- [ ] Direito ao esquecimento: Exclusão cascata < 24h testada
- [ ] Auditoria: Log imutável de acessos sensíveis verificado
- [ ] Relatórios: Anonimização 100% (zero PII) verificada
- [ ] Consentimento: Granular, versionado, revogável, auditável

### Entrega
- [ ] APK: Gerado + testado 3 devices (Firebase Test Lab) + biometria
- [ ] GitHub Pages: Deploy preview funcional + CSP + PWA
- [ ] Documentação: README, ARCHITECTURE, USER-GUIDE, API, CHANGELOG, RUNBOOKs
- [ ] Rollback: Feature flag `v1_compat` testada + runbook
- [ ] Go/No-Go: Assinado por Tech Lead, PO, DPO, Sec Champion

---

> **Documento vivo** — Atualizado a cada sprint review. Versão no Git: `docs/validation/VALIDATION-STRATEGY.md`