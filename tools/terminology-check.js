#!/usr/bin/env node
/**
 * Terminology Check Script
 *
 * Verifica se há termos pastorais legados no código MODIFICADO (staged ou diff)
 * Usado em pre-commit hook e CI para bloquear merge
 *
 * Uso:
 *   node tools/terminology-check.js           # Verifica arquivos staged (pre-commit)
 *   node tools/terminology-check.js --all     # Verifica todo o código (CI)
 *   node tools/terminology-check.js --diff    # Verifica diff contra main (CI PR)
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Termos legados (mesmo do inventory)
const LEGACY_TERMS = [
  { term: 'pastor', category: 'persona', replacement: 'conselheiro bíblico' },
  { term: 'pastoral', category: 'adjetivo', replacement: 'de aconselhamento' },
  { term: 'pastoris', category: 'variação', replacement: 'conselheiro bíblico' },
  { term: 'pr\\.', category: 'abreviação', replacement: 'cb.' },
  { term: 'pra\\.', category: 'abreviação', replacement: 'cb.' },
  { term: 'atendimento', category: 'core', replacement: 'sessão de aconselhamento' },
  { term: 'visitaçao pastoral', category: 'tipo', replacement: 'visita de acompanhamento' },
  { term: 'visitação pastoral', category: 'tipo', replacement: 'visita de acompanhamento' },
  { term: 'visita pastoral', category: 'tipo', replacement: 'visita de acompanhamento' },
  { term: 'aconcelhamento pastoral', category: 'tipo', replacement: 'aconselhamento bíblico' },
  { term: 'oração pastoral', category: 'tipo', replacement: 'intercessão / oração guiada' },
  { term: 'sermão', category: 'conteúdo', replacement: 'estudo / material de apoio' },
  { term: 'sermoes', category: 'conteúdo', replacement: 'estudos / materiais de apoio' },
  { term: 'pregar', category: 'ação', replacement: 'realizar / ministrar' },
  { term: 'pregado', category: 'status', replacement: 'realizado' },
  { term: 'pregação', category: 'ação', replacement: 'ministração / estudo' },
  { term: 'homilética', category: 'disciplina', replacement: 'aconselhamento bíblico' },
  { term: 'caderno do pastor', category: 'módulo', replacement: 'caderno do conselheiro' },
  { term: 'caderno pastoral', category: 'módulo', replacement: 'caderno do conselheiro' },
  { term: 'ovelha', category: 'pessoa', replacement: 'aconselhado' },
  { term: 'ovelhas', category: 'pessoa', replacement: 'aconselhados' },
  { term: 'membro', category: 'pessoa', replacement: 'aconselhado' },
  { term: 'membros', category: 'pessoa', replacement: 'aconselhados' },
  { term: 'igreja', category: 'local', replacement: 'comunidade / local de atendimento' },
  { term: 'culto', category: 'evento', replacement: 'encontro / sessão' },
  { term: 'celebração', category: 'evento', replacement: 'encontro' },
  { term: 'discipulado', category: 'processo', replacement: 'acompanhamento / discipulado bíblico' },
  { term: 'visitação', category: 'tipo_atendimento', replacement: 'visita de acompanhamento' },
  { term: 'oração', category: 'tipo_atendimento', replacement: 'intercessão' },
  { term: 'agenda pastoral', category: 'ui', replacement: 'agenda de aconselhamento' },
  { term: 'próximos atendimentos', category: 'ui', replacement: 'próximas sessões' },
  { term: 'taxas de presença', category: 'ui', replacement: 'taxa de comparecimento' },
  { term: 'palestras agendadas', category: 'ui', replacement: 'estudos agendados' },
  { term: 'gerar sermão', category: 'ui', replacement: 'criar estudo' },
  { term: 'abrir caderno', category: 'ui', replacement: 'abrir caderno do conselheiro' },
  { term: 'assistente de homilética', category: 'ui', replacement: 'assistente de aconselhamento' },
];

// Padrões de permissão (não bloquear)
const ALLOW_PATTERNS = [
  /^\s*\/\/.*/,
  /^\s*\/\*/,
  /pastorhub_/i,
  /TERMINOLOGY-INVENTORY/i,
  /CHANGELOG/i,
  /MIGRATION/i,
  /test.*pastor/i,
  /mock.*pastor/i,
  /github\.com.*pastor/i,
  /seed.*pastor/i,
  // Permitir em comentários JSDoc com @deprecated ou @legacy
  /@deprecated.*pastor/i,
  /@legacy.*pastor/i,
];

// Extensões de arquivo a verificar
const FILE_EXTENSIONS = ['.ts', '.tsx', '.js', '.jsx', '.html', '.css', '.md', '.json'];

// Obter lista de arquivos a verificar
function getFilesToCheck(mode) {
  try {
    let files = [];

    if (mode === 'staged') {
      // Arquivos staged no git (pre-commit)
      const output = execSync('git diff --cached --name-only', { encoding: 'utf-8' });
      files = output.trim().split('\n').filter(f => f);
    } else if (mode === 'diff') {
      // Diff contra main (CI PR)
      const output = execSync('git diff --name-only origin/main...HEAD', { encoding: 'utf-8' });
      files = output.trim().split('\n').filter(f => f);
    } else if (mode === 'all') {
      // Todo o código (CI full)
      const output = execSync('git ls-files', { encoding: 'utf-8' });
      files = output.trim().split('\n').filter(f => f);
    }

    // Filtrar por extensão e existência
    return files
      .filter(f => FILE_EXTENSIONS.some(ext => f.endsWith(ext)))
      .filter(f => fs.existsSync(f))
      .filter(f => !f.includes('node_modules') && !f.includes('.git') && !f.includes('dist') && !f.includes('build'));
  } catch (e) {
    console.error('⚠️  Erro ao obter arquivos do git:', e.message);
    return [];
  }
}

// Verificar se linha deve ser ignorada
function shouldIgnoreLine(line) {
  return ALLOW_PATTERNS.some(pattern => pattern.test(line));
}

// Escanear arquivo e retornar violações
function scanFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n');
  const violations = [];

  lines.forEach((line, lineIndex) => {
    if (shouldIgnoreLine(line)) return;

    LEGACY_TERMS.forEach(({ term, category, replacement }) => {
      const regex = new RegExp(`\\b${term.replace('.', '\\.')}\\b`, 'gi');
      let match;
      while ((match = regex.exec(line)) !== null) {
        violations.push({
          file: filePath,
          line: lineIndex + 1,
          column: match.index + 1,
          term: match[0],
          category,
          replacement,
          snippet: line.trim().substring(Math.max(0, match.index - 30), match.index + match[0].length + 30)
        });
      }
    });
  });

  return violations;
}

// Principal
function main() {
  const args = process.argv.slice(2);
  const mode = args.includes('--all') ? 'all' : args.includes('--diff') ? 'diff' : 'staged';
  const verbose = args.includes('--verbose');

  console.error(`🔍 Verificando terminologia (mode: ${mode})...`);

  const files = getFilesToCheck(mode);

  if (files.length === 0) {
    console.error('✅ Nenhum arquivo relevante para verificar.');
    process.exit(0);
  }

  console.error(`📁 Verificando ${files.length} arquivo(s)...`);

  let allViolations = [];
  let filesWithViolations = 0;

  files.forEach(file => {
    const violations = scanFile(file);
    if (violations.length > 0) {
      filesWithViolations++;
      allViolations.push(...violations);
      if (verbose) {
        violations.forEach(v => {
          console.error(`  ❌ ${v.file}:${v.line}:${v.column} — "${v.term}" (${v.category}) → use "${v.replacement}"`);
          console.error(`      ${v.snippet}`);
        });
      }
    }
  });

  if (allViolations.length > 0) {
    console.error(`\n🚨 FALHA: ${allViolations.length} violação(ões) de terminologia em ${filesWithViolations} arquivo(s)`);
    console.error('\n📋 Resumo por categoria:');
    const byCategory = {};
    allViolations.forEach(v => {
      byCategory[v.category] = (byCategory[v.category] || 0) + 1;
    });
    Object.entries(byCategory).sort((a, b) => b[1] - a[1]).forEach(([cat, count]) => {
      console.error(`   ${cat}: ${count}`);
    });

    if (!verbose) {
      console.error('\n💡 Use --verbose para ver detalhes de cada violação');
      console.error('💡 Execute "npm run terminology:inventory > TERMINOLOGY-INVENTORY.json" para relatório completo');
    }

    process.exit(1);
  } else {
    console.error('✅ Nenhuma violação de terminologia encontrada.');
    process.exit(0)
  }
}

main();