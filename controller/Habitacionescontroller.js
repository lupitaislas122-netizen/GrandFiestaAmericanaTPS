class HabitacionesController {
    constructor() {
        this.url = '/habitaciones';
        this.hotelesUrl = '/hoteles';
    }

    inicializar() {
        const iniciar = () => {
            const formulario = document.getElementById('form_habitacion');

            if (formulario) {
                formulario.addEventListener('submit', (evento) => this.guardar(evento));
            }

            this.cargarHoteles();
            this.listar();
        };

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', iniciar);
        } else {
            iniciar();
        }
    }

    async listar(filtro = '') {
        const tbody = document.getElementById('tabla_habitaciones_body');

        if (!tbody) return;

        try {
            const respuesta = await fetch(this.url);

            if (!respuesta.ok) {
                throw new Error('No se pudieron consultar las habitaciones');
            }

            let habitaciones = await respuesta.json();
            const texto = filtro.trim().toLowerCase();

            if (texto) {
                habitaciones = habitaciones.filter((habitacion) => [
                    habitacion.id,
                    habitacion.numero,
                    habitacion.tipo,
                    habitacion.precio,
                    habitacion.estado,
                    habitacion.hotel
                ].some((valor) => String(valor || '').toLowerCase().includes(texto)));
            }

            tbody.innerHTML = '';

            if (habitaciones.length === 0) {
                this.mostrarMensaje(tbody, 'No hay habitaciones registradas.', '#888');
                return;
            }

            habitaciones.forEach((habitacion) => {
                const fila = document.createElement('tr');
                const valores = [habitacion.id, habitacion.numero, habitacion.tipo, habitacion.precio, habitacion.estado, habitacion.hotel];

                valores.forEach((valor, indice) => {
                    const celda = document.createElement('td');
                    celda.textContent = valor ?? '';

                    if (indice === 0) {
                        const id = document.createElement('strong');
                        id.textContent = celda.textContent;
                        celda.textContent = '';
                        celda.appendChild(id);
                    }

                    fila.appendChild(celda);
                });

                const acciones = document.createElement('td');
                const botonEditar = document.createElement('button');
                botonEditar.type = 'button';
                botonEditar.className = 'btn_action_edit';
                botonEditar.innerHTML = '<i class="far fa-edit"></i> Editar';
                botonEditar.addEventListener('click', () => this.editar(habitacion.id));

                const botonEliminar = document.createElement('button');
                botonEliminar.type = 'button';
                botonEliminar.className = 'btn_action_delete';
                botonEliminar.innerHTML = '<i class="far fa-trash-alt"></i> Eliminar';
                botonEliminar.addEventListener('click', () => this.eliminar(habitacion.id));

                acciones.appendChild(botonEditar);
                acciones.appendChild(botonEliminar);
                fila.appendChild(acciones);
                tbody.appendChild(fila);
            });
        } catch (error) {
            console.error('Error al cargar habitaciones:', error);
            tbody.innerHTML = '';
            this.mostrarMensaje(tbody, 'Error al cargar las habitaciones.', 'red');
        }
    }

    mostrarMensaje(tbody, mensaje, color) {
        const fila = document.createElement('tr');
        const celda = document.createElement('td');
        celda.colSpan = 7;
        celda.textContent = mensaje;
        celda.style.textAlign = 'center';
        celda.style.color = color;
        celda.style.padding = '20px';
        fila.appendChild(celda);
        tbody.appendChild(fila);
    }

    async cargarHoteles() {
        const select = document.getElementById('habitacion_hotel');
        if (!select) return;

        try {
            const respuesta = await fetch(this.hotelesUrl);
            if (!respuesta.ok) throw new Error('No se pudieron consultar los hoteles');

            const hoteles = await respuesta.json();
            const hotelesCache = Array.isArray(hoteles) ? hoteles : [];
            const valorActual = select.value;

            select.innerHTML = '<option value="">Selecciona un hotel</option>' + hotelesCache.map((hotel) => {
                const nombreHotel = hotel.nombre || hotel.id || 'Hotel';
                const ubicacionHotel = hotel.ubicacion || '';
                return `<option value="${hotel.id}">${nombreHotel}${ubicacionHotel ? ` - ${ubicacionHotel}` : ''}</option>`;
            }).join('');

            if (valorActual) {
                select.value = valorActual;
            }
        } catch (error) {
            console.error('Error al cargar hoteles para la habitación:', error);
            select.innerHTML = '<option value="">No se pudieron cargar los hoteles</option>';
        }
    }

    abrirModalNuevo(preservarFormulario = false) {
        if (!preservarFormulario) this.limpiarFormulario();
        document.getElementById('modal_habitacion').style.display = 'flex';
    }

    cerrarModal() {
        document.getElementById('modal_habitacion').style.display = 'none';
        this.limpiarFormulario();
    }

    async guardar(evento) {
        evento.preventDefault();

        const id = document.getElementById('habitacion_id').value;
        const habitacion = {
            numero: document.getElementById('habitacion_numero').value.trim(),
            tipo: document.getElementById('habitacion_tipo').value,
            precio: Number(document.getElementById('habitacion_precio').value),
            estado: document.getElementById('habitacion_estado').value,
            hotel: document.getElementById('habitacion_hotel').value
        };

        try {
            const respuesta = await fetch(id ? `${this.url}/${id}` : this.url, {
                method: id ? 'PUT' : 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(habitacion)
            });

            if (!respuesta.ok) {
                const error = await respuesta.json();
                throw new Error(error.mensaje || 'No se pudo guardar la habitación');
            }

            this.cerrarModal();
            await this.listar();
        } catch (error) {
            console.error('Error al guardar habitación:', error);
            alert(`Error al guardar la habitación: ${error.message}`);
        }
    }

    async editar(id) {
        try {
            const respuesta = await fetch(`${this.url}/${id}`);

            if (!respuesta.ok) throw new Error('No se pudo consultar la habitación');

            const habitacion = await respuesta.json();
            document.getElementById('habitacion_id').value = habitacion.id;
            document.getElementById('habitacion_numero').value = habitacion.numero;
            document.getElementById('habitacion_tipo').value = habitacion.tipo;
            document.getElementById('habitacion_precio').value = habitacion.precio;
            document.getElementById('habitacion_estado').value = habitacion.estado;
            document.getElementById('habitacion_hotel').value = habitacion.hotel;
            document.getElementById('modal_titulo').textContent = 'Editar Habitación';
            await this.cargarHoteles();
            document.getElementById('habitacion_hotel').value = habitacion.hotel;
            this.abrirModalNuevo(true);
        } catch (error) {
            console.error('Error al consultar habitación:', error);
            alert('Error al consultar la habitación.');
        }
    }

    async eliminar(id) {
        if (!confirm('¿Estás seguro de eliminar esta habitación?')) return;

        try {
            const respuesta = await fetch(`${this.url}/${id}`, { method: 'DELETE' });

            if (!respuesta.ok) {
                const error = await respuesta.json();
                throw new Error(error.mensaje || 'No se pudo eliminar la habitación');
            }

            await this.listar();
        } catch (error) {
            console.error('Error al eliminar habitación:', error);
            alert(`Error al eliminar la habitación: ${error.message}`);
        }
    }

    filtrar() {
        const buscador = document.getElementById('buscador_habitaciones');
        this.listar(buscador ? buscador.value : '');
    }

    limpiarFormulario() {
        const formulario = document.getElementById('form_habitacion');
        const id = document.getElementById('habitacion_id');
        const titulo = document.getElementById('modal_titulo');

        if (formulario) formulario.reset();
        if (id) id.value = '';
        if (titulo) titulo.textContent = 'Nueva Habitación';
    }
}

const controladorHabitaciones = new HabitacionesController();

if (typeof window !== 'undefined') {
    window.controladorHabitaciones = controladorHabitaciones;
    controladorHabitaciones.inicializar();
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { HabitacionesController };
}