const http = require('http');

function request(path, method = 'GET', body) {
  return new Promise((resolve, reject) => {
    const data = body ? JSON.stringify(body) : null;
    const req = http.request({
      hostname: '127.0.0.1',
      port: 3000,
      path,
      method,
      headers: data ? {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(data)
      } : {}
    }, (res) => {
      let responseBody = '';
      res.setEncoding('utf8');
      res.on('data', (chunk) => {
        responseBody += chunk;
      });
      res.on('end', () => {
        resolve({ statusCode: res.statusCode, body: responseBody });
      });
    });
    req.on('error', reject);
    if (data) req.write(data);
    req.end();
  });
}

(async () => {
  try {
    const created = await request('/destinos', 'POST', {
      nombre: 'Prueba CRUD',
      ubicacion: 'Verificación automática',
      atractivos: 'Validación en vivo',
      imagen: null
    });

    console.log('CREATE_STATUS', created.statusCode);
    console.log('CREATE_BODY', created.body);

    const parsed = JSON.parse(created.body);
    const deleted = await request(`/destinos/${parsed.id}`, 'DELETE');
    console.log('DELETE_STATUS', deleted.statusCode);
    console.log('DELETE_BODY', deleted.body);
  } catch (error) {
    console.error('VERIFY_ERROR', error.message);
    process.exit(1);
  }
})();
