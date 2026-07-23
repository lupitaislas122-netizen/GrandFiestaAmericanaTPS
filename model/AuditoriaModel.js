class AuditoriaModel {
    constructor(usuario, accion, modulo, fecha, detalle) {
        this.usuario = usuario;
        this.accion = accion;
        this.modulo = modulo;
        this.fecha = fecha;
        this.detalle = detalle;
    }

    getId() {
        return this.id;
    }

    getUsuario() {
        return this.usuario;
    }

    getAccion() {
        return this.accion;
    }

    getModulo() {
        return this.modulo;
    }

    getFecha() {
        return this.fecha;
    }

    getDetalle() {
        return this.detalle;
    }

    setId(id) {
        this.id = id;
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = AuditoriaModel;
}

if (typeof window !== 'undefined') {
    window.AuditoriaModel = AuditoriaModel;
}
