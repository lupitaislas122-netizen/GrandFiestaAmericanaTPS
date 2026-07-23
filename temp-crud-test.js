const http = require('http');
const base = { host: 'localhost', port: 3000, headers: {'Content-Type': 'application/json'} };

const request = (options, body) => new Promise((resolve, reject) => {
  const req = http.request(options, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => resolve({ status: res.statusCode, body: data }));
  });
  req.on('error', reject);
  if (body) req.write(body);
  req.end();
});

(async () => {
  try {
    const createBody = JSON.stringify({ nombre: 'Test CRUD Servicio', descripcion: 'Temporal', precio: 123, horario: '12:00', estado: 'Disponible' });
    const create = await request({ ...base, path: '/servicios', method: 'POST', headers: { ...base.headers, 'Content-Length': Buffer.byteLength(createBody) } }, createBody);
    console.log('CREATE', create.status, create.body);
    const created = JSON.parse(create.body);
    const id = created.id;
    if (!id) throw new Error('No id returned');

    const updateBody = JSON.stringify({ id, nombre: 'Test CRUD Servicio', descripcion: 'Temporal actualizado', precio: 456, horario: '14:00', estado: 'No Disponible' });
    const update = await request({ ...base, path: `/servicios/${id}`, method: 'PUT', headers: { ...base.headers, 'Content-Length': Buffer.byteLength(updateBody) } }, updateBody);
    console.log('UPDATE', update.status, update.body);

    const get = await request({ ...base, path: `/servicios/${id}`, method: 'GET', headers: base.headers });
    console.log('GET', get.status, get.body);

    const del = await request({ ...base, path: `/servicios/${id}`, method: 'DELETE', headers: base.headers });
    console.log('DELETE', del.status, del.body);
  } catch (error) {
    console.error('ERROR', error.message, error.stack);
    process.exit(1);
  }
})();
