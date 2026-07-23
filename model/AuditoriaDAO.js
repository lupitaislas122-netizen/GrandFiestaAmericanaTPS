const { Conexion } = require('./Conexion');

class AuditoriaDAO {
    constructor() {
        this.conexion = new Conexion();
    }

    convertirFila(row) {
        return {
            id: row.ID_AUDITORIA,
            usuario: row.USUARIO,
            accion: row.ACCION,
            modulo: row.MODULO,
            fecha: row.FECHA,
            detalle: row.DETALLE
        };
    }

    async listarTodos() {
        const connection = await this.conexion.conectar();

        try {
            const oracledb = require('oracledb');
            const result = await connection.execute(
                `SELECT ID_AUDITORIA, USUARIO, ACCION, MODULO, FECHA, DETALLE
                 FROM RESERVACIONES_USER.AUDITORIA
                 ORDER BY FECHA DESC, ID_AUDITORIA DESC`,
                [],
                { outFormat: oracledb.OUT_FORMAT_OBJECT }
            );

            return result.rows.map((row) => this.convertirFila(row));
        } finally {
            await connection.close();
        }
    }
}

module.exports = { AuditoriaDAO };
