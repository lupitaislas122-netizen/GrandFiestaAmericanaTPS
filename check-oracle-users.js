const oracledb = require('oracledb');
(async () => {
  const conn = await oracledb.getConnection({
    user: 'RESERVACIONES_USER',
    password: 'reservaciones123',
    connectString: 'localhost:1521/XEPDB1'
  });
  const result = await conn.execute(
    `SELECT ID_USUARIO, NOMBRE, CORREO, ROL, ESTADO FROM RESERVACIONES_USER.USUARIOS ORDER BY ID_USUARIO`,
    [],
    { outFormat: oracledb.OUT_FORMAT_OBJECT }
  );
  console.log(JSON.stringify(result.rows, null, 2));
  await conn.close();
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
