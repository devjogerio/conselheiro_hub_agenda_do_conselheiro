/**
 * Tipos e schemas de Plano de Tratamento
 *
 * O plano organiza objetivos, passagens bíblicas base, tarefas e frequência
 * de acompanhamento do aconselhado. Possui **versionamento semântico**:
 * - `major`: mudança de objetivos/escopo do plano (nova versão de tratamento);
 * - `minor`: ajustes de tarefas/frequência;
 * - `patch`: correções de texto.
 *
 * Toda alteração relevante cria uma nova entrada em `historico_versoes`.
 *
 * Tabela Supabase: `planos_tratamento` (RLS: conselheiro_id = auth.uid(); FK aconselhados).
 */
import { z } from 'zod';

/** Status do plano no ciclo de tratamento. */
export const STATUS_PLANO = ['ativo', 'pausado', 'concluido', 'cancelado'] as const;

export type StatusPlano = (typeof STATUS_PLANO)[number];

/** Frequência de acompanhamento combinada. */
export const FREQUENCIAS_PLANO = [
  'semanal',
  'quinzenal',
  'mensal',
  'continua',
] as const;

export type FrequenciaPlano = (typeof FREQUENCIAS_PLANO)[number];

/** Versão semântica simples (componentes numéricos). */
export const versaoPlanoSchema = z.object({
  major: z.number().int().min(0),
  minor: z.number().int().min(0),
  patch: z.number().int().min(0),
});

export type VersaoPlano = z.infer<typeof versaoPlanoSchema>;

/** Formata a versão como 'MAJOR.MINOR.PATCH'. */
export function formatarVersao(versao: VersaoPlano): string {
  return `${versao.major}.${versao.minor}.${versao.patch}`;
}

/** Compara duas versões: -1 se a < b, 0 se iguais, 1 se a > b. */
export function compararVersoes(a: VersaoPlano, b: VersaoPlano): number {
  for (const componente of ['major', 'minor', 'patch'] as const) {
    if (a[componente] !== b[componente]) {
      return a[componente] < b[componente] ? -1 : 1;
    }
  }
  return 0;
}

/** Objetivo do plano, com marcos verificáveis. */
export const objetivoSchema = z.object({
  descricao: z.string().min(3).max(500),
  /** Marcos de progresso (ex.: 'Retomar rotina de oração diária'). */
  marcos: z.array(z.string().max(300)).default([]),
  concluido: z.boolean().default(false),
});

export type Objetivo = z.infer<typeof objetivoSchema>;

/** Tarefa prática atribuída ao aconselhado entre sessões. */
export const tarefaSchema = z.object({
  descricao: z.string().min(3).max(500),
  concluida: z.boolean().default(false),
  prazo: z.string().datetime().nullable().default(null),
});

export type Tarefa = z.infer<typeof tarefaSchema>;

/** Entrada do histórico de versões do plano (diff semântico). */
export const historicoVersaoSchema = z.object({
  versao: versaoPlanoSchema,
  /** Tipo de mudança: alinhado ao versionamento semântico. */
  tipo_mudanca: z.enum(['major', 'minor', 'patch']),
  resumo: z.string().min(3).max(500),
  registrada_em: z.string().datetime(),
  autor: z.string().max(120).optional(),
});

export type HistoricoVersao = z.infer<typeof historicoVersaoSchema>;

/** Check-in de acompanhamento do aconselhado (execução do plano). */
export const checkinSchema = z.object({
  data: z.string().datetime(),
  /** Progresso percebido pelo aconselhado (0-10). */
  progresso: z.number().int().min(0).max(10),
  notas: z.string().max(2000).optional(),
});

export type Checkin = z.infer<typeof checkinSchema>;

/** Plano de tratamento completo. */
export const planoTratamentoSchema = z.object({
  id: z.string().uuid(),
  conselheiro_id: z.string().uuid(),
  aconselhado_id: z.string().uuid(),
  titulo: z.string().min(3).max(160),
  descricao: z.string().max(4000).optional().default(''),
  objetivos: z.array(objetivoSchema).min(1),
  /** Passagens bíblicas que fundamentam o plano (prescrição). */
  passagens_base: z
    .array(
      z.object({
        referencia: z.string().min(3).max(80),
        tema: z.string().max(80).optional(),
      })
    )
    .default([]),
  tarefas: z.array(tarefaSchema).default([]),
  frequencia: z.enum(FREQUENCIAS_PLANO).default('semanal'),
  data_inicio: z.string().datetime(),
  /** Próxima revisão obrigatória do plano (alerta quando vencer). */
  data_revisao: z.string().datetime().nullable().default(null),
  status: z.enum(STATUS_PLANO).default('ativo'),
  versao: versaoPlanoSchema.default({ major: 1, minor: 0, patch: 0 }),
  historico_versoes: z.array(historicoVersaoSchema).default([]),
  checkins: z.array(checkinSchema).default([]),
  criado_em: z.string().datetime().optional(),
  atualizado_em: z.string().datetime().optional(),
});

export type PlanoTratamento = z.infer<typeof planoTratamentoSchema>;

/** Payload de criação (id e timestamps gerados pelo banco). */
export type NovoPlanoTratamento = Omit<
  PlanoTratamento,
  'id' | 'conselheiro_id' | 'criado_em' | 'atualizado_em' | 'versao' | 'historico_versoes'
> & { versao?: VersaoPlano };

/** Payload de atualização (parcial). */
export type AtualizacaoPlano = Partial<Omit<NovoPlanoTratamento, 'aconselhado_id'>>;

/** Percentual de conclusão do plano (objetivos + tarefas, 0-100). */
export function progressoPlano(plano: Pick<PlanoTratamento, 'objetivos' | 'tarefas'>): number {
  const itens = [
    ...plano.objetivos.map((objetivo) => objetivo.concluido),
    ...plano.tarefas.map((tarefa) => tarefa.concluida),
  ];
  if (itens.length === 0) return 0;
  const concluidos = itens.filter(Boolean).length;
  return Math.round((concluidos / itens.length) * 100);
}

/** Incrementa a versão conforme o tipo de mudança. */
export function incrementarVersao(
  versao: VersaoPlano,
  tipo: HistoricoVersao['tipo_mudanca']
): VersaoPlano {
  switch (tipo) {
    case 'major':
      return { major: versao.major + 1, minor: 0, patch: 0 };
    case 'minor':
      return { major: versao.major, minor: versao.minor + 1, patch: 0 };
    case 'patch':
      return { major: versao.major, minor: versao.minor, patch: versao.patch + 1 };
  }
}

/** true se a revisão do plano está vencida (ou vence em 7 dias). */
export function revisaoVencida(
  plano: Pick<PlanoTratamento, 'data_revisao' | 'status'>,
  agora: Date = new Date()
): boolean {
  if (plano.status !== 'ativo' || !plano.data_revisao) return false;
  return new Date(plano.data_revisao).getTime() <= agora.getTime() + 7 * 24 * 60 * 60 * 1000;
}
