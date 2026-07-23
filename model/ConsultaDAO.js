const { Conexion } = require('./Conexion');

class ConsultaDAO {
    constructor() {
        this.conexion = new Conexion();
    }

    async listarTodos() {
        const connection = await this.conexion.conectar();

        try {
            const oracledb = require('oracledb');
            const hoteles = await connection.execute(
                `SELECT ID_HOTEL AS ID, 'Hotel' AS TIPO, NOMBRE,
                        DIRECCION AS UBICACION, CATEGORIA AS DETALLE
                 FROM RESERVACIONES_USER.HOTELES
                 ORDER BY NOMBRE`,
                [],
                { outFormat: oracledb.OUT_FORMAT_OBJECT }
            );
            const destinos = await connection.execute(
                `SELECT ID, 'Destino' AS TIPO, NOMBRE,
                        UBICACION, ATRACTIVOS AS DETALLE
                 FROM RESERVACIONES_USER.DESTINOS
                 ORDER BY NOMBRE`,
                [],
                { outFormat: oracledb.OUT_FORMAT_OBJECT }
            );

            return hoteles.rows.concat(destinos.rows).map((row) => ({
                id: row.ID,
                tipo: row.TIPO,
                nombre: row.NOMBRE,
                ubicacion: row.UBICACION,
                detalle: row.DETALLE
            }));
        } finally {
            await connection.close();
        }
    }
}

module.exports = { ConsultaDAO };
