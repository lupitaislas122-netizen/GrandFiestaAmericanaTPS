const http = require('http');
const endpoints = [
  { path: '/reservaciones', method: 'GET' },
  { path: '/consulta', method: 'GET' }
];

const request = (endpoint) => new Promise((resolve, reject) => {
  const req = http.request({ host: 'localhost', port: 3000, path: endpoint.path, method: endpoint.method }, (res) => {
    let body = '';
    res.on('data', (chunk) => body += chunk);
    res.on('end', () => resolve({ path: endpoint.path, status: res.statusCode, body }));
  });
  req.on('error', reject);
  req.end();
});

(async () => {
  const result = [];
  for (const endpoint of endpoints) {
    result.push(await request(endpoint));
  }
  console.log(JSON.stringify(result, null, 2));
})();
