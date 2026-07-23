class Hotel {
    constructor(nombre, ubicacion, categoria, habitaciones) {
        this.nombre = nombre;
        this.ubicacion = ubicacion;
        this.categoria = categoria;
        this.habitaciones = habitaciones;
    }

    getNombre() {
        return this.nombre;
    }

    getUbicacion() {
        return this.ubicacion;
    }

    getCategoria() {
        return this.categoria;
    }

    getHabitaciones() {
        return this.habitaciones;
    }

    getIdHotel() {
        return this.id_hotel;
    }

    setNombre(nombre) {
        this.nombre = nombre;
    }

    setUbicacion(ubicacion) {
        this.ubicacion = ubicacion;
    }

    setCategoria(categoria) {
        this.categoria = categoria;
    }

    setHabitaciones(habitaciones) {
        this.habitaciones = habitaciones;
    }

    setIdHotel(id_hotel) {
        this.id_hotel = id_hotel;
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = Hotel;
}

if (typeof window !== 'undefined') {
    window.Hotel = Hotel;
}