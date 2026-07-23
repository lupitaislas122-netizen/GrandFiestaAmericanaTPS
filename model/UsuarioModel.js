class UsuarioModel {
    constructor(nombre, correo, rol, estado) {
        this.nombre = nombre;
        this.correo = correo;
        this.rol = rol;
        this.estado = estado;
    }

    getId() {
        return this.id;
    }

    getNombre() {
        return this.nombre;
    }

    getCorreo() {
        return this.correo;
    }

    getRol() {
        return this.rol;
    }

    getEstado() {
        return this.estado;
    }

    setId(id) {
        this.id = id;
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = UsuarioModel;
}

if (typeof window !== 'undefined') {
    window.UsuarioModel = UsuarioModel;
}
