const { Conexion } = require('./Conexion');

class DestinoDAO {
    constructor() {
        this.conexion = new Conexion();
    }

    async listarTodos() {
        const connection = await this.conexion.conectar();
        try {
            const oracledb = require('oracledb');
            const result = await connection.execute(
                `SELECT id, imagen, nombre, ubicacion, atractivos
                 FROM RESERVACIONES_USER.destinos
                 ORDER BY id`,
                [],
                { outFormat: oracledb.OUT_FORMAT_OBJECT }
            );

            return result.rows.map((row) => ({
                id: row.ID,
                imagen: row.IMAGEN,
                nombre: row.NOMBRE,
                ubicacion: row.UBICACION,
                atractivos: row.ATRACTIVOS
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
                `SELECT id, imagen, nombre, ubicacion, atractivos
                 FROM RESERVACIONES_USER.destinos
                 WHERE id = :id`,
                { id },
                { outFormat: oracledb.OUT_FORMAT_OBJECT }
            );

            const row = result.rows[0];
            return row ? {
                id: row.ID,
                imagen: row.IMAGEN,
                nombre: row.NOMBRE,
                ubicacion: row.UBICACION,
                atractivos: row.ATRACTIVOS
            } : null;
        } finally {
            if (connection) {
                await connection.close();
            }
        }
    }

    async insertar(destino) {
        const connection = await this.conexion.conectar();
        try {
            const result = await connection.execute(
                `SELECT 'GFA-DEST-' || LPAD(TO_CHAR(RESERVACIONES_USER.destinos_seq.NEXTVAL), 2, '0') AS nuevo_id FROM dual`
            );
            const id = result.rows[0][0];

            await connection.execute(
                `INSERT INTO RESERVACIONES_USER.destinos (id, imagen, nombre, ubicacion, atractivos)
                 VALUES (:id, :imagen, :nombre, :ubicacion, :atractivos)`,
                {
                    id,
                    imagen: destino.imagen || null,
                    nombre: destino.nombre,
                    ubicacion: destino.ubicacion,
                    atractivos: destino.atractivos
                }
            );

            await connection.commit();
            return { id, ...destino, imagen: destino.imagen || null };
        } finally {
            if (connection) {
                await connection.close();
            }
        }
    }

    async actualizar(destino) {
        const connection = await this.conexion.conectar();
        try {
            await connection.execute(
                `UPDATE RESERVACIONES_USER.destinos
                 SET imagen = :imagen,
                     nombre = :nombre,
                     ubicacion = :ubicacion,
                     atractivos = :atractivos
                 WHERE id = :id`,
                {
                    id: destino.id,
                    imagen: destino.imagen || null,
                    nombre: destino.nombre,
                    ubicacion: destino.ubicacion,
                    atractivos: destino.atractivos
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
                `DELETE FROM RESERVACIONES_USER.destinos WHERE id = :id`,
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

module.exports = { DestinoDAO };