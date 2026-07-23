const { Conexion } = require('./Conexion');

class UsuarioDAO {
    constructor() {
        this.conexion = new Conexion();
    }

    convertirFila(row) {
        return {
            id: row.ID_USUARIO,
            nombre: row.NOMBRE,
            correo: row.CORREO,
            rol: row.ROL,
            estado: row.ESTADO
        };
    }

    async listarTodos() {
        const connection = await this.conexion.conectar();

        try {
            const oracledb = require('oracledb');
            const result = await connection.execute(
                `SELECT ID_USUARIO, NOMBRE, CORREO, ROL, ESTADO
                 FROM RESERVACIONES_USER.USUARIOS
                 ORDER BY ID_USUARIO`,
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
                `SELECT ID_USUARIO, NOMBRE, CORREO, ROL, ESTADO
                 FROM RESERVACIONES_USER.USUARIOS
                 WHERE ID_USUARIO = :id`,
                { id: Number(id) },
                { outFormat: oracledb.OUT_FORMAT_OBJECT }
            );

            return result.rows[0] ? this.convertirFila(result.rows[0]) : null;
        } finally {
            await connection.close();
        }
    }

    async insertar(usuario) {
        const connection = await this.conexion.conectar();

        try {
            const resultadoId = await connection.execute(
                `SELECT NVL(MAX(ID_USUARIO), 0) + 1
                 FROM RESERVACIONES_USER.USUARIOS`
            );
            const nuevoId = resultadoId.rows[0][0];

            await connection.execute(
                `INSERT INTO RESERVACIONES_USER.USUARIOS
                 (ID_USUARIO, NOMBRE, CORREO, ROL, ESTADO)
                 VALUES (:id, :nombre, :correo, :rol, :estado)`,
                {
                    id: nuevoId,
                    nombre: usuario.getNombre(),
                    correo: usuario.getCorreo(),
                    rol: usuario.getRol(),
                    estado: usuario.getEstado()
                }
            );

            await connection.commit();
            usuario.setId(nuevoId);
            return { id: nuevoId, nombre: usuario.getNombre(), correo: usuario.getCorreo(), rol: usuario.getRol(), estado: usuario.getEstado() };
        } finally {
            await connection.close();
        }
    }

    async actualizar(usuario) {
        const connection = await this.conexion.conectar();

        try {
            await connection.execute(
                `UPDATE RESERVACIONES_USER.USUARIOS
                 SET NOMBRE = :nombre, CORREO = :correo,
                     ROL = :rol, ESTADO = :estado
                 WHERE ID_USUARIO = :id`,
                {
                    id: Number(usuario.getId()),
                    nombre: usuario.getNombre(),
                    correo: usuario.getCorreo(),
                    rol: usuario.getRol(),
                    estado: usuario.getEstado()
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
                `DELETE FROM RESERVACIONES_USER.USUARIOS
                 WHERE ID_USUARIO = :id`,
                { id: Number(id) }
            );

            await connection.commit();
            return true;
        } finally {
            await connection.close();
        }
    }
}

module.exports = { UsuarioDAO };
