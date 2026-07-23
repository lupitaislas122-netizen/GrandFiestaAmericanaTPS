class TransaccionController {
    constructor() {
        const apiBase = typeof API_URL !== 'undefined' ? API_URL : '';
        this.url = `${apiBase}/reservaciones`;
        this.hotelesUrl = `${apiBase}/hoteles`;
        this.destinosUrl = `${apiBase}/destinos`;
        this.idEnEdicion = null;
        this.reservasCache = [];
        this.hotelesCache = [];
        this.destinosCache = [];
    }

    inicializar() {
        const iniciar = () => {
            const formulario = document.getElementById('form_reservacion');
            if (formulario) formulario.addEventListener('submit', (evento) => this.guardar(evento));

            const cancelar = document.getElementById('btn_cancelar_edicion');
            if (cancelar) cancelar.addEventListener('click', () => this.cancelarEdicion());

            this.listar();
            this.cargarCatalogos();
        };

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', iniciar);
        } else {
            iniciar();
        }
    }

    abrirModalNuevo() {
        this.limpiarFormulario();
        const modal = document.getElementById('modal_reserva');
        if (modal) modal.style.display = 'flex';
    }

    cerrarModal() {
        const modal = document.getElementById('modal_reserva');
        if (modal) modal.style.display = 'none';
        this.cancelarEdicion();
    }

    async listar() {
        const tbody = document.getElementById('tabla_reservaciones_body');
        if (!tbody) return;

        try {
            const respuesta = await fetch(this.url);
            if (!respuesta.ok) throw new Error('No se pudieron cargar las reservaciones');
            const reservaciones = await respuesta.json();
            this.reservasCache = Array.isArray(reservaciones) ? reservaciones : [];
            this.renderizarTabla(this.reservasCache);
        } catch (error) {
            console.error('Error al listar reservaciones:', error);
            tbody.innerHTML = `<tr><td colspan="7">${error.message}</td></tr>`;
        }
    }

    renderizarTabla(reservaciones) {
        const tbody = document.getElementById('tabla_reservaciones_body');
        if (!tbody) return;

        const filtro = (document.getElementById('buscador_reservaciones')?.value || '').trim().toLowerCase();
        const datos = reservaciones.filter((reserva) => {
            const texto = `${reserva.nombreCliente || ''} ${reserva.idHotel || ''} ${reserva.idLugar || ''} ${reserva.destinoReferencia || ''}`.toLowerCase();
            return texto.includes(filtro);
        });

        tbody.innerHTML = '';

        if (datos.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; color:#888; padding:20px;">No hay reservaciones registradas.</td></tr>';
            return;
        }

        datos.forEach((reserva) => {
            const fila = document.createElement('tr');
            const valores = [
                reserva.id,
                reserva.nombreCliente,
                reserva.fechaEntrada,
                reserva.fechaSalida,
                reserva.numeroPersonas,
                `${reserva.idHotel || '-'} / ${reserva.idLugar || '-'}`
            ];

            valores.forEach((valor, indice) => {
                const celda = document.createElement('td');
                if (indice === 0) {
                    const id = document.createElement('strong');
                    id.textContent = valor ?? '';
                    celda.appendChild(id);
                } else {
                    celda.textContent = valor ?? '';
                }
                fila.appendChild(celda);
            });

            const acciones = document.createElement('td');
            acciones.innerHTML = `
                <button type="button" class="btn_action_edit" onclick="controladorTransaccion.editar(${reserva.id})">Editar</button>
                <button type="button" class="btn_action_delete" onclick="controladorTransaccion.eliminar(${reserva.id})">Eliminar</button>
            `;
            fila.appendChild(acciones);
            tbody.appendChild(fila);
        });
    }

    filtrar() {
        this.renderizarTabla(this.reservasCache);
    }

    async cargarCatalogos() {
        await Promise.all([this.cargarHoteles(), this.cargarDestinos()]);
    }

    async cargarHoteles() {
        const select = document.getElementById('idHotel');
        if (!select) return;

        try {
            const respuesta = await fetch(this.hotelesUrl);
            if (!respuesta.ok) throw new Error('No se pudieron cargar los hoteles');
            const hoteles = await respuesta.json();
            this.hotelesCache = Array.isArray(hoteles) ? hoteles : [];
            const valorActual = select.dataset.valorActual || '';
            select.innerHTML = '<option value="">Selecciona un hotel</option>' + this.hotelesCache.map((hotel) => {
                const nombre = hotel.nombre || hotel.id || 'Hotel';
                const ubicacion = hotel.ubicacion || '';
                return `<option value="${hotel.id}">${nombre}${ubicacion ? ` - ${ubicacion}` : ''}</option>`;
            }).join('');

            if (valorActual) {
                select.value = valorActual;
            } else if (this.hotelesCache.length > 0) {
                select.value = this.hotelesCache[0].id;
            }
        } catch (error) {
            console.error('Error al cargar hoteles para reservaciones:', error);
            select.innerHTML = '<option value="">No se pudieron cargar los hoteles</option>';
        }
    }

    async cargarDestinos() {
        const select = document.getElementById('idLugar');
        if (!select) return;

        try {
            const respuesta = await fetch(this.destinosUrl);
            if (!respuesta.ok) throw new Error('No se pudieron cargar los destinos');
            const destinos = await respuesta.json();
            this.destinosCache = Array.isArray(destinos) ? destinos : [];
            const valorActual = select.dataset.valorActual || '';
            select.innerHTML = '<option value="">Selecciona un destino</option>' + this.destinosCache.map((destino) => {
                const nombre = destino.nombre || destino.id || 'Destino';
                const ubicacion = destino.ubicacion || '';
                return `<option value="${destino.id}">${nombre}${ubicacion ? ` - ${ubicacion}` : ''}</option>`;
            }).join('');

            if (valorActual) {
                select.value = valorActual;
            } else if (this.destinosCache.length > 0) {
                select.value = this.destinosCache[0].id;
            }
        } catch (error) {
            console.error('Error al cargar destinos para reservaciones:', error);
            select.innerHTML = '<option value="">No se pudieron cargar los destinos</option>';
        }
    }

    async guardar(evento) {
        evento.preventDefault();
        const datos = {
            destinoReferencia: document.getElementById('destino_referencia').value.trim(),
            nombreCliente: document.getElementById('nombreCliente').value.trim(),
            fechaEntrada: document.getElementById('fechaEntrada').value,
            fechaSalida: document.getElementById('fechaSalida').value,
            numeroPersonas: Number(document.getElementById('numeroPersonas').value || 1),
            idHotel: Number(document.getElementById('idHotel').value || 0),
            idLugar: document.getElementById('idLugar').value.trim()
        };

        if (!datos.idHotel || !datos.idLugar) {
            this.mostrarEstado('Selecciona un hotel y un destino válidos antes de guardar.', 'estado_error');
            return;
        }

        try {
            const respuesta = await fetch(this.idEnEdicion ? `${this.url}/${this.idEnEdicion}` : this.url, {
                method: this.idEnEdicion ? 'PUT' : 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(datos)
            });
            if (!respuesta.ok) {
                const error = await respuesta.json();
                throw new Error(error.mensaje || 'No se pudo guardar la reservación');
            }

            this.mostrarEstado('Reservación guardada correctamente.', 'estado_success');
            this.cancelarEdicion();
            await this.listar();
        } catch (error) {
            this.mostrarEstado(error.message, 'estado_error');
        }
    }

    async editar(id) {
        try {
            const respuesta = await fetch(`${this.url}/${id}`);
            if (!respuesta.ok) throw new Error('No se pudo consultar la reservación');
            const reserva = await respuesta.json();
            document.getElementById('destino_referencia').value = reserva.destinoReferencia || '';
            document.getElementById('nombreCliente').value = reserva.nombreCliente || '';
            document.getElementById('fechaEntrada').value = String(reserva.fechaEntrada || '').slice(0, 10);
            document.getElementById('fechaSalida').value = String(reserva.fechaSalida || '').slice(0, 10);
            document.getElementById('numeroPersonas').value = reserva.numeroPersonas || 1;
            const hotelSelect = document.getElementById('idHotel');
            const lugarSelect = document.getElementById('idLugar');
            if (hotelSelect) hotelSelect.dataset.valorActual = reserva.idHotel || '';
            if (lugarSelect) lugarSelect.dataset.valorActual = reserva.idLugar || '';
            await this.cargarCatalogos();
            if (hotelSelect) hotelSelect.value = reserva.idHotel || '';
            if (lugarSelect) lugarSelect.value = reserva.idLugar || '';
            this.idEnEdicion = id;
            document.getElementById('modal_titulo').textContent = 'Editar reservación';
            document.getElementById('btn_guardar_reservacion').textContent = 'Actualizar';
            document.getElementById('btn_cancelar_edicion').style.display = 'inline-flex';
            const modal = document.getElementById('modal_reserva');
            if (modal) modal.style.display = 'flex';
        } catch (error) {
            this.mostrarEstado(error.message, 'estado_error');
        }
    }

    async eliminar(id) {
        if (!confirm('¿Estás seguro de eliminar esta reservación?')) return;

        try {
            const respuesta = await fetch(`${this.url}/${id}`, { method: 'DELETE' });
            if (!respuesta.ok) throw new Error('No se pudo eliminar la reservación');
            await this.listar();
            this.mostrarEstado('Reservación eliminada correctamente.', 'estado_success');
        } catch (error) {
            this.mostrarEstado(error.message, 'estado_error');
        }
    }

    limpiarFormulario() {
        const formulario = document.getElementById('form_reservacion');
        if (formulario) formulario.reset();
        this.idEnEdicion = null;
        const boton = document.getElementById('btn_guardar_reservacion');
        const cancelar = document.getElementById('btn_cancelar_edicion');
        if (boton) boton.textContent = 'Guardar';
        if (cancelar) cancelar.style.display = 'none';
        const titulo = document.getElementById('modal_titulo');
        if (titulo) titulo.textContent = 'Nueva Reservación';
    }

    cancelarEdicion() {
        this.limpiarFormulario();
    }

    mostrarEstado(mensaje, clase) {
        const estado = document.getElementById('estado_reservaciones');
        if (estado) {
            estado.textContent = mensaje;
            estado.className = `estado_reservaciones ${clase}`;
        }
    }
}

const controladorTransaccion = new TransaccionController();

if (typeof window !== 'undefined') {
    window.controladorTransaccion = controladorTransaccion;
    controladorTransaccion.inicializar();
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { TransaccionController };
}
