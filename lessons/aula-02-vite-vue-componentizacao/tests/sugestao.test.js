import test from 'node:test'
import assert from 'node:assert/strict'
import { validarSugestao as validar } from '../src/validarSugestao.js'
const titulo = 'Painel EDA'
const descricao = 'Melhorar a leitura dos indicadores.'
test('T01: vazio', () => { const r = validar('', ''); assert.equal(r.valido,false); assert.ok(r.erros.titulo && r.erros.descricao) })
test('T02: espaços', () => assert.equal(validar('   ', '  ').valido,false))
for (const [n,ok] of [[4,false],[5,true],[60,true],[61,false]]) test('T03: título '+n, () => assert.equal(validar('a'.repeat(n),descricao).valido,ok))
for (const [n,ok] of [[14,false],[15,true],[300,true],[301,false]]) test('T04: descrição '+n, () => assert.equal(validar(titulo,'a'.repeat(n)).valido,ok))
test('T05: trim e espaços internos', () => assert.deepEqual(validar('  Painel  EDA  ','  Melhorar  os indicadores.  ').dados,{titulo:'Painel  EDA',descricao:'Melhorar  os indicadores.'}))
test('T06: somente título inválido', () => { const r=validar('abc',descricao); assert.ok(r.erros.titulo); assert.equal(r.erros.descricao,'') })
test('T06: somente descrição inválida', () => { const r=validar(titulo,'abc'); assert.ok(r.erros.descricao); assert.equal(r.erros.titulo,'') })
test('T07: revalidação de entrada corrigida', () => { assert.equal(validar('abc',descricao).valido,false); assert.equal(validar(titulo,descricao).valido,true) })
test('quebra de linha interna preservada', () => assert.equal(validar(titulo,'Melhorar a leitura\ndos indicadores.').dados.descricao,'Melhorar a leitura\ndos indicadores.'))
