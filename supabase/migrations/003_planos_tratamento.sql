-- =============================================================================
-- Migration 003 — Tabela `planos_tratamento`
-- ConselheiroHub v2.0 "Fundação Clínica" (task T1.8)
-- Versionamento semântico (versão + histórico JSONB), FK de sessoes concluída.
-- =============================================================================

CREATE TABLE IF NOT EXISTS public.planos_tratamento (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    conselheiro_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    aconselhado_id UUID NOT NULL REFERENCES public.aconselhados(id) ON DELETE CASCADE,
    titulo TEXT NOT NULL CHECK (char_length(titulo) BETWEEN 3 AND 160),
    descricao TEXT DEFAULT '',
    objetivos JSONB NOT NULL CHECK (jsonb_typeof(objetivos) = 'array' AND jsonb_array_length(objetivos) >= 1),
    passagens_base JSONB NOT NULL DEFAULT '[]' CHECK (jsonb_typeof(passagens_base) = 'array'),
    tarefas JSONB NOT NULL DEFAULT '[]' CHECK (jsonb_typeof(tarefas) = 'array'),
    frequencia TEXT NOT NULL DEFAULT 'semanal'
      CHECK (frequencia IN ('semanal', 'quinzenal', 'mensal', 'continua')),
    data_inicio TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    data_revisao TIMESTAMPTZ,
    status TEXT NOT NULL DEFAULT 'ativo'
      CHECK (status IN ('ativo', 'pausado', 'concluido', 'cancelado')),
    -- Versionamento semântico
    versao_major INT NOT NULL DEFAULT 1 CHECK (versao_major >= 0),
    versao_minor INT NOT NULL DEFAULT 0 CHECK (versao_minor >= 0),
    versao_patch INT NOT NULL DEFAULT 0 CHECK (versao_patch >= 0),
    historico_versoes JSONB NOT NULL DEFAULT '[]' CHECK (jsonb_typeof(historico_versoes) = 'array'),
    checkins JSONB NOT NULL DEFAULT '[]' CHECK (jsonb_typeof(checkins) = 'array'),
    criado_em TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    atualizado_em TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_planos_conselheiro ON public.planos_tratamento (conselheiro_id);
CREATE INDEX IF NOT EXISTS idx_planos_aconselhado ON public.planos_tratamento (aconselhado_id);
CREATE INDEX IF NOT EXISTS idx_planos_ativos ON public.planos_tratamento (aconselhado_id)
  WHERE status = 'ativo';

ALTER TABLE public.planos_tratamento ENABLE ROW LEVEL SECURITY;

CREATE POLICY "planos_select_proprio"
  ON public.planos_tratamento FOR SELECT
  USING (auth.uid() = conselheiro_id);

CREATE POLICY "planos_insert_proprio"
  ON public.planos_tratamento FOR INSERT
  WITH CHECK (auth.uid() = conselheiro_id);

CREATE POLICY "planos_update_proprio"
  ON public.planos_tratamento FOR UPDATE
  USING (auth.uid() = conselheiro_id)
  WITH CHECK (auth.uid() = conselheiro_id);

CREATE POLICY "planos_delete_proprio"
  ON public.planos_tratamento FOR DELETE
  USING (auth.uid() = conselheiro_id);

DROP TRIGGER IF EXISTS trg_planos_atualizado ON public.planos_tratamento;
CREATE TRIGGER trg_planos_atualizado
  BEFORE UPDATE ON public.planos_tratamento
  FOR EACH ROW EXECUTE FUNCTION public.set_atualizado_em();

-- FK de sessoes → planos_tratamento (tabela já existe neste ponto)
ALTER TABLE public.sessoes
  DROP CONSTRAINT IF EXISTS fk_sessoes_plano,
  ADD CONSTRAINT fk_sessoes_plano
    FOREIGN KEY (plano_tratamento_id) REFERENCES public.planos_tratamento(id) ON DELETE SET NULL;
