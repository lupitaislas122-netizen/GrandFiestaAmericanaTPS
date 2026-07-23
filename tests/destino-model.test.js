const test = require('node:test');
const assert = require('node:assert/strict');

const { DestinoModel } = require('../model/DestinoModel');

test('actualizar envía el texto de atractivos en el payload', async () => {
  const calls = [];
  global.fetch = async (url, options) => {
    calls.push({ url, options });
    return {
      ok: true,
      json: async () => ({ ok: true }),
      text: async () => '',
      status: 200,
      headers: new Map(),
      async arrayBuffer() {
        return Buffer.from('');
      }
    };
  };

  const model = new DestinoModel();
  await model.actualizar('D-1', '', 'Nombre', 'Ubicación', 'Atractivos editados');

  const payload = JSON.parse(calls[0].options.body);
  assert.equal(payload.atractivos, 'Atractivos editados');
});
