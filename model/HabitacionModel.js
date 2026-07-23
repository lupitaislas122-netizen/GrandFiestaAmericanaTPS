class HabitacionModel {
    constructor(numero, tipo, precio, estado, hotel) {
        this.numero = numero;
        this.tipo = tipo;
        this.precio = precio;
        this.estado = estado;
        this.hotel = hotel;
    }

    getId() {
        return this.id;
    }

    getNumero() {
        return this.numero;
    }

    getTipo() {
        return this.tipo;
    }

    getPrecio() {
        return this.precio;
    }

    getEstado() {
        return this.estado;
    }

    getHotel() {
        return this.hotel;
    }

    setId(id) {
        this.id = id;
    }

    setNumero(numero) {
        this.numero = numero;
    }

    setTipo(tipo) {
        this.tipo = tipo;
    }

    setPrecio(precio) {
        this.precio = precio;
    }

    setEstado(estado) {
        this.estado = estado;
    }

    setHotel(hotel) {
        this.hotel = hotel;
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = HabitacionModel;
}

if (typeof window !== 'undefined') {
    window.HabitacionModel = HabitacionModel;
}
