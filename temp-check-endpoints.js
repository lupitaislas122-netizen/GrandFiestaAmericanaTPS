const http = require('http');
const endpoints = [
  { path: '/destinos', method: 'GET' },
  { path: '/servicios', method: 'GET' },
  { path: '/hoteles', method: 'GET' },
  { path: '/habitaciones', method: 'GET' },
  { path: '/usuarios', method: 'GET' },
  { path: '/empleados', method: 'GET' },
  { path: '/login', method: 'POST', body: JSON.stringify({ correo: 'campos@gmail.com', clave: 'Denis Campos' }) }
];

const results = [];
let completed = 0;

endpoints.forEach((endpoint) => {
  const options = {
    host: 'localhost',
    port: 3000,
    path: endpoint.path,
    method: endpoint.method,
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': endpoint.body ? Buffer.byteLength(endpoint.body) : 0
    }
  };

  const req = http.request(options, (res) => {
    let body = '';
    res.on('data', (chunk) => body += chunk);
    res.on('end', () => {
      results.push({ path: endpoint.path, status: res.statusCode, body });
      completed += 1;
      if (completed === endpoints.length) {
        console.log(JSON.stringify(results, null, 2));
        process.exit(0);
      }
    });
  });

  req.on('error', (err) => {
    results.push({ path: endpoint.path, error: err.message });
    completed += 1;
    if (completed === endpoints.length) {
      console.log(JSON.stringify(results, null, 2));
      process.exit(0);
    }
  });

  if (endpoint.body) req.write(endpoint.body);
  req.end();
});
