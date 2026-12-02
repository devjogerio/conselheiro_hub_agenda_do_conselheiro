/**
 * Tipos e schemas de Referência Bíblica
 *
 * Referência é uma passagem bíblica catalogada por tema/categoria com aplicação
 * prática, prescrita em sessões e planos de tratamento. A base é global
 * (compartilhada entre conselheiros): leitura para autenticados, escrita apenas
 * via service_role (seed/curadoria).
 *
 * Tabela Supabase: `referencias_biblicas` (índice GIN em `temas`, pg_trgm em busca).
 * Base offline: `src/data/referencias.json` (mesma estrutura).
 */
import { z } from 'zod';

/** Categorias temáticas da base de referências. */
export const CATEGORIAS_REFERENCIA = [
  'ansiedade-tranquilidade',
  'luto-perda',
  'depressao-desanimo',
  'perdao-reconciliacao',
  'casamento-familia',
  'proposito-vocacao',
  'medo-crise',
  'gratidao-louvor',
  'tentacao-pureza',
  'raiva-conflito',
  'identidade-autoestima',
  'enfermidade-cura',
  'financas-trabalho',
  'decisoes-direcao',
  'dependencia-adiccao',
  'trauma-abuso',
  'esperanca-futuro',
  'relacionamentos-amizade',
  'oracao-vida-espiritual',
  'criancas-jovens',
  'outros',
] as const;

export type CategoriaReferencia = (typeof CATEGORIAS_REFERENCIA)[number];

/** Referência bíblica catalogada. */
export const referenciaBiblicaSchema = z.object({
  id: z.string().uuid(),
  /** Citação no formato 'Livro Cap:Vers' (ex.: 'Filipenses 4:6-7'). */
  referencia: z.string().min(3).max(80),
  temas: z.array(z.string().min(2).max(60)).min(1),
  categoria: z.enum(CATEGORIAS_REFERENCIA),
  /** Como aplicar a passagem no aconselhamento (orientação prática). */
  aplicacao_pratica: z.string().min(10).max(2000),
  tags: z.array(z.string().min(2).max(40)).default([]),
  /** Versão bíblica de referência (ex.: 'Almeida Revista e Atualizada'). */
  fonte: z.string().max(80).optional().default(''),
  /** Versão do catálogo (curadoria). */
  versao: z.number().int().min(1).default(1),
  criado_em: z.string().datetime().optional(),
});

export type ReferenciaBiblica = z.infer<typeof referenciaBiblicaSchema>;

/** Payload de criação (id gerado pelo banco/seed). */
export type NovaReferenciaBiblica = Omit<ReferenciaBiblica, 'id' | 'criado_em'>;

/** Filtros de busca da base de referências. */
export interface FiltrosReferencia {
  /** Termo livre: procura em referência, temas, tags e aplicação. */
  texto?: string;
  tema?: string;
  categoria?: CategoriaReferencia;
  /** Referências marcadas como favoritas pelo conselheiro. */
  apenasFavoritas?: boolean;
}

/**
 * Busca full-text simples em memória (usada pela base offline e pelos testes).
 * Sem acentuação: normaliza para comparação insensível a caixa/acentos.
 */
export function normalizarTexto(texto: string): string {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

/** Aplica os filtros sobre a lista de referências. */
export function buscarReferencias(
  referencias: ReferenciaBiblica[],
  filtros: FiltrosReferencia
): ReferenciaBiblica[] {
  let resultado = referencias;

  if (filtros.categoria) {
    resultado = resultado.filter((item) => item.categoria === filtros.categoria);
  }
  if (filtros.tema) {
    const tema = normalizarTexto(filtros.tema);
    resultado = resultado.filter((item) =>
      item.temas.some((itemTema) => normalizarTexto(itemTema).includes(tema))
    );
  }
  if (filtros.texto && filtros.texto.trim()) {
    const termos = normalizarTexto(filtros.texto)
      .split(/\s+/)
      .filter((termo) => termo.length > 1);
    resultado = resultado.filter((item) => {
      const alvo = normalizarTexto(
        [item.referencia, item.temas.join(' '), item.aplicacao_pratica, item.tags.join(' ')].join(' ')
      );
      return termos.every((termo) => alvo.includes(termo));
    });
  }

  return resultado;
}
