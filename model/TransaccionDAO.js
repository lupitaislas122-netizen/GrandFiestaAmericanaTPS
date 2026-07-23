const { Conexion } = require('./Conexion');

class TransaccionDAO {
    constructor() {
        this.conexion = new Conexion();
    }

    convertirFila(row) {
        return {
            id: row.ID_RESERVACION,
            nombreCliente: row.NOMBRE_CLIENTE,
            fechaEntrada: this.formatearFecha(row.FECHA_ENTRADA),
            fechaSalida: this.formatearFecha(row.FECHA_SALIDA),
            numeroPersonas: row.NUMERO_PERSONAS,
            idHotel: row.ID_HOTEL,
            idLugar: row.ID_LUGAR,
            destinoReferencia: ''
        };
    }

    formatearFecha(fecha) {
        if (!fecha) return null;
        if (fecha instanceof Date) return fecha.toISOString().slice(0, 10);
        return String(fecha).slice(0, 10);
    }

    async listarTodos() {
        const connection = await this.conexion.conectar();

        try {
            const oracledb = require('oracledb');
            const result = await connection.execute(
                `SELECT ID_RESERVACION, NOMBRE_CLIENTE, FECHA_ENTRADA,
                        FECHA_SALIDA, NUMERO_PERSONAS, ID_HOTEL, ID_LUGAR
                 FROM RESERVACIONES_USER.RESERVACIONES
                 ORDER BY ID_RESERVACION DESC`,
                [],
                { outFormat: oracledb.OUT_FORMAT_OBJECT }
            );

            return result.rows.map((row) => this.convertirFila(row));
        } finally {
            await connection.close();
        }
    }

    async obtenerPorId(id) {
        const connection = await this.conexion.conectar();

        try {
            const oracledb = require('oracledb');
            const result = await connection.execute(
                `SELECT ID_RESERVACION, NOMBRE_CLIENTE, FECHA_ENTRADA,
                        FECHA_SALIDA, NUMERO_PERSONAS, ID_HOTEL, ID_LUGAR
                 FROM RESERVACIONES_USER.RESERVACIONES
                 WHERE ID_RESERVACION = :id`,
                { id: Number(id) },
                { outFormat: oracledb.OUT_FORMAT_OBJECT }
            );

            return result.rows[0] ? this.convertirFila(result.rows[0]) : null;
        } finally {
            await connection.close();
        }
    }

    async insertar(transaccion) {
        const connection = await this.conexion.conectar();

        try {
            const resultadoId = await connection.execute(
                `SELECT NVL(MAX(ID_RESERVACION), 0) + 1
                 FROM RESERVACIONES_USER.RESERVACIONES`
            );
            const nuevoId = resultadoId.rows[0][0];

            await connection.execute(
                `INSERT INTO RESERVACIONES_USER.RESERVACIONES
                 (ID_RESERVACION, NOMBRE_CLIENTE, FECHA_ENTRADA, FECHA_SALIDA,
                  NUMERO_PERSONAS, ID_HOTEL, ID_LUGAR)
                 VALUES (:id, :nombreCliente, TO_DATE(:fechaEntrada, 'YYYY-MM-DD'),
                         TO_DATE(:fechaSalida, 'YYYY-MM-DD'), :numeroPersonas,
                         :idHotel, :idLugar)`,
                {
                    id: nuevoId,
                    nombreCliente: transaccion.getNombreCliente(),
                    fechaEntrada: transaccion.getFechaEntrada(),
                    fechaSalida: transaccion.getFechaSalida(),
                    numeroPersonas: transaccion.getNumeroPersonas(),
                    idHotel: transaccion.getIdHotel(),
                    idLugar: transaccion.getIdLugar()
                }
            );

            await connection.commit();
            transaccion.setId(nuevoId);
            return { id: nuevoId, ...transaccion };
        } finally {
            await connection.close();
        }
    }

    async actualizar(transaccion) {
        const connection = await this.conexion.conectar();

        try {
            await connection.execute(
                `UPDATE RESERVACIONES_USER.RESERVACIONES
                 SET NOMBRE_CLIENTE = :nombreCliente,
                     FECHA_ENTRADA = TO_DATE(:fechaEntrada, 'YYYY-MM-DD'),
                     FECHA_SALIDA = TO_DATE(:fechaSalida, 'YYYY-MM-DD'),
                     NUMERO_PERSONAS = :numeroPersonas,
                     ID_HOTEL = :idHotel,
                     ID_LUGAR = :idLugar
                 WHERE ID_RESERVACION = :id`,
                {
                    id: Number(transaccion.getId()),
                    nombreCliente: transaccion.getNombreCliente(),
                    fechaEntrada: transaccion.getFechaEntrada(),
                    fechaSalida: transaccion.getFechaSalida(),
                    numeroPersonas: transaccion.getNumeroPersonas(),
                    idHotel: transaccion.getIdHotel(),
                    idLugar: transaccion.getIdLugar()
                }
            );

            await connection.commit();
            return true;
        } finally {
            await connection.close();
        }
    }

    async eliminar(id) {
        const connection = await this.conexion.conectar();

        try {
            await connection.execute(
                `DELETE FROM RESERVACIONES_USER.RESERVACIONES
                 WHERE ID_RESERVACION = :id`,
                { id: Number(id) }
            );

            await connection.commit();
            return true;
        } finally {
            await connection.close();
        }
    }
}

module.exports = { TransaccionDAO };
