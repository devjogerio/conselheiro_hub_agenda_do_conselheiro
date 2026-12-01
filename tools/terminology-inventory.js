#!/usr/bin/env node
/**
 * Terminology Inventory Script
 *
 * Escaneia todo o código fonte (React + Estático) em busca de termos pastorais legados
 * Gera relatório JSON para rastreabilidade da transformação
 *
 * Uso: node tools/terminology-inventory.js > TERMINOLOGY-INVENTORY.json
 */

const fs = require('fs');
const path = require('path');

// Configuração: pastas a escanear (diretórios base)
const SCAN_DIRS = [
  'src',
  'pastorhub-static/js',
  'pastorhub-static'
];

// Extensões de arquivo a processar
const FILE_EXTENSIONS = ['.ts', '.tsx', '.js', '.jsx', '.html', '.css', '.json', '.md'];

// Termos legados a detectar (case-insensitive)
const LEGACY_TERMS = [
  // Pastor / Pastoral
  { term: 'pastor', category: 'persona', replacement: 'conselheiro bíblico' },
  { term: 'pastoral', category: 'adjetivo', replacement: 'de aconselhamento' },
  { term: 'pastoris', category: 'variação', replacement: 'conselheiro bíblico' },
  { term: 'pr\\.', category: 'abreviação', replacement: 'cb.' },
  { term: 'pra\\.', category: 'abreviação', replacement: 'cb.' },

  // Atendimento / Visitação
  { term: 'atendimento', category: 'core', replacement: 'sessão de aconselhamento' },
  { term: 'visitaçao pastoral', category: 'tipo', replacement: 'visita de acompanhamento' },
  { term: 'visitação pastoral', category: 'tipo', replacement: 'visita de acompanhamento' },
  { term: 'visita pastoral', category: 'tipo', replacement: 'visita de acompanhamento' },
  { term: 'aconcelhamento pastoral', category: 'tipo', replacement: 'aconselhamento bíblico' },
  { term: 'oração pastoral', category: 'tipo', replacement: 'intercessão / oração guiada' },

  // Sermão / Pregação / Homilética
  { term: 'sermão', category: 'conteúdo', replacement: 'estudo / material de apoio' },
  { term: 'sermoes', category: 'conteúdo', replacement: 'estudos / materiais de apoio' },
  { term: 'pregar', category: 'ação', replacement: 'realizar / ministrar' },
  { term: 'pregado', category: 'status', replacement: 'realizado' },
  { term: 'pregação', category: 'ação', replacement: 'ministração / estudo' },
  { term: 'homilética', category: 'disciplina', replacement: 'aconselhamento bíblico' },
  { term: 'caderno do pastor', category: 'módulo', replacement: 'caderno do conselheiro' },
  { term: 'caderno pastoral', category: 'módulo', replacement: 'caderno do conselheiro' },

  // Ovelha / Membro / Igreja
  { term: 'ovelha', category: 'pessoa', replacement: 'aconselhado' },
  { term: 'ovelhas', category: 'pessoa', replacement: 'aconselhados' },
  { term: 'membro', category: 'pessoa', replacement: 'aconselhado' },
  { term: 'membros', category: 'pessoa', replacement: 'aconselhados' },
  { term: 'igreja', category: 'local', replacement: 'comunidade / local de atendimento' },
  { term: 'culto', category: 'evento', replacement: 'encontro / sessão' },
  { term: 'celebração', category: 'evento', replacement: 'encontro' },
  { term: 'discipulado', category: 'processo', replacement: 'acompanhamento / discipulado bíblico' },

  // Tipos de atendimento legados (enum values)
  { term: 'visitação', category: 'tipo_atendimento', replacement: 'visita de acompanhamento' },
  { term: 'oração', category: 'tipo_atendimento', replacement: 'intercessão' },

  // UI Strings comuns
  { term: 'agenda pastoral', category: 'ui', replacement: 'agenda de aconselhamento' },
  { term: 'próximos atendimentos', category: 'ui', replacement: 'próximas sessões' },
  { term: 'taxas de presença', category: 'ui', replacement: 'taxa de comparecimento' },
  { term: 'palestras agendadas', category: 'ui', replacement: 'estudos agendados' },
  { term: 'gerar sermão', category: 'ui', replacement: 'criar estudo' },
  { term: 'abrir caderno', category: 'ui', replacement: 'abrir caderno do conselheiro' },
  { term: 'assistente de homilética', category: 'ui', replacement: 'assistente de aconselhamento' },
];

// Padrões de contexto para permitir (não contar como violação)
const ALLOW_PATTERNS = [
  // Comentários
  /^\s*\/\/.*/,
  /^\s*\/\*/,
  // localStorage keys legadas (migração)
  /pastorhub_/i,
  // Arquivos de inventário/changelog
  /TERMINOLOGY-INVENTORY/i,
  /CHANGELOG/i,
  /MIGRATION/i,
  // Strings de exemplo em testes
  /test.*pastor/i,
  /mock.*pastor/i,
  // URLs / caminhos
  /github\.com.*pastor/i,
  // Nomes próprios em dados de seed (ex: "Pastor João" em seed de usuários)
  /seed.*pastor/i,
];

