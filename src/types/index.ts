/**
 * Barrel export dos tipos do ConselheiroHub.
 *
 * Domínio clínico (v2.0 "Fundação Clínica"):
 *   import type { Aconselhado } from '../types';
 *   import { sessaoSchema } from '../types';
 */

// ==================== ACONSELHADOS ====================
export {
  aconselhadoSchema,
  contatoEmergenciaSchema,
  idadeDe,
  ESTADOS_CIVIS,
  GENEROS,
  STATUS_ACONSELHADO,
} from './aconselhado';
export type {
  Aconselhado,
  AtualizacaoAconselhado,
  ContatoEmergencia,
  EstadoCivil,
  Genero,
  NovoAconselhado,
  StatusAconselhado,
} from './aconselhado';

// ==================== SESSÕES ====================
export {
  avaliacaoInstrumentoSchema,
  classificarGad7,
  classificarPhq9,
  classificarRiscoSuicida,
  consolidarNivelRisco,
  notasSoapSchema,
  podeTransicionar,
  sessaoSchema,
  NIVEIS_RISCO,
  STATUS_SESSAO,
  TIPOS_SESSAO,
  TRANSICOES_SESSAO,
} from './sessao';
export type {
  AtualizacaoSessao,
  AvaliacaoInstrumento,
  NivelRisco,
  NovaSessao,
  NotasSoap,
  SessaoAconselhamento,
  StatusSessao,
  TipoSessao,
} from './sessao';

// ==================== PLANOS DE TRATAMENTO ====================
export {
  checkinSchema,
  compararVersoes,
  formatarVersao,
  historicoVersaoSchema,
  incrementarVersao,
  objetivoSchema,
  planoTratamentoSchema,
  progressoPlano,
  revisaoVencida,
  tarefaSchema,
  versaoPlanoSchema,
  FREQUENCIAS_PLANO,
  STATUS_PLANO,
} from './planoTratamento';
export type {
  AtualizacaoPlano,
  Checkin,
  FrequenciaPlano,
  HistoricoVersao,
  NovoPlanoTratamento,
  Objetivo,
  PlanoTratamento,
  StatusPlano,
  Tarefa,
  VersaoPlano,
} from './planoTratamento';

// ==================== REFERÊNCIAS BÍBLICAS ====================
export {
  buscarReferencias,
  normalizarTexto,
  referenciaBiblicaSchema,
  CATEGORIAS_REFERENCIA,
} from './referenciaBiblica';
export type {
  CategoriaReferencia,
  FiltrosReferencia,
  NovaReferenciaBiblica,
  ReferenciaBiblica,
} from './referenciaBiblica';

// ==================== CONSENTIMENTO LGPD ====================
export {
  consentimentoSchema,
  consentimentoValido,
  estadoConsentimentoSchema,
  ACOES_CONSENTIMENTO,
  ESCOPOS_OBRIGATORIOS,
  FINALIDADES_CONSENTIMENTO,
} from './consentimento';
export type {
  AcaoConsentimento,
  Consentimento,
  EstadoConsentimento,
  FinalidadeConsentimento,
  NovoConsentimento,
} from './consentimento';

// ==================== LEGADO (PastorHub — em remoção gradual) ====================
// Mantido até a migração completa do módulo de sermões (ver docs/transformation).
export type { Sermon } from './sermon';
