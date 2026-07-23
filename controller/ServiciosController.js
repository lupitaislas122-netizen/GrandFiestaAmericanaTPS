
class ServiciosController {
    constructor() {
        this.modelo = new ServicioModel();
    }
    abrirModalNuevo() {
    this.limpiarFormulario();
    document.getElementById("modal_servicio").style.display = "flex";
}

cerrarModal() {
    document.getElementById("modal_servicio").style.display = "none";
}

    inicializar() {
        document.addEventListener('DOMContentLoaded', () => {
            const form = document.getElementById('form_servicio');
            if (form) {
                form.addEventListener('submit', (e) => this.guardarFormulario(e));
            }
            this.renderizarTabla();
        });
    }


    async renderizarTabla() {
        const tbody = document.getElementById('tabla_servicios_body');
        if (!tbody) return;

        tbody.innerHTML = '';
        const servicios = await this.modelo.listarTodos();

        if (servicios.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align:center; color:#888; padding: 20px;">
                        No hay servicios registrados actualmente.
                    </td>
                </tr>`;
            return;
        }

        servicios.forEach(srv => {
            const tr = document.createElement('tr');
            const esDisponible = srv.estado === 'Disponible';
            const colorEstado = esDisponible ? 'green' : 'red';

            tr.innerHTML = `
                <td><strong>${srv.nombre}</strong></td>
                <td>${srv.descripcion}</td>
                <td>$${srv.precio}</td>
                <td>${srv.horario}</td>
                <td><span style="color: ${colorEstado}; font-weight: bold;">${srv.estado}</span></td>
                <td>
                    <button type="button" class="btn_action_edit" onclick="controladorServicios.cargarEnFormulario('${srv.id}')">
                        <i class="far fa-edit"></i> Editar
                    </button>
                    <button type="button" class="btn_action_delete" onclick="controladorServicios.eliminarServicio('${srv.id}')">
                        <i class="far fa-trash-alt"></i> Eliminar
                    </button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    }

    filtrar() {
        const buscador = document.getElementById('buscador_servicios');
        const texto = buscador ? buscador.value.trim().toLowerCase() : '';
        const filas = document.querySelectorAll('#tabla_servicios_body tr');

        filas.forEach((fila) => {
            fila.style.display = fila.textContent.toLowerCase().includes(texto) ? '' : 'none';
        });
    }

 
    async guardarFormulario(e) {
        e.preventDefault();

        const id = document.getElementById('srv_id').value;
        const nombre = document.getElementById('srv_nombre').value.trim();
        const descripcion = document.getElementById('srv_descripcion').value.trim();
        const precio = document.getElementById('srv_precio').value;
        const horario = document.getElementById('srv_horario').value.trim();
        const estado = document.getElementById('srv_estado').value;

        try {
            if (id) {
                await this.modelo.actualizar(id, nombre, descripcion, precio, horario, estado);
            } else {
                await this.modelo.insertar(nombre, descripcion, precio, horario, estado);
            }

            this.limpiarFormulario();
            this.cerrarModal();
            await this.renderizarTabla();
        } catch (error) {
            console.error('Error al guardar servicio:', error);
            alert(error.message || 'No se pudo guardar el servicio.');
        }
    }


    async cargarEnFormulario(id) {
        const srv = await this.modelo.obtenerPorId(id);
        if (srv) {
            document.getElementById('srv_id').value = srv.id;
            document.getElementById('srv_nombre').value = srv.nombre;
            document.getElementById('srv_descripcion').value = srv.descripcion;
            document.getElementById('srv_precio').value = srv.precio;
            document.getElementById('srv_horario').value = srv.horario;
            document.getElementById('srv_estado').value = srv.estado;

            const tituloForm = document.getElementById('modal_titulo');
            const btnGuardar = document.querySelector('#form_servicio button[type="submit"]');
            const modal = document.getElementById('modal_servicio');
            
            if (tituloForm) tituloForm.innerText = 'Editar Servicio';
            if (btnGuardar) btnGuardar.innerText = 'Actualizar';
            if (modal) modal.style.display = 'flex';
        }
    }

    limpiarFormulario() {
        const form = document.getElementById('form_servicio');
        if (form) form.reset();
        
        document.getElementById('srv_id').value = '';
        
        const tituloForm = document.getElementById('modal_titulo');
        const btnGuardar = document.querySelector('#form_servicio button[type="submit"]');

        if (tituloForm) tituloForm.innerText = 'Nuevo Servicio';
        if (btnGuardar) btnGuardar.innerText = 'Guardar';
    }

    async eliminarServicio(id) {
        if (confirm('¿Estás seguro de que deseas eliminar este servicio?')) {
            await this.modelo.eliminar(id);
            await this.renderizarTabla();
        }
    }
}

const controladorServicios = new ServiciosController();
window.controladorServicios = controladorServicios;
controladorServicios.inicializar();