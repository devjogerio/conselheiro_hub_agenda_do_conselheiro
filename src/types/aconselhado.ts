/**
 * Tipos e schemas de Aconselhado
 *
 * Aconselhado é a pessoa atendida pelo conselheiro bíblico. O cadastro contém
 * dados sensíveis de saúde/contexto pessoal, portanto:
 * - O schema valida tamanho mínimo dos campos livres (evita lixo no prontuário).
 * - Campos sensíveis são opcionais e criptografados client-side (ver src/lib/crypto.ts).
 *
 * Tabela Supabase: `aconselhados` (RLS: conselheiro_id = auth.uid()).
 */
import { z } from 'zod';

/** Gênero declarado (autodeclarado, campo opcional). */
export const GENEROS = ['feminino', 'masculino', 'outro', 'nao_informado'] as const;

export type Genero = (typeof GENEROS)[number];

/** Estado civil declarado. */
export const ESTADOS_CIVIS = [
  'solteiro',
  'casado',
  'uniao_estavel',
  'divorciado',
  'separado',
  'viuvo',
  'nao_informado',
] as const;

export type EstadoCivil = (typeof ESTADOS_CIVIS)[number];

/** Status do vínculo do aconselhado com o processo de aconselhamento. */
export const STATUS_ACONSELHADO = ['ativo', 'inativo', 'encerrado', 'aguardando'] as const;

export type StatusAconselhado = (typeof STATUS_ACONSELHADO)[number];

/** Contato de emergência (opcional, mas recomendado para casos de crise). */
export const contatoEmergenciaSchema = z.object({
  nome: z.string().min(2).max(120),
  parentesco: z.string().min(2).max(60),
  telefone: z.string().min(8).max(30),
});

export type ContatoEmergencia = z.infer<typeof contatoEmergenciaSchema>;

/**
 * Cadastro completo do aconselhado.
 * Campos sensíveis (dados de saúde, medicamentos) ficam criptografados no cliente.
 */
export const aconselhadoSchema = z.object({
  id: z.string().uuid(),
  conselheiro_id: z.string().uuid(),
  nome: z.string().min(2).max(120),
  telefone: z.string().max(30).optional().default(''),
  email: z.string().email().optional().or(z.literal('')).default(''),
  data_nascimento: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Data deve estar no formato YYYY-MM-DD')
    .optional()
    .nullable(),
  genero: z.enum(GENEROS).default('nao_informado'),
  estado_civil: z.enum(ESTADOS_CIVIS).default('nao_informado'),
  /** Comunidade/local de referência do aconselhado (livre). */
  comunidade: z.string().max(160).optional().default(''),
  estado_consentimento: z.boolean().default(false),
  status: z.enum(STATUS_ACONSELHADO).default('ativo'),
  contato_emergencia: contatoEmergenciaSchema.optional().nullable(),
  /** Contexto sensível — armazenar sempre criptografado. */
  historico_medico_resumido: z.string().max(2000).optional().default(''),
  alergias: z.string().max(500).optional().default(''),
  medicamentos: z.string().max(500).optional().default(''),
  observacoes: z.string().max(2000).optional().default(''),
  criado_em: z.string().datetime().optional(),
  atualizado_em: z.string().datetime().optional(),
});

export type Aconselhado = z.infer<typeof aconselhadoSchema>;

/** Payload de criação (id e timestamps são gerados pelo banco). */
export type NovoAconselhado = Omit<
  Aconselhado,
  'id' | 'conselheiro_id' | 'criado_em' | 'atualizado_em'
>;

/** Payload de atualização (parcial, nunca altera conselheiro_id). */
export type AtualizacaoAconselhado = Partial<Omit<NovoAconselhado, 'estado_consentimento'>>;

/** Idade calculada a partir da data de nascimento (null se não informada). */
export function idadeDe(dataNascimento?: string | null, agora: Date = new Date()): number | null {
  if (!dataNascimento) return null;
  const nascimento = new Date(`${dataNascimento}T00:00:00`);
  if (Number.isNaN(nascimento.getTime())) return null;
  let idade = agora.getFullYear() - nascimento.getFullYear();
  const mes = agora.getMonth() - nascimento.getMonth();
  if (mes < 0 || (mes === 0 && agora.getDate() < nascimento.getDate())) {
    idade -= 1;
  }
  return idade;
}
