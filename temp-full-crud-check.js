const http = require('http');
const base = { host: 'localhost', port: 3000, headers: { 'Content-Type': 'application/json' } };
const request = (options, body) => new Promise((resolve, reject) => {
  const req = http.request(options, (res) => {
    let data = '';
    res.on('data', (chunk) => data += chunk);
    res.on('end', () => resolve({ status: res.statusCode, body: data }));
  });
  req.on('error', reject);
  if (body) req.write(body);
  req.end();
});

const run = async () => {
  const tests = [];

  const servicioBody = JSON.stringify({ nombre: 'CRUD Servicio Test', descripcion: 'Temporal', precio: 150, horario: '10:00', estado: 'Disponible' });
  const servicioCreate = await request({ ...base, path: '/servicios', method: 'POST', headers: { ...base.headers, 'Content-Length': Buffer.byteLength(servicioBody) } }, servicioBody);
  tests.push({ step: 'create servicio', result: servicioCreate });
  const servicioId = JSON.parse(servicioCreate.body).id;
  const servicioUpdateBody = JSON.stringify({ nombre: 'CRUD Servicio Test', descripcion: 'Actualizado', precio: 175, horario: '11:00', estado: 'No Disponible' });
  tests.push({ step: 'update servicio', result: await request({ ...base, path: `/servicios/${servicioId}`, method: 'PUT', headers: { ...base.headers, 'Content-Length': Buffer.byteLength(servicioUpdateBody) } }, servicioUpdateBody) });
  tests.push({ step: 'get servicio', result: await request({ ...base, path: `/servicios/${servicioId}`, method: 'GET', headers: base.headers }) });
  tests.push({ step: 'delete servicio', result: await request({ ...base, path: `/servicios/${servicioId}`, method: 'DELETE', headers: base.headers }) });

  const destinoBody = JSON.stringify({ imagen: null, nombre: 'CRUD Destino Test', ubicacion: 'Test', atractivos: 'Nada' });
  const destinoCreate = await request({ ...base, path: '/destinos', method: 'POST', headers: { ...base.headers, 'Content-Length': Buffer.byteLength(destinoBody) } }, destinoBody);
  tests.push({ step: 'create destino', result: destinoCreate });
  const destinoId = JSON.parse(destinoCreate.body).id;
  const destinoUpdateBody = JSON.stringify({ imagen: null, nombre: 'CRUD Destino Test', ubicacion: 'Test actualizado', atractivos: 'Nada nuevo' });
  tests.push({ step: 'update destino', result: await request({ ...base, path: `/destinos/${destinoId}`, method: 'PUT', headers: { ...base.headers, 'Content-Length': Buffer.byteLength(destinoUpdateBody) } }, destinoUpdateBody) });
  tests.push({ step: 'get destino', result: await request({ ...base, path: `/destinos/${destinoId}`, method: 'GET', headers: base.headers }) });
  tests.push({ step: 'delete destino', result: await request({ ...base, path: `/destinos/${destinoId}`, method: 'DELETE', headers: base.headers }) });

  const hotelBody = JSON.stringify({ nombre: 'CRUD Hotel Test', ubicacion: 'Testic', categoria: '4 estrellas', habitaciones: 10 });
  const hotelCreate = await request({ ...base, path: '/hoteles', method: 'POST', headers: { ...base.headers, 'Content-Length': Buffer.byteLength(hotelBody) } }, hotelBody);
  tests.push({ step: 'create hotel', result: hotelCreate });
  const hotelId = JSON.parse(hotelCreate.body).id;
  const hotelUpdateBody = JSON.stringify({ nombre: 'CRUD Hotel Test', ubicacion: 'Testic actualizado', categoria: '5 estrellas', habitaciones: 12 });
  tests.push({ step: 'update hotel', result: await request({ ...base, path: `/hoteles/${hotelId}`, method: 'PUT', headers: { ...base.headers, 'Content-Length': Buffer.byteLength(hotelUpdateBody) } }, hotelUpdateBody) });
  tests.push({ step: 'get hotel', result: await request({ ...base, path: `/hoteles/${hotelId}`, method: 'GET', headers: base.headers }) });
  tests.push({ step: 'delete hotel', result: await request({ ...base, path: `/hoteles/${hotelId}`, method: 'DELETE', headers: base.headers }) });

  const usuarioBody = JSON.stringify({ nombre: 'Test Usuario CRUD', correo: `test-usuario-${Date.now()}@demo.com`, rol: 'Operador', estado: 'Activo' });
  const usuarioCreate = await request({ ...base, path: '/usuarios', method: 'POST', headers: { ...base.headers, 'Content-Length': Buffer.byteLength(usuarioBody) } }, usuarioBody);
  tests.push({ step: 'create usuario', result: usuarioCreate });
  const usuarioId = JSON.parse(usuarioCreate.body).id;
  const usuarioUpdateBody = JSON.stringify({ nombre: 'Test Usuario CRUD', correo: `test-updated-${Date.now()}@demo.com`, rol: 'Recepción', estado: 'Inactivo' });
  tests.push({ step: 'update usuario', result: await request({ ...base, path: `/usuarios/${usuarioId}`, method: 'PUT', headers: { ...base.headers, 'Content-Length': Buffer.byteLength(usuarioUpdateBody) } }, usuarioUpdateBody) });
  tests.push({ step: 'get usuario', result: await request({ ...base, path: `/usuarios/${usuarioId}`, method: 'GET', headers: base.headers }) });
  tests.push({ step: 'delete usuario', result: await request({ ...base, path: `/usuarios/${usuarioId}`, method: 'DELETE', headers: base.headers }) });

  const empleadoBody = JSON.stringify({ nombre: 'Test Empleado CRUD', puesto: 'Test', correo: `test-empleado-${Date.now()}@demo.com`, estado: 'Activo' });
  const empleadoCreate = await request({ ...base, path: '/empleados', method: 'POST', headers: { ...base.headers, 'Content-Length': Buffer.byteLength(empleadoBody) } }, empleadoBody);
  tests.push({ step: 'create empleado', result: empleadoCreate });
  const empleadoId = JSON.parse(empleadoCreate.body).id;
  const empleadoUpdateBody = JSON.stringify({ nombre: 'Test Empleado CRUD', puesto: 'Test actual', correo: `test-empleado-updated-${Date.now()}@demo.com`, estado: 'Inactivo' });
  tests.push({ step: 'update empleado', result: await request({ ...base, path: `/empleados/${empleadoId}`, method: 'PUT', headers: { ...base.headers, 'Content-Length': Buffer.byteLength(empleadoUpdateBody) } }, empleadoUpdateBody) });
  tests.push({ step: 'get empleado', result: await request({ ...base, path: `/empleados/${empleadoId}`, method: 'GET', headers: base.headers }) });
  tests.push({ step: 'delete empleado', result: await request({ ...base, path: `/empleados/${empleadoId}`, method: 'DELETE', headers: base.headers }) });

  console.log(JSON.stringify(tests.map(t => ({ step: t.step, status: t.result.status, body: t.result.body ? t.result.body.slice(0, 200) : '' })), null, 2));
};

run().catch((err) => { console.error(err); process.exit(1); });
