import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

test('loading/carregando: analisar anuncia carregando com aria-busy', () => {
  assert.match(main, /Carregando a analise/);
  assert.match(main, /aria-busy/);
});
test('empty/vazio: estado inicial vazio com proxima acao', () => {
  assert.match(html, /Nenhuma análise ainda/);
  assert.match(html, /exemplo pronto/i);
});
test('error/erro: falha ao analisar mostra erro com recuperacao', () => {
  assert.match(main, /erro ao analisar/i);
});
