const { Conexion } = require('./Conexion');

class HabitacionDAO {
    constructor() {
        this.conexion = new Conexion();
    }

    convertirFila(row) {
        return {
            id: row.ID_HABITACION,
            numero: row.NUMERO,
            tipo: row.TIPO,
            precio: row.PRECIO,
            estado: row.ESTADO,
            hotel: row.HOTEL
        };
    }

    async listarTodos() {
        const connection = await this.conexion.conectar();

        try {
            const oracledb = require('oracledb');
            const result = await connection.execute(
                `SELECT ID_HABITACION, NUMERO, TIPO, PRECIO, ESTADO, HOTEL
                 FROM RESERVACIONES_USER.HABITACIONES
                 ORDER BY ID_HABITACION`,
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
                `SELECT ID_HABITACION, NUMERO, TIPO, PRECIO, ESTADO, HOTEL
                 FROM RESERVACIONES_USER.HABITACIONES
                 WHERE ID_HABITACION = :id`,
                { id: Number(id) },
                { outFormat: oracledb.OUT_FORMAT_OBJECT }
            );

            return result.rows[0] ? this.convertirFila(result.rows[0]) : null;
        } finally {
            await connection.close();
        }
    }

    async insertar(habitacion) {
        const connection = await this.conexion.conectar();

        try {
            const resultadoId = await connection.execute(
                `SELECT NVL(MAX(ID_HABITACION), 0) + 1
                 FROM RESERVACIONES_USER.HABITACIONES`
            );
            const nuevoId = resultadoId.rows[0][0];

            await connection.execute(
                `INSERT INTO RESERVACIONES_USER.HABITACIONES
                 (ID_HABITACION, NUMERO, TIPO, PRECIO, ESTADO, HOTEL)
                 VALUES (:id, :numero, :tipo, :precio, :estado, :hotel)`,
                {
                    id: nuevoId,
                    numero: habitacion.getNumero(),
                    tipo: habitacion.getTipo(),
                    precio: habitacion.getPrecio(),
                    estado: habitacion.getEstado(),
                    hotel: habitacion.getHotel()
                }
            );

            await connection.commit();
            habitacion.setId(nuevoId);
            return { id: nuevoId, numero: habitacion.getNumero(), tipo: habitacion.getTipo(), precio: habitacion.getPrecio(), estado: habitacion.getEstado(), hotel: habitacion.getHotel() };
        } finally {
            await connection.close();
        }
    }

    async actualizar(habitacion) {
        const connection = await this.conexion.conectar();

        try {
            await connection.execute(
                `UPDATE RESERVACIONES_USER.HABITACIONES
                 SET NUMERO = :numero, TIPO = :tipo, PRECIO = :precio,
                     ESTADO = :estado, HOTEL = :hotel
                 WHERE ID_HABITACION = :id`,
                {
                    id: Number(habitacion.getId()),
                    numero: habitacion.getNumero(),
                    tipo: habitacion.getTipo(),
                    precio: habitacion.getPrecio(),
                    estado: habitacion.getEstado(),
                    hotel: habitacion.getHotel()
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
                `DELETE FROM RESERVACIONES_USER.HABITACIONES
                 WHERE ID_HABITACION = :id`,
                { id: Number(id) }
            );

            await connection.commit();
            return true;
        } finally {
            await connection.close();
        }
    }
}

module.exports = { HabitacionDAO };