// Função para verificar se uma linha deve ser ignorada
function shouldIgnoreLine(line, filePath) {
  // Ignorar arquivos inteiros
  if (filePath.includes('node_modules') || filePath.includes('.git') || filePath.includes('dist') || filePath.includes('build')) {
    return true;
  }
  // Ignorar linhas que casam com padrões de permissão
  return ALLOW_PATTERNS.some(pattern => pattern.test(line));
}

// Função para extrair contexto da ocorrência
function getContext(lines, lineIndex, radius = 2) {
  const start = Math.max(0, lineIndex - radius);
  const end = Math.min(lines.length, lineIndex + radius + 1);
  return lines.slice(start, end).map((l, i) => ({
    line: start + i + 1,
    content: l.trim(),
    isMatch: i === radius
  }));
}

// Escanear um arquivo
function scanFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n');
  const occurrences = [];

  lines.forEach((line, lineIndex) => {
    if (shouldIgnoreLine(line, filePath)) return;

    LEGACY_TERMS.forEach(({ term, category, replacement }) => {
      // Regex com word boundaries para evitar falsos positivos
      const regex = new RegExp(`\\b${term.replace('.', '\\.')}\\b`, 'gi');
      let match;
      while ((match = regex.exec(line)) !== null) {
        occurrences.push({
          file: filePath,
          line: lineIndex + 1,
          column: match.index + 1,
          term: match[0],
          category,
          replacement,
          context: getContext(lines, lineIndex)
        });
      }
    });
  });

  return occurrences;
}

// Função recursiva para obter todos os arquivos
function getAllFiles(dir, files = []) {
  const items = fs.readdirSync(dir, { withFileTypes: true });

  for (const item of items) {
    const fullPath = path.join(dir, item.name);

    // Pular diretórios ignorados
    if (item.isDirectory()) {
      if (!['node_modules', '.git', 'dist', 'build', '.vite', 'coverage'].includes(item.name)) {
        getAllFiles(fullPath, files);
      }
    } else if (item.isFile()) {
      const ext = path.extname(item.name);
      if (FILE_EXTENSIONS.includes(ext)) {
        files.push(fullPath);
      }
    }
  }

  return files;
}

// Principal
function main() {
  console.error('🔍 Iniciando inventário de terminologia pastoral...');

  let allFiles = [];
  SCAN_DIRS.forEach(dir => {
    if (fs.existsSync(dir)) {
      const files = getAllFiles(dir);
      allFiles.push(...files);
    } else {
      console.error(`⚠️  Diretório não encontrado: ${dir}`);
    }
  });

  console.error(`📁 ${allFiles.length} arquivos a escanear`);

  let allOccurrences = [];
  let filesWithOccurrences = new Set();
  let categoryCounts = {};

  allFiles.forEach(file => {
    const occs = scanFile(file);
    if (occs.length > 0) {
      filesWithOccurrences.add(file);
      allOccurrences.push(...occs);
      occs.forEach(o => {
        categoryCounts[o.category] = (categoryCounts[o.category] || 0) + 1;
      });
    }
  });

  // Agrupar por arquivo para relatório
  const byFile = {};
  allOccurrences.forEach(o => {
    if (!byFile[o.file]) byFile[o.file] = [];
    byFile[o.file].push(o);
  });

  // Gerar relatório
  const report = {
    generatedAt: new Date().toISOString(),
    summary: {
      totalFilesScanned: allFiles.length,
      filesWithOccurrences: filesWithOccurrences.size,
      totalOccurrences: allOccurrences.length,
      byCategory: categoryCounts
    },
    occurrences: allOccurrences,
    byFile: Object.entries(byFile).map(([file, occs]) => ({
      file,
      count: occs.length,
      categories: [...new Set(occs.map(o => o.category))],
      occurrences: occs
    })).sort((a, b) => b.count - a.count),
    legacyTerms: LEGACY_TERMS.map(t => ({
      term: t.term,
      category: t.category,
      replacement: t.replacement,
      count: allOccurrences.filter(o => o.category === t.category).length
    })).filter(t => t.count > 0).sort((a, b) => b.count - a.count)
  };

  // Output JSON para stdout
  console.log(JSON.stringify(report, null, 2));

  // Log resumo para stderr
  console.error('\n📊 RESUMO DO INVENTÁRIO:');
  console.error(`   Arquivos escaneados: ${report.summary.totalFilesScanned}`);
  console.error(`   Arquivos com ocorrências: ${report.summary.filesWithOccurrences}`);
  console.error(`   Total de ocorrências: ${report.summary.totalOccurrences}`);
  console.error('\n   Por categoria:');
  Object.entries(report.summary.byCategory).sort((a, b) => b[1] - a[1]).forEach(([cat, count]) => {
    console.error(`     ${cat}: ${count}`);
  });
  console.error('\n✅ Inventário concluído. Salve o stdout em TERMINOLOGY-INVENTORY.json');
}

main();