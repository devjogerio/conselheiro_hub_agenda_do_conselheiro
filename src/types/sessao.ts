/**
 * Tipos e schemas de Sessão de Aconselhamento
 *
 * Sessão é o encontro entre conselheiro e aconselhado, com registro clínico
 * no formato SOAP (Subjetivo, Objetivo, Avaliação, Plano) e avaliação de risco
 * por instrumentos validados (PHQ-9, GAD-7 e triagem de risco suicida).
 *
 * Máquina de estados do status:
 *   agendada → em_andamento → realizada
 *        ↘ cancelada    ↘ faltou
 *
 * Tabela Supabase: `sessoes` (RLS: conselheiro_id = auth.uid(); FK aconselhados).
 */
import { z } from 'zod';

/** Tipos de sessão suportados. */
export const TIPOS_SESSAO = ['inicial', 'retorno', 'crise', 'emergencia'] as const;

export type TipoSessao = (typeof TIPOS_SESSAO)[number];

/** Status no fluxo de vida da sessão. */
export const STATUS_SESSAO = [
  'agendada',
  'em_andamento',
  'realizada',
  'cancelada',
  'faltou',
] as const;

export type StatusSessao = (typeof STATUS_SESSAO)[number];

/** Nível de risco global da sessão (classificação clínica). */
export const NIVEIS_RISCO = ['baixo', 'medio', 'alto'] as const;

export type NivelRisco = (typeof NIVEIS_RISCO)[number];

/** Transições válidas da máquina de estados. */
export const TRANSICOES_SESSAO: Record<StatusSessao, StatusSessao[]> = {
  agendada: ['em_andamento', 'realizada', 'cancelada', 'faltou'],
  em_andamento: ['realizada', 'cancelada', 'faltou'],
  realizada: [],
  cancelada: ['agendada'],
  faltou: ['agendada'],
};

/** Verifica se a transição de status é permitida. */
export function podeTransicionar(de: StatusSessao, para: StatusSessao): boolean {
  return TRANSICOES_SESSAO[de]?.includes(para) ?? false;
}

/** Registro SOAP estruturado (notas clínicas da sessão). */
export const notasSoapSchema = z.object({
  /** Relato do aconselhado (em suas palavras). */
  subjetivo: z.string().max(20000).default(''),
  /** Observações objetivas do conselheiro (fatos, comportamentos, escalas). */
  objetivo: z.string().max(20000).default(''),
  /** Avaliação clínica/espiritual: hipóteses, progresso, riscos. */
  avaliacao: z.string().max(20000).default(''),
  /** Plano combinado até a próxima sessão. */
  plano: z.string().max(20000).default(''),
});

export type NotasSoap = z.infer<typeof notasSoapSchema>;

/** Resultado de um instrumento de avaliação aplicado na sessão. */
export const avaliacaoInstrumentoSchema = z.object({
  /** Identificador do instrumento: 'phq9' | 'gad7' | 'risco_suicida'. */
  instrumento: z.enum(['phq9', 'gad7', 'risco_suicida']),
  /** Pontuação bruta (PHQ-9/GAD-7: 0-27; risco suicida: protocolo próprio). */
  pontuacao: z.number().int().min(0).max(27),
  /** Classificação derivada da pontuação. */
  nivel_risco: z.enum(NIVEIS_RISCO),
  observacoes: z.string().max(2000).optional(),
  aplicado_em: z.string().datetime(),
});

export type AvaliacaoInstrumento = z.infer<typeof avaliacaoInstrumentoSchema>;

/** Sessão de aconselhamento completa. */
export const sessaoSchema = z.object({
  id: z.string().uuid(),
  conselheiro_id: z.string().uuid(),
  aconselhado_id: z.string().uuid(),
  tipo: z.enum(TIPOS_SESSAO).default('retorno'),
  status: z.enum(STATUS_SESSAO).default('agendada'),
  /** Início agendado/realizado da sessão. */
  data_inicio: z.string().datetime(),
  data_fim: z.string().datetime().nullable().default(null),
  /** Duração em minutos (0 se não informada). */
  duracao_minutos: z.number().int().min(0).max(600).default(0),
  /** Local do encontro (ex.: 'Online', 'Sala 2', 'Domicílio'). */
  local: z.string().max(160).optional().default(''),
  plano_tratamento_id: z.string().uuid().nullable().default(null),
  notas_soap: notasSoapSchema.default({
    subjetivo: '',
    objetivo: '',
    avaliacao: '',
    plano: '',
  }),
  /** Risco consolidado da sessão (maior nível entre os instrumentos). */
  nivel_risco: z.enum(NIVEIS_RISCO).default('baixo'),
  avaliacoes: z.array(avaliacaoInstrumentoSchema).default([]),
  /** Referências bíblicas prescritas nesta sessão. */
  referencias_ids: z.array(z.string().uuid()).default([]),
  criado_em: z.string().datetime().optional(),
  atualizado_em: z.string().datetime().optional(),
});

export type SessaoAconselhamento = z.infer<typeof sessaoSchema>;

/** Payload de criação (id e timestamps gerados pelo banco). */
export type NovaSessao = Omit<
  SessaoAconselhamento,
  'id' | 'conselheiro_id' | 'criado_em' | 'atualizado_em'
>;

/** Payload de atualização (parcial; mudanças de status seguem a máquina de estados). */
export type AtualizacaoSessao = Partial<Omit<NovaSessao, 'aconselhado_id' | 'notas_soap'>> & {
  notas_soap?: Partial<NotasSoap>;
};

/** Classificação clínica da pontuação PHQ-9 (0-27). */
export function classificarPhq9(pontuacao: number): NivelRisco {
  if (pontuacao >= 20) return 'alto';
  if (pontuacao >= 10) return 'medio';
  return 'baixo';
}

/** Classificação clínica da pontuação GAD-7 (0-21). */
export function classificarGad7(pontuacao: number): NivelRisco {
  if (pontuacao >= 15) return 'alto';
  if (pontuacao >= 10) return 'medio';
  return 'baixo';
}

/** Qualquer pontuação positiva no protocolo de risco suicida classifica como alto risco. */
export function classificarRiscoSuicida(pontuacao: number): NivelRisco {
  return pontuacao > 0 ? 'alto' : 'baixo';
}

/** Consolidado: pior nível entre os instrumentos aplicados. */
export function consolidarNivelRisco(niveis: NivelRisco[]): NivelRisco {
  if (niveis.includes('alto')) return 'alto';
  if (niveis.includes('medio')) return 'medio';
  return 'baixo';
}
