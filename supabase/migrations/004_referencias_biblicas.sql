-- =============================================================================
-- Migration 004 — Tabela `referencias_biblicas` (catálogo global)
-- ConselheiroHub v2.0 "Fundação Clínica" (task T1.9)
-- Base compartilhada: leitura para autenticados; escrita apenas via service_role
-- (seed/curadoria). Busca full-text com pg_trgm + índice GIN em temas.
-- =============================================================================

CREATE EXTENSION IF NOT EXISTS pg_trgm;

CREATE TABLE IF NOT EXISTS public.referencias_biblicas (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    referencia TEXT NOT NULL CHECK (char_length(referencia) BETWEEN 3 AND 80),
    temas TEXT[] NOT NULL DEFAULT '{}',
    categoria TEXT NOT NULL
      CHECK (categoria IN (
        'ansiedade-tranquilidade', 'luto-perda', 'depressao-desanimo',
        'perdao-reconciliacao', 'casamento-familia', 'proposito-vocacao',
        'medo-crise', 'gratidao-louvor', 'tentacao-pureza', 'raiva-conflito',
        'identidade-autoestima', 'enfermidade-cura', 'financas-trabalho',
        'decisoes-direcao', 'dependencia-adiccao', 'trauma-abuso',
        'esperanca-futuro', 'relacionamentos-amizade', 'oracao-vida-espiritual',
        'criancas-jovens', 'outros'
      )),
    aplicacao_pratica TEXT NOT NULL CHECK (char_length(aplicacao_pratica) BETWEEN 10 AND 2000),
    tags TEXT[] NOT NULL DEFAULT '{}',
    fonte TEXT DEFAULT '',
    versao INT NOT NULL DEFAULT 1 CHECK (versao >= 1),
    criado_em TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_referencias_categoria ON public.referencias_biblicas (categoria);
CREATE INDEX IF NOT EXISTS idx_referencias_temas_gin ON public.referencias_biblicas
  USING gin (temas);
CREATE INDEX IF NOT EXISTS idx_referencias_ref_trgm ON public.referencias_biblicas
  USING gin (referencia gin_trgm_ops);
CREATE INDEX IF NOT EXISTS idx_referencias_aplicacao_trgm ON public.referencias_biblicas
  USING gin (aplicacao_pratica gin_trgm_ops);

ALTER TABLE public.referencias_biblicas ENABLE ROW LEVEL SECURITY;

-- Leitura: qualquer usuário autenticado (catálogo global)
CREATE POLICY "referencias_select_autenticado"
  ON public.referencias_biblicas FOR SELECT
  TO authenticated
  USING (TRUE);

-- Escrita: nenhuma policy para anon/authenticated — apenas service_role
-- (bypassa RLS) realiza seed e curadoria.
