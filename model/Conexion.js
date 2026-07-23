let oracledb = null;

if (typeof require !== 'undefined') {
    try {
        oracledb = require('oracledb');
    } catch (error) {
        oracledb = null;
    }
}

class Conexion {
    constructor() {
        this.config = {
            user: 'RESERVACIONES_USER',
            password: 'reservaciones123',
            connectString: 'localhost:1521/XEPDB1'
        };
    }

    async conectar() {
        if (!oracledb) {
            throw new Error('La librería oracledb no está disponible en este entorno.');
        }
        return await oracledb.getConnection(this.config);
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Conexion };
}

if (typeof window !== 'undefined') {
    window.Conexion = Conexion;
}