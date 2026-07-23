class TransaccionModel {
    constructor(nombreCliente, fechaEntrada, fechaSalida, numeroPersonas, idHotel, idLugar, destinoReferencia) {
        this.nombreCliente = nombreCliente;
        this.fechaEntrada = fechaEntrada;
        this.fechaSalida = fechaSalida;
        this.numeroPersonas = numeroPersonas;
        this.idHotel = idHotel;
        this.idLugar = idLugar;
        this.destinoReferencia = destinoReferencia;
    }

    getId() { return this.id; }
    getNombreCliente() { return this.nombreCliente; }
    getFechaEntrada() { return this.fechaEntrada; }
    getFechaSalida() { return this.fechaSalida; }
    getNumeroPersonas() { return this.numeroPersonas; }
    getIdHotel() { return this.idHotel; }
    getIdLugar() { return this.idLugar; }
    getDestinoReferencia() { return this.destinoReferencia; }
    setId(id) { this.id = id; }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = TransaccionModel;
}

if (typeof window !== 'undefined') {
    window.TransaccionModel = TransaccionModel;
}
