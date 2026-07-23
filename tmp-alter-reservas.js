const oracledb = require('oracledb');

(async () => {
  const conn = await oracledb.getConnection({
    user: 'RESERVACIONES_USER',
    password: 'reservaciones123',
    connectString: 'localhost:1521/XEPDB1'
  });

  try {
    await conn.execute(`ALTER TABLE RESERVACIONES_USER.RESERVACIONES MODIFY (ID_LUGAR VARCHAR2(20))`);
    await conn.commit();
    const res = await conn.execute(`SELECT COLUMN_NAME, DATA_TYPE, DATA_LENGTH FROM ALL_TAB_COLUMNS WHERE OWNER = 'RESERVACIONES_USER' AND TABLE_NAME = 'RESERVACIONES' AND COLUMN_NAME = 'ID_LUGAR'`);
    console.log(JSON.stringify(res.rows));
  } finally {
    await conn.close();
  }
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
