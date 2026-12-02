-- =============================================================================
-- Migration 002 — Tabela `sessoes` (Sessão de Aconselhamento)
-- ConselheiroHub v2.0 "Fundação Clínica" (task T1.7)
-- FK para aconselhados, índices por agenda, notas SOAP JSONB, risco.
-- =============================================================================

CREATE TABLE IF NOT EXISTS public.sessoes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    conselheiro_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    aconselhado_id UUID NOT NULL REFERENCES public.aconselhados(id) ON DELETE CASCADE,
    tipo TEXT NOT NULL DEFAULT 'retorno'
      CHECK (tipo IN ('inicial', 'retorno', 'crise', 'emergencia')),
    status TEXT NOT NULL DEFAULT 'agendada'
      CHECK (status IN ('agendada', 'em_andamento', 'realizada', 'cancelada', 'faltou')),
    data_inicio TIMESTAMPTZ NOT NULL,
    data_fim TIMESTAMPTZ,
    duracao_minutos INT NOT NULL DEFAULT 0 CHECK (duracao_minutos BETWEEN 0 AND 600),
    local TEXT DEFAULT '' CHECK (char_length(local) <= 160),
    plano_tratamento_id UUID, -- FK criada na migration 003 (dependência de ordem)
    notas_soap JSONB NOT NULL DEFAULT '{"subjetivo":"","objetivo":"","avaliacao":"","plano":""}'
      CHECK (jsonb_typeof(notas_soap) = 'object'),
    nivel_risco TEXT NOT NULL DEFAULT 'baixo'
      CHECK (nivel_risco IN ('baixo', 'medio', 'alto')),
    avaliacoes JSONB NOT NULL DEFAULT '[]' CHECK (jsonb_typeof(avaliacoes) = 'array'),
    referencias_ids UUID[] NOT NULL DEFAULT '{}',
    criado_em TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    atualizado_em TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_sessoes_conselheiro ON public.sessoes (conselheiro_id);
CREATE INDEX IF NOT EXISTS idx_sessoes_aconselhado ON public.sessoes (aconselhado_id);
CREATE INDEX IF NOT EXISTS idx_sessoes_agenda ON public.sessoes (conselheiro_id, data_inicio);
CREATE INDEX IF NOT EXISTS idx_sessoes_risco ON public.sessoes (conselheiro_id, nivel_risco)
  WHERE nivel_risco = 'alto';

ALTER TABLE public.sessoes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "sessoes_select_proprio"
  ON public.sessoes FOR SELECT
  USING (auth.uid() = conselheiro_id);

CREATE POLICY "sessoes_insert_proprio"
  ON public.sessoes FOR INSERT
  WITH CHECK (auth.uid() = conselheiro_id);

CREATE POLICY "sessoes_update_proprio"
  ON public.sessoes FOR UPDATE
  USING (auth.uid() = conselheiro_id)
  WITH CHECK (auth.uid() = conselheiro_id);

CREATE POLICY "sessoes_delete_proprio"
  ON public.sessoes FOR DELETE
  USING (auth.uid() = conselheiro_id);

DROP TRIGGER IF EXISTS trg_sessoes_atualizado ON public.sessoes;
CREATE TRIGGER trg_sessoes_atualizado
  BEFORE UPDATE ON public.sessoes
  FOR EACH ROW EXECUTE FUNCTION public.set_atualizado_em();
