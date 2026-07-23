const { Conexion } = require('./Conexion');

class ServicioDAO {
    constructor() {
        this.conexion = new Conexion();
    }

    async listarTodos() {
        const connection = await this.conexion.conectar();
        try {
            const oracledb = require('oracledb');
            const result = await connection.execute(
                `SELECT id, nombre, descripcion, precio, horario, estado
                 FROM RESERVACIONES_USER.servicios
                 ORDER BY id`,
                [],
                { outFormat: oracledb.OUT_FORMAT_OBJECT }
            );

            return result.rows.map((row) => ({
                id: row.ID,
                nombre: row.NOMBRE,
                descripcion: row.DESCRIPCION,
                precio: row.PRECIO,
                horario: row.HORARIO,
                estado: row.ESTADO
            }));
        } finally {
            if (connection) {
                await connection.close();
            }
        }
    }

    async obtenerPorId(id) {
        const connection = await this.conexion.conectar();
        try {
            const oracledb = require('oracledb');
            const result = await connection.execute(
                `SELECT id, nombre, descripcion, precio, horario, estado
                 FROM RESERVACIONES_USER.servicios
                 WHERE id = :id`,
                { id },
                { outFormat: oracledb.OUT_FORMAT_OBJECT }
            );

            const row = result.rows[0];
            return row ? {
                id: row.ID,
                nombre: row.NOMBRE,
                descripcion: row.DESCRIPCION,
                precio: row.PRECIO,
                horario: row.HORARIO,
                estado: row.ESTADO
            } : null;
        } finally {
            if (connection) {
                await connection.close();
            }
        }
    }

    async insertar(servicio) {
        const connection = await this.conexion.conectar();
        try {
            const result = await connection.execute(
                `SELECT 'SRV-' || LPAD(TO_CHAR(RESERVACIONES_USER.servicios_seq.NEXTVAL), 2, '0') AS nuevo_id FROM dual`
            );
            const id = result.rows[0][0];

            await connection.execute(
                `INSERT INTO RESERVACIONES_USER.servicios (id, nombre, descripcion, precio, horario, estado)
                 VALUES (:id, :nombre, :descripcion, :precio, :horario, :estado)`,
                {
                    id,
                    nombre: servicio.nombre,
                    descripcion: servicio.descripcion,
                    precio: servicio.precio,
                    horario: servicio.horario,
                    estado: servicio.estado
                }
            );

            await connection.commit();
            return { id, ...servicio };
        } finally {
            if (connection) {
                await connection.close();
            }
        }
    }

    async actualizar(servicio) {
        const connection = await this.conexion.conectar();
        try {
            await connection.execute(
                `UPDATE RESERVACIONES_USER.servicios
                 SET nombre = :nombre,
                     descripcion = :descripcion,
                     precio = :precio,
                     horario = :horario,
                     estado = :estado
                 WHERE id = :id`,
                {
                    id: servicio.id,
                    nombre: servicio.nombre,
                    descripcion: servicio.descripcion,
                    precio: servicio.precio,
                    horario: servicio.horario,
                    estado: servicio.estado
                }
            );
            await connection.commit();
            return true;
        } finally {
            if (connection) {
                await connection.close();
            }
        }
    }

    async eliminar(id) {
        const connection = await this.conexion.conectar();
        try {
            await connection.execute(
                `DELETE FROM RESERVACIONES_USER.servicios WHERE id = :id`,
                { id }
            );
            await connection.commit();
            return true;
        } finally {
            if (connection) {
                await connection.close();
            }
        }
    }
}

module.exports = { ServicioDAO };