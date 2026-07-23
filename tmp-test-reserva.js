const oracledb = require('oracledb');

(async () => {
  const conn = await oracledb.getConnection({
    user: 'RESERVACIONES_USER',
    password: 'reservaciones123',
    connectString: 'localhost:1521/XEPDB1'
  });

  try {
    const idRes = await conn.execute('SELECT NVL(MAX(ID_RESERVACION), 0) + 1 AS NUEVO_ID FROM RESERVACIONES_USER.RESERVACIONES');
    const nuevoId = idRes.rows[0][0];

    const sql = `INSERT INTO RESERVACIONES_USER.RESERVACIONES
      (ID_RESERVACION, NOMBRE_CLIENTE, FECHA_ENTRADA, FECHA_SALIDA, NUMERO_PERSONAS, ID_HOTEL, ID_LUGAR)
      VALUES (:id, :nombreCliente, TO_DATE(:fechaEntrada, 'YYYY-MM-DD'), TO_DATE(:fechaSalida, 'YYYY-MM-DD'), :numeroPersonas, :idHotel, :idLugar)`;

    const binds = {
      id: nuevoId,
      nombreCliente: 'TEST',
      fechaEntrada: '2026-07-24',
      fechaSalida: '2026-07-26',
      numeroPersonas: 2,
      idHotel: 4,
      idLugar: 6
    };

    console.log('binds', binds);
    await conn.execute(sql, binds);
    await conn.commit();
    console.log('ok', nuevoId);
  } finally {
    await conn.close();
  }
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
