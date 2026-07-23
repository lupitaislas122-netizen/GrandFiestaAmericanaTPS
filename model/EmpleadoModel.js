class EmpleadoModel {
    constructor(nombre, puesto, correo, estado) {
        this.nombre = nombre;
        this.puesto = puesto;
        this.correo = correo;
        this.estado = estado;
    }

    getId() {
        return this.id;
    }

    getNombre() {
        return this.nombre;
    }

    getPuesto() {
        return this.puesto;
    }

    getCorreo() {
        return this.correo;
    }

    getEstado() {
        return this.estado;
    }

    setId(id) {
        this.id = id;
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = EmpleadoModel;
}

if (typeof window !== 'undefined') {
    window.EmpleadoModel = EmpleadoModel;
}
