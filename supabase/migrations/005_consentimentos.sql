-- =============================================================================
-- Migration 005 — Tabela `consentimentos` (LGPD, append-only)
-- ConselheiroHub v2.0 "Fundação Clínica" (task T1.10)
-- Histórico imutável: cada mudança (concessão/revogação/expiração) insere uma
-- nova linha. UPDATE e DELETE são bloqueados por trigger e ausência de policy.
-- =============================================================================

CREATE TABLE IF NOT EXISTS public.consentimentos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    aconselhado_id UUID NOT NULL REFERENCES public.aconselhados(id) ON DELETE CASCADE,
    versao_termo TEXT NOT NULL CHECK (char_length(versao_termo) BETWEEN 1 AND 40),
    escopos JSONB NOT NULL CHECK (jsonb_typeof(escopos) = 'object'),
    acao TEXT NOT NULL DEFAULT 'concedido'
      CHECK (acao IN ('concedido', 'revogado', 'expirado')),
    evidencia_ip TEXT,
    evidencia_user_agent TEXT,
    consentimento_anterior_id UUID REFERENCES public.consentimentos(id) ON DELETE SET NULL,
    assinado_em TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    expira_em TIMESTAMPTZ,
    criado_em TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_consentimentos_aconselhado ON public.consentimentos (aconselhado_id);
CREATE INDEX IF NOT EXISTS idx_consentimentos_historico
  ON public.consentimentos (aconselhado_id, assinado_em DESC);

ALTER TABLE public.consentimentos ENABLE ROW LEVEL SECURITY;

-- O conselheiro dono do aconselhado consulta o histórico de consentimento
CREATE POLICY "consentimentos_select_proprio"
  ON public.consentimentos FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.aconselhados a
      WHERE a.id = aconselhado_id AND a.conselheiro_id = auth.uid()
    )
  );

-- Inserção: o conselheiro dono registra concessões/revogações do próprio aconselhado
CREATE POLICY "consentimentos_insert_proprio"
  ON public.consentimentos FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.aconselhados a
      WHERE a.id = aconselhado_id AND a.conselheiro_id = auth.uid()
    )
  );

-- Sem policy de UPDATE/DELETE: operações negadas por padrão sob RLS.

-- Defesa em profundidade: bloqueia UPDATE/DELETE também para o service_role
CREATE OR REPLACE FUNCTION public.bloquear_update_delete_consentimento()
RETURNS TRIGGER AS $$
BEGIN
  RAISE EXCEPTION 'consentimentos é append-only: % bloqueado', TG_OP;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_consentimentos_imutavel ON public.consentimentos;
CREATE TRIGGER trg_consentimentos_imutavel
  BEFORE UPDATE OR DELETE ON public.consentimentos
  FOR EACH ROW EXECUTE FUNCTION public.bloquear_update_delete_consentimento();

-- O consentimento válida `estado_consentimento` do aconselhado de forma derivada;
-- o campo permanece como cache de leitura rápida na UI.
