class EmpleadosController {
    constructor() {
        this.url = '/empleados';
    }

    inicializar() {
        const iniciar = () => {
            const formulario = document.getElementById('form_empleado');

            if (formulario) {
                formulario.addEventListener('submit', (evento) => this.guardar(evento));
            }

            this.listar();
        };

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', iniciar);
        } else {
            iniciar();
        }
    }

    async listar(filtro = '') {
        const tbody = document.getElementById('tabla_empleados_body');
        if (!tbody) return;

        try {
            const respuesta = await fetch(this.url);
            if (!respuesta.ok) throw new Error('No se pudieron consultar los empleados');

            let empleados = await respuesta.json();
            const texto = filtro.trim().toLowerCase();

            if (texto) {
                empleados = empleados.filter((empleado) => [empleado.id, empleado.nombre, empleado.puesto, empleado.correo, empleado.estado]
                    .some((valor) => String(valor || '').toLowerCase().includes(texto)));
            }

            tbody.innerHTML = '';

            if (empleados.length === 0) {
                this.mostrarMensaje(tbody, 'No hay empleados registrados.', '#888');
                return;
            }

            empleados.forEach((empleado) => {
                const fila = document.createElement('tr');
                [empleado.id, empleado.nombre, empleado.puesto, empleado.correo, empleado.estado].forEach((valor, indice) => {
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
                const editar = document.createElement('button');
                editar.type = 'button';
                editar.className = 'btn_action_edit';
                editar.innerHTML = '<i class="far fa-edit"></i> Editar';
                editar.addEventListener('click', () => this.editar(empleado.id));

                const eliminar = document.createElement('button');
                eliminar.type = 'button';
                eliminar.className = 'btn_action_delete';
                eliminar.innerHTML = '<i class="far fa-trash-alt"></i> Eliminar';
                eliminar.addEventListener('click', () => this.eliminar(empleado.id));

                acciones.appendChild(editar);
                acciones.appendChild(eliminar);
                fila.appendChild(acciones);
                tbody.appendChild(fila);
            });
        } catch (error) {
            console.error('Error al cargar empleados:', error);
            tbody.innerHTML = '';
            this.mostrarMensaje(tbody, 'Error al cargar los empleados.', 'red');
        }
    }

    mostrarMensaje(tbody, mensaje, color) {
        const fila = document.createElement('tr');
        const celda = document.createElement('td');
        celda.colSpan = 6;
        celda.textContent = mensaje;
        celda.style.textAlign = 'center';
        celda.style.color = color;
        celda.style.padding = '20px';
        fila.appendChild(celda);
        tbody.appendChild(fila);
    }

    abrirModalNuevo(preservarFormulario = false) {
        if (!preservarFormulario) this.limpiarFormulario();
        document.getElementById('modal_empleado').style.display = 'flex';
    }

    cerrarModal() {
        document.getElementById('modal_empleado').style.display = 'none';
        this.limpiarFormulario();
    }

    async guardar(evento) {
        evento.preventDefault();
        const id = document.getElementById('empleado_id').value;
        const empleado = {
            nombre: document.getElementById('empleado_nombre').value.trim(),
            puesto: document.getElementById('empleado_puesto').value.trim(),
            correo: document.getElementById('empleado_correo').value.trim(),
            estado: document.getElementById('empleado_estado').value
        };

        try {
            const respuesta = await fetch(id ? `${this.url}/${id}` : this.url, {
                method: id ? 'PUT' : 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(empleado)
            });

            if (!respuesta.ok) {
                const error = await respuesta.json();
                throw new Error(error.mensaje || 'No se pudo guardar el empleado');
            }

            this.cerrarModal();
            await this.listar();
        } catch (error) {
            console.error('Error al guardar empleado:', error);
            alert(`Error al guardar el empleado: ${error.message}`);
        }
    }

    async editar(id) {
        try {
            const respuesta = await fetch(`${this.url}/${id}`);
            if (!respuesta.ok) throw new Error('No se pudo consultar el empleado');

            const empleado = await respuesta.json();
            document.getElementById('empleado_id').value = empleado.id;
            document.getElementById('empleado_nombre').value = empleado.nombre;
            document.getElementById('empleado_puesto').value = empleado.puesto;
            document.getElementById('empleado_correo').value = empleado.correo;
            document.getElementById('empleado_estado').value = empleado.estado;
            document.getElementById('modal_titulo').textContent = 'Editar Empleado';
            this.abrirModalNuevo(true);
        } catch (error) {
            console.error('Error al consultar empleado:', error);
            alert('Error al consultar el empleado.');
        }
    }

    async eliminar(id) {
        if (!confirm('¿Estás seguro de eliminar este empleado?')) return;

        try {
            const respuesta = await fetch(`${this.url}/${id}`, { method: 'DELETE' });
            if (!respuesta.ok) {
                const error = await respuesta.json();
                throw new Error(error.mensaje || 'No se pudo eliminar el empleado');
            }
            await this.listar();
        } catch (error) {
            console.error('Error al eliminar empleado:', error);
            alert(`Error al eliminar el empleado: ${error.message}`);
        }
    }

    filtrar() {
        const buscador = document.getElementById('buscador_empleados');
        this.listar(buscador ? buscador.value : '');
    }

    limpiarFormulario() {
        const formulario = document.getElementById('form_empleado');
        const id = document.getElementById('empleado_id');
        const titulo = document.getElementById('modal_titulo');
        if (formulario) formulario.reset();
        if (id) id.value = '';
        if (titulo) titulo.textContent = 'Nuevo Empleado';
    }
}

const controladorEmpleados = new EmpleadosController();

if (typeof window !== 'undefined') {
    window.controladorEmpleados = controladorEmpleados;
    controladorEmpleados.inicializar();
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { EmpleadosController };
}
