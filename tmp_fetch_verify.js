const http = require('http');
const paths = ['/destinos', '/hoteles'];
let pending = paths.length;
paths.forEach((path) => {
  const options = { hostname: 'localhost', port: 3000, path, method: 'GET' };
  const req = http.request(options, (res) => {
    let body = '';
    res.on('data', (chunk) => body += chunk);
    res.on('end', () => {
      console.log('PATH', path, 'STATUS', res.statusCode);
      console.log(body);
      try {
        const parsed = JSON.parse(body);
        console.log('PARSED', JSON.stringify(parsed, null, 2));
      } catch (err) {
        console.error('PARSE ERROR', err.message);
      }
      if (--pending === 0) process.exit(0);
    });
  });
  req.on('error', (err) => {
    console.error('REQUEST ERROR', err.message);
    if (--pending === 0) process.exit(1);
  });
  req.end();
});
