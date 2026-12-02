/**
 * Tipos e schemas de Consentimento LGPD
 *
 * Base legal: Art. 7º, I e Art. 8º da Lei 13.709/2018 (LGPD).
 * O consentimento é granular: cada finalidade pode ser aceita ou recusada
 * individualmente e revogada a qualquer momento, sem afetar o atendimento.
 *
 * Tabela Supabase: `consentimentos` (append-only — nunca atualizar nem deletar;
 * revogação cria um novo registro com `acao: 'revogado'`).
 */
import { z } from 'zod';

/** Finalidades de tratamento de dados (granularidade do consentimento). */
export const FINALIDADES_CONSENTIMENTO = [
  'aconselhamento', // realização das sessões de aconselhamento bíblico
  'registro_clinico', // prontuário: notas SOAP, planos, histórico
  'compartilhamento_supervisor', // relatórios anonimizados para supervisão
  'contato_mensagens', // lembretes e comunicação entre sessões
  'pesquisa_estatistica', // dados agregados e anonimizados
] as const;

export type FinalidadeConsentimento = (typeof FINALIDADES_CONSENTIMENTO)[number];

/** Ações possíveis no histórico de consentimento (append-only). */
export const ACOES_CONSENTIMENTO = ['concedido', 'revogado', 'expirado'] as const;

export type AcaoConsentimento = (typeof ACOES_CONSENTIMENTO)[number];

/**
 * Registro de consentimento. Cada mudança gera um novo registro;
 * `consentimento_anterior_id` encadeia o histórico.
 */
export const consentimentoSchema = z.object({
  id: z.string().uuid(),
  aconselhado_id: z.string().uuid(),
  /** Versão do termo apresentado (ex.: '2026.1'). Novo termo = novo aceite. */
  versao_termo: z.string().min(1),
  /** Escopo granular: finalidade → aceito? */
  escopos: z.record(z.enum(FINALIDADES_CONSENTIMENTO), z.boolean()),
  acao: z.enum(ACOES_CONSENTIMENTO).default('concedido'),
  /** IP e user-agent são opcionais e servem apenas como evidência do aceite. */
  evidencia_ip: z.string().optional(),
  evidencia_user_agent: z.string().optional(),
  consentimento_anterior_id: z.string().uuid().nullable().default(null),
  assinado_em: z.string().datetime(),
  /** Validade do consentimento (LGPD exige reavaliação periódica). */
  expira_em: z.string().datetime().nullable().default(null),
  criado_em: z.string().datetime().optional(),
});

export type Consentimento = z.infer<typeof consentimentoSchema>;

/** Payload de criação (sem campos gerados pelo banco). */
export type NovoConsentimento = Omit<
  Consentimento,
  'id' | 'criado_em' | 'assinado_em' | 'acao'
> & { acao?: AcaoConsentimento };

/** Estado consolidado do consentimento de um aconselhado, por finalidade. */
export const estadoConsentimentoSchema = z.object({
  aconselhado_id: z.string().uuid(),
  versao_termo: z.string().min(1),
  escopos: z.record(z.enum(FINALIDADES_CONSENTIMENTO), z.boolean()),
  atualizado_em: z.string().datetime(),
  /** true se todos os escopos obrigatórios estão ativos e dentro da validade. */
  valido: z.boolean(),
});

export type EstadoConsentimento = z.infer<typeof estadoConsentimentoSchema>;

/** Escopos obrigatórios para que o atendimento possa ser registrado. */
export const ESCOPOS_OBRIGATORIOS: FinalidadeConsentimento[] = [
  'aconselhamento',
  'registro_clinico',
];

/** Verifica se um consentimento cobre os escopos obrigatórios e não está expirado. */
export function consentimentoValido(
  consentimento: Pick<Consentimento, 'escopos' | 'expira_em'>,
  agora: Date = new Date()
): boolean {
  const obrigatorioOk = ESCOPOS_OBRIGATORIOS.every(
    (finalidade) => consentimento.escopos[finalidade] === true
  );
  if (!obrigatorioOk) return false;
  if (consentimento.expira_em) {
    return new Date(consentimento.expira_em).getTime() > agora.getTime();
  }
  return true;
}
