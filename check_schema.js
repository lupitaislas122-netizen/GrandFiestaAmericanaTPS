const { Conexion } = require('./model/Conexion');

(async () => {
  const conn = await new Conexion().conectar();
  try {
    const tables = [
      'DESTINOS', 'HOTELES', 'HABITACIONES', 'SERVICIOS', 'USUARIOS', 'EMPLEADOS', 'RESERVACIONES'
    ];
    const result = await conn.execute(
      `SELECT table_name FROM user_tables WHERE table_name IN (:1,:2,:3,:4,:5,:6,:7) ORDER BY table_name`,
      tables
    );
    console.log('TABLES', JSON.stringify(result.rows));

    const columns = await conn.execute(
      `SELECT column_name FROM user_tab_columns WHERE table_name = 'HOTELES' ORDER BY column_id`
    );
    console.log('HOTEL_COLUMNS', JSON.stringify(columns.rows));

    const columnsHab = await conn.execute(
      `SELECT column_name FROM user_tab_columns WHERE table_name = 'HABITACIONES' ORDER BY column_id`
    );
    console.log('HABITACION_COLUMNS', JSON.stringify(columnsHab.rows));
  } finally {
    await conn.close();
  }
})();
