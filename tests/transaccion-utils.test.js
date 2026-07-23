const test = require('node:test');
const assert = require('node:assert/strict');

const { normalizarIdLugar } = require('../model/transaccionUtils');

test('convierte los códigos de destino como GFA-DEST-06 a un número válido para Oracle', () => {
  assert.equal(normalizarIdLugar('GFA-DEST-06'), 6);
  assert.equal(normalizarIdLugar('GFA-DEST-22'), 22);
});

test('mantiene valores numéricos ya convertidos', () => {
  assert.equal(normalizarIdLugar(6), 6);
  assert.equal(normalizarIdLugar('6'), 6);
});
