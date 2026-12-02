-- =============================================================================
-- Migration 001 — Tabela `aconselhados`
-- ConselheiroHub v2.0 "Fundação Clínica" (task T1.6)
-- RLS: o conselheiro só acessa os próprios aconselhados (ADR-003).
-- =============================================================================

-- Extensões necessárias (idempotente)
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Helper: mantém `atualizado_em` correto em todo UPDATE (idempotente)
CREATE OR REPLACE FUNCTION public.set_atualizado_em()
RETURNS TRIGGER AS $$
BEGIN
  NEW.atualizado_em = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- -----------------------------------------------------------------------------
-- Tabela: aconselhados
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.aconselhados (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    conselheiro_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    nome TEXT NOT NULL CHECK (char_length(nome) BETWEEN 2 AND 120),
    telefone TEXT DEFAULT '' CHECK (char_length(telefone) <= 30),
    email TEXT DEFAULT '' CHECK (email = '' OR email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
    data_nascimento DATE,
    genero TEXT NOT NULL DEFAULT 'nao_informado'
      CHECK (genero IN ('feminino', 'masculino', 'outro', 'nao_informado')),
    estado_civil TEXT NOT NULL DEFAULT 'nao_informado'
      CHECK (estado_civil IN ('solteiro', 'casado', 'uniao_estavel', 'divorciado', 'separado', 'viuvo', 'nao_informado')),
    comunidade TEXT DEFAULT '',
    estado_consentimento BOOLEAN NOT NULL DEFAULT FALSE,
    status TEXT NOT NULL DEFAULT 'ativo'
      CHECK (status IN ('ativo', 'inativo', 'encerrado', 'aguardando')),
    contato_emergencia JSONB CHECK (contato_emergencia IS NULL OR jsonb_typeof(contato_emergencia) = 'object'),
    -- Campos sensíveis: armazenar criptografados client-side (AES-GCM, src/lib/crypto.ts)
    historico_medico_resumido TEXT DEFAULT '',
    alergias TEXT DEFAULT '',
    medicamentos TEXT DEFAULT '',
    observacoes TEXT DEFAULT '',
    criado_em TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    atualizado_em TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_aconselhados_conselheiro ON public.aconselhados (conselheiro_id);
CREATE INDEX IF NOT EXISTS idx_aconselhados_status ON public.aconselhados (conselheiro_id, status);
CREATE INDEX IF NOT EXISTS idx_aconselhados_nome_trgm ON public.aconselhados
  USING gin (nome gin_trgm_ops);

ALTER TABLE public.aconselhados ENABLE ROW LEVEL SECURITY;

-- SELECT: apenas os próprios aconselhados
CREATE POLICY "aconselhados_select_proprio"
  ON public.aconselhados FOR SELECT
  USING (auth.uid() = conselheiro_id);

-- INSERT: apenas criando para si
CREATE POLICY "aconselhados_insert_proprio"
  ON public.aconselhados FOR INSERT
  WITH CHECK (auth.uid() = conselheiro_id);

-- UPDATE: apenas os próprios
CREATE POLICY "aconselhados_update_proprio"
  ON public.aconselhados FOR UPDATE
  USING (auth.uid() = conselheiro_id)
  WITH CHECK (auth.uid() = conselheiro_id);

-- DELETE: apenas os próprios (direito ao esquecimento é aplicado no cliente)
CREATE POLICY "aconselhados_delete_proprio"
  ON public.aconselhados FOR DELETE
  USING (auth.uid() = conselheiro_id);

-- updated_at automático
DROP TRIGGER IF EXISTS trg_aconselhados_atualizado ON public.aconselhados;
CREATE TRIGGER trg_aconselhados_atualizado
  BEFORE UPDATE ON public.aconselhados
  FOR EACH ROW EXECUTE FUNCTION public.set_atualizado_em();
