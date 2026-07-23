const { Conexion } = require('./Conexion');

class HotelDAO {
    constructor() {
        this.conexion = new Conexion();
    }


    async listarTodos() {
        const connection = await this.conexion.conectar();

        try {
            const oracledb = require('oracledb');

            const result = await connection.execute(
                `SELECT ID_HOTEL,
                        NOMBRE,
                        DIRECCION,
                        CATEGORIA,
                        HABITACIONES
                 FROM RESERVACIONES_USER.HOTELES
                 ORDER BY ID_HOTEL`,
                [],
                {
                    outFormat: oracledb.OUT_FORMAT_OBJECT
                }
            );

            return result.rows.map((row) => ({
                id: row.ID_HOTEL,
                nombre: row.NOMBRE,
                ubicacion: row.DIRECCION,
                categoria: row.CATEGORIA,
                habitaciones: row.HABITACIONES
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
                `SELECT ID_HOTEL,
                        NOMBRE,
                        DIRECCION,
                        CATEGORIA,
                        HABITACIONES
                 FROM RESERVACIONES_USER.HOTELES
                 WHERE ID_HOTEL = :id`,
                {
                    id: Number(id)
                },
                {
                    outFormat: oracledb.OUT_FORMAT_OBJECT
                }
            );

            const row = result.rows[0];

            return row
                ? {
                    id: row.ID_HOTEL,
                    nombre: row.NOMBRE,
                    ubicacion: row.DIRECCION,
                    categoria: row.CATEGORIA,
                    habitaciones: row.HABITACIONES
                }
                : null;

        } finally {
            if (connection) {
                await connection.close();
            }
        }
    }



    async insertar(hotel) {
        const connection = await this.conexion.conectar();

        try {
 
            const resultadoId = await connection.execute(
                `SELECT NVL(MAX(ID_HOTEL), 0) + 1
                 FROM RESERVACIONES_USER.HOTELES`
            );

            const nuevoId = resultadoId.rows[0][0];

            await connection.execute(
                `INSERT INTO RESERVACIONES_USER.HOTELES
                 (
                    ID_HOTEL,
                    NOMBRE,
                    DIRECCION,
                    CATEGORIA,
                    HABITACIONES
                 )
                 VALUES
                 (
                    :id,
                    :nombre,
                    :direccion,
                    :categoria,
                    :habitaciones
                 )`,
                {
                    id: nuevoId,
                    nombre: hotel.getNombre(),
                    direccion: hotel.getUbicacion(),
                    categoria: hotel.getCategoria(),
                    habitaciones: hotel.getHabitaciones()
                }
            );

            await connection.commit();

            hotel.setIdHotel(nuevoId);

            return {
                id: nuevoId,
                nombre: hotel.getNombre(),
                ubicacion: hotel.getUbicacion(),
                categoria: hotel.getCategoria(),
                habitaciones: hotel.getHabitaciones()
            };

        } finally {
            if (connection) {
                await connection.close();
            }
        }
    }


    async actualizar(hotel) {
        const connection = await this.conexion.conectar();

        try {
            await connection.execute(
                `UPDATE RESERVACIONES_USER.HOTELES
                 SET NOMBRE = :nombre,
                     DIRECCION = :direccion,
                     CATEGORIA = :categoria,
                     HABITACIONES = :habitaciones
                 WHERE ID_HOTEL = :id`,
                {
                    id: Number(hotel.getIdHotel()),
                    nombre: hotel.getNombre(),
                    direccion: hotel.getUbicacion(),
                    categoria: hotel.getCategoria(),
                    habitaciones: hotel.getHabitaciones()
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
                `DELETE FROM RESERVACIONES_USER.HOTELES
                 WHERE ID_HOTEL = :id`,
                {
                    id: Number(id)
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
}

module.exports = { HotelDAO };