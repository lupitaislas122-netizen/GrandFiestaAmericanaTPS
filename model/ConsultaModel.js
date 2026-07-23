class ConsultaModel {
    constructor(id, tipo, nombre, ubicacion, detalle) {
        this.id = id;
        this.tipo = tipo;
        this.nombre = nombre;
        this.ubicacion = ubicacion;
        this.detalle = detalle;
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = ConsultaModel;
}

if (typeof window !== 'undefined') {
    window.ConsultaModel = ConsultaModel;
}
