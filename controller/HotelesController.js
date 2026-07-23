
class HotelesController {

    constructor() {
        this.url = '/hoteles';
        this.destinosUrl = '/destinos';
        this.destinosCache = [];
    }

    inicializar() {
        const iniciar = () => {
            const form = document.getElementById('form_hotel');

            if (form) {
                form.addEventListener('submit', (e) => {
                    this.guardarFormulario(e);
                });
            }

            this.renderizarTabla();
            this.cargarDestinos();
        };

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', iniciar);
        } else {
            iniciar();
        }
    }


    // LISTAR Y MOSTRAR HOTELES
    async renderizarTabla(filtro = '') {

        const tbody = document.getElementById('tabla_hoteles_body');

        if (!tbody) {
            return;
        }

        try {

            const respuesta = await fetch(this.url);

            if (!respuesta.ok) {
                throw new Error('No se pudieron consultar los hoteles');
            }

            let hoteles = await respuesta.json();


            // FILTRAR HOTELES
            if (filtro) {

                const texto = filtro.toLowerCase();

                hoteles = hoteles.filter((hotel) => {

                    const nombre = String(hotel.nombre || '').toLowerCase();
                    const ubicacion = String(hotel.ubicacion || '').toLowerCase();
                    const categoria = String(hotel.categoria || '').toLowerCase();

                    return (
                        nombre.includes(texto) ||
                        ubicacion.includes(texto) ||
                        categoria.includes(texto)
                    );
                });
            }


            tbody.innerHTML = '';


            // SI NO HAY HOTELES
            if (hoteles.length === 0) {

                const filaVacia = document.createElement('tr');

                const celdaVacia = document.createElement('td');

                celdaVacia.colSpan = 6;

                celdaVacia.style.textAlign = 'center';
                celdaVacia.style.color = '#888';
                celdaVacia.style.padding = '20px';

                celdaVacia.textContent = 'No hay hoteles registrados.';

                filaVacia.appendChild(celdaVacia);

                tbody.appendChild(filaVacia);

                return;
            }


            // MOSTRAR HOTELES EN LA TABLA
            hoteles.forEach((hotel) => {

                const tr = document.createElement('tr');


                // ID HOTEL
                const tdId = document.createElement('td');

                const strongId = document.createElement('strong');

                strongId.textContent = hotel.id;

                tdId.appendChild(strongId);


                // NOMBRE
                const tdNombre = document.createElement('td');

                tdNombre.textContent = hotel.nombre;


                // UBICACIÓN
                const tdUbicacion = document.createElement('td');

                tdUbicacion.textContent = hotel.ubicacion;


                // CATEGORÍA
                const tdCategoria = document.createElement('td');

                tdCategoria.textContent = hotel.categoria;


                // HABITACIONES
                const tdHabitaciones = document.createElement('td');

                tdHabitaciones.textContent = hotel.habitaciones;


                // ACCIONES
                const tdAcciones = document.createElement('td');


                // BOTÓN EDITAR
                const botonEditar = document.createElement('button');

                botonEditar.type = 'button';

                botonEditar.className = 'btn_action_edit';

                botonEditar.innerHTML =
                    '<i class="far fa-edit"></i> Editar';

                botonEditar.addEventListener('click', () => {
                    this.cargarEnFormulario(hotel.id);
                });


                // BOTÓN ELIMINAR
                const botonEliminar = document.createElement('button');

                botonEliminar.type = 'button';

                botonEliminar.className = 'btn_action_delete';

                botonEliminar.innerHTML =
                    '<i class="far fa-trash-alt"></i> Eliminar';

                botonEliminar.addEventListener('click', () => {
                    this.eliminarHotel(hotel.id);
                });


                tdAcciones.appendChild(botonEditar);
                tdAcciones.appendChild(botonEliminar);


                // AGREGAR CELDAS A LA FILA
                tr.appendChild(tdId);
                tr.appendChild(tdNombre);
                tr.appendChild(tdUbicacion);
                tr.appendChild(tdCategoria);
                tr.appendChild(tdHabitaciones);
                tr.appendChild(tdAcciones);


                // AGREGAR FILA A LA TABLA
                tbody.appendChild(tr);
            });


        } catch (error) {

            console.error(
                'Error al cargar hoteles:',
                error
            );

            tbody.innerHTML = '';

            const filaError = document.createElement('tr');

            const celdaError = document.createElement('td');

            celdaError.colSpan = 6;

            celdaError.style.textAlign = 'center';
            celdaError.style.color = 'red';
            celdaError.style.padding = '20px';

            celdaError.textContent =
                'Error al cargar los hoteles.';

            filaError.appendChild(celdaError);

            tbody.appendChild(filaError);
        }
    }


    async cargarDestinos() {
        const select = document.getElementById('hotel_ubicacion');

        if (!select) {
            return;
        }

        try {
            const respuesta = await fetch(this.destinosUrl);

            if (!respuesta.ok) {
                throw new Error('No se pudieron consultar los destinos');
            }

            const destinos = await respuesta.json();
            this.destinosCache = Array.isArray(destinos)
                ? destinos
                : Array.isArray(destinos?.value)
                    ? destinos.value
                    : [];
            const valorActual = select.dataset.valorActual || '';

            const opciones = this.destinosCache.map((destino) => {
                const nombreDestino = destino.nombre || destino.nombre_destino || destino.id || 'Destino';
                const ubicacionDestino = destino.ubicacion || destino.ubicacion_destino || '';
                const value = nombreDestino;
                const texto = `${nombreDestino}${ubicacionDestino ? ` - ${ubicacionDestino}` : ''}`.trim();
                return `<option value="${value}">${texto}</option>`;
            }).join('');

            select.innerHTML = '<option value="">Selecciona un destino</option>' + opciones;

            if (valorActual) {
                select.value = valorActual;
            }
        } catch (error) {
            console.error('Error al cargar destinos para el hotel:', error);
            select.innerHTML = '<option value="">No se pudieron cargar los destinos</option>';
        }
    }

    // ABRIR MODAL PARA NUEVO HOTEL
    abrirModalNuevo(preservarFormulario = false) {

        if (!preservarFormulario) {
            this.limpiarFormulario();
        }

        const modal =
            document.getElementById('modal_hotel');

        if (modal) {
            modal.style.display = 'flex';
        }

        if (!preservarFormulario || this.destinosCache.length === 0) {
            this.cargarDestinos();
        }
    }


    // CERRAR MODAL
    cerrarModal() {

        const modal =
            document.getElementById('modal_hotel');

        if (modal) {
            modal.style.display = 'none';
        }

        this.limpiarFormulario();
    }


    // GUARDAR O ACTUALIZAR HOTEL
    async guardarFormulario(e) {

        e.preventDefault();


        const id =
            document.getElementById('hotel_id').value;


        const nombre =
            document
                .getElementById('hotel_nombre')
                .value
                .trim();


        const ubicacion =
            document
                .getElementById('hotel_ubicacion')
                .value
                .trim();


        const categoria =
            document
                .getElementById('hotel_categoria')
                .value;


        const habitaciones =
            Number(
                document
                    .getElementById('hotel_habitaciones')
                    .value
            );


        const hotel = {
            nombre: nombre,
            ubicacion: ubicacion,
            categoria: categoria,
            habitaciones: habitaciones
        };


        try {

            let respuesta;


            // ACTUALIZAR HOTEL
            if (id) {

                respuesta = await fetch(
                    this.url + '/' + id,
                    {
                        method: 'PUT',

                        headers: {
                            'Content-Type': 'application/json'
                        },

                        body: JSON.stringify(hotel)
                    }
                );

            }

            // INSERTAR NUEVO HOTEL
            else {

                respuesta = await fetch(
                    this.url,
                    {
                        method: 'POST',

                        headers: {
                            'Content-Type': 'application/json'
                        },

                        body: JSON.stringify(hotel)
                    }
                );
            }


            if (!respuesta.ok) {

                const datosError =
                    await respuesta.json();

                throw new Error(
                    datosError.mensaje ||
                    'No se pudo guardar el hotel'
                );
            }


            this.cerrarModal();

            await this.renderizarTabla();


        } catch (error) {

            console.error(
                'Error al guardar hotel:',
                error
            );

            alert(
                'Error al guardar el hotel: ' +
                error.message
            );
        }
    }


    // CARGAR HOTEL PARA EDITAR
    async cargarEnFormulario(id) {

        try {

            const respuesta = await fetch(
                this.url + '/' + id
            );


            if (!respuesta.ok) {

                throw new Error(
                    'No se pudo consultar el hotel'
                );
            }


            const hotel =
                await respuesta.json();


            document
                .getElementById('hotel_id')
                .value = hotel.id;


            document
                .getElementById('hotel_nombre')
                .value = hotel.nombre;


            const selectUbicacion = document.getElementById('hotel_ubicacion');
            if (selectUbicacion) {
                selectUbicacion.dataset.valorActual = hotel.ubicacion || '';
            }

            await this.cargarDestinos();

            if (selectUbicacion) {
                selectUbicacion.value = hotel.ubicacion || '';
            }


            document
                .getElementById('hotel_categoria')
                .value = hotel.categoria;


            document
                .getElementById('hotel_habitaciones')
                .value = hotel.habitaciones;


            const titulo =
                document.getElementById('modal_titulo');


            if (titulo) {
                titulo.innerText = 'Editar Hotel';
            }


            this.abrirModalNuevo(true);


        } catch (error) {

            console.error(
                'Error al consultar hotel:',
                error
            );

            alert(
                'Error al consultar el hotel.'
            );
        }
    }


    // LIMPIAR FORMULARIO
    limpiarFormulario() {

        const form =
            document.getElementById('form_hotel');


        if (form) {
            form.reset();
        }


        const id =
            document.getElementById('hotel_id');


        if (id) {
            id.value = '';
        }

        const selectUbicacion = document.getElementById('hotel_ubicacion');
        if (selectUbicacion) {
            selectUbicacion.dataset.valorActual = '';
            selectUbicacion.value = '';
        }

        const titulo =
            document.getElementById('modal_titulo');


        if (titulo) {
            titulo.innerText = 'Nuevo Hotel';
        }
    }


    // ELIMINAR HOTEL
    async eliminarHotel(id) {

        const confirmar = confirm(
            '¿Estás seguro de eliminar este hotel?'
        );


        if (!confirmar) {
            return;
        }


        try {

            const respuesta = await fetch(
                this.url + '/' + id,
                {
                    method: 'DELETE'
                }
            );


            if (!respuesta.ok) {

                const datosError =
                    await respuesta.json();

                throw new Error(
                    datosError.mensaje ||
                    'No se pudo eliminar el hotel'
                );
            }


            await this.renderizarTabla();


        } catch (error) {

            console.error(
                'Error al eliminar hotel:',
                error
            );

            alert(
                'Error al eliminar el hotel: ' +
                error.message
            );
        }
    }


    // BUSCAR HOTEL
    filtrar() {

        const buscador =
            document.getElementById('buscador_hoteles');


        if (buscador) {

            this.renderizarTabla(
                buscador.value
            );
        }
    }
}


// CREAR CONTROLADOR
const controladorHoteles =
    new HotelesController();


// HACERLO DISPONIBLE EN EL HTML
window.controladorHoteles =
    controladorHoteles;


// INICIALIZAR CONTROLADOR
controladorHoteles.inicializar();