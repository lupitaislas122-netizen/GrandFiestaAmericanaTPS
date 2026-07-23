const { Conexion } = require('./Conexion');

class EmpleadoDAO {
    constructor() {
        this.conexion = new Conexion();
    }

    convertirFila(row) {
        return {
            id: row.ID_EMPLEADO,
            nombre: row.NOMBRE,
            puesto: row.PUESTO,
            correo: row.CORREO,
            estado: row.ESTADO
        };
    }

    async listarTodos() {
        const connection = await this.conexion.conectar();

        try {
            const oracledb = require('oracledb');
            const result = await connection.execute(
                `SELECT ID_EMPLEADO, NOMBRE, PUESTO, CORREO, ESTADO
                 FROM RESERVACIONES_USER.EMPLEADOS
                 ORDER BY ID_EMPLEADO`,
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
                `SELECT ID_EMPLEADO, NOMBRE, PUESTO, CORREO, ESTADO
                 FROM RESERVACIONES_USER.EMPLEADOS
                 WHERE ID_EMPLEADO = :id`,
                { id: Number(id) },
                { outFormat: oracledb.OUT_FORMAT_OBJECT }
            );

            return result.rows[0] ? this.convertirFila(result.rows[0]) : null;
        } finally {
            await connection.close();
        }
    }

    async insertar(empleado) {
        const connection = await this.conexion.conectar();

        try {
            const resultadoId = await connection.execute(
                `SELECT NVL(MAX(ID_EMPLEADO), 0) + 1
                 FROM RESERVACIONES_USER.EMPLEADOS`
            );
            const nuevoId = resultadoId.rows[0][0];

            await connection.execute(
                `INSERT INTO RESERVACIONES_USER.EMPLEADOS
                 (ID_EMPLEADO, NOMBRE, PUESTO, CORREO, ESTADO)
                 VALUES (:id, :nombre, :puesto, :correo, :estado)`,
                {
                    id: nuevoId,
                    nombre: empleado.getNombre(),
                    puesto: empleado.getPuesto(),
                    correo: empleado.getCorreo(),
                    estado: empleado.getEstado()
                }
            );

            await connection.commit();
            empleado.setId(nuevoId);
            return {
                id: nuevoId,
                nombre: empleado.getNombre(),
                puesto: empleado.getPuesto(),
                correo: empleado.getCorreo(),
                estado: empleado.getEstado()
            };
        } finally {
            await connection.close();
        }
    }

    async actualizar(empleado) {
        const connection = await this.conexion.conectar();

        try {
            await connection.execute(
                `UPDATE RESERVACIONES_USER.EMPLEADOS
                 SET NOMBRE = :nombre, PUESTO = :puesto,
                     CORREO = :correo, ESTADO = :estado
                 WHERE ID_EMPLEADO = :id`,
                {
                    id: Number(empleado.getId()),
                    nombre: empleado.getNombre(),
                    puesto: empleado.getPuesto(),
                    correo: empleado.getCorreo(),
                    estado: empleado.getEstado()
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
                `DELETE FROM RESERVACIONES_USER.EMPLEADOS
                 WHERE ID_EMPLEADO = :id`,
                { id: Number(id) }
            );

            await connection.commit();
            return true;
        } finally {
            await connection.close();
        }
    }
}

module.exports = { EmpleadoDAO };
