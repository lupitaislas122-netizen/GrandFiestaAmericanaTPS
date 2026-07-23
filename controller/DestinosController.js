/**
 * CLASE CONTROLADOR: DestinosController
 * Vincula la interfaz admin_destinos.html con DestinoModel.
 */
class DestinosController {
    constructor() {
        this.modelo = new DestinoModel();
    }

    inicializar() {
        document.addEventListener('DOMContentLoaded', () => {
            const form = document.getElementById('form_destino');
            if (form) {
                form.addEventListener('submit', (e) => this.guardarFormulario(e));
            }
            this.renderizarTabla();
        });
    }

    async renderizarTabla(filtro = '') {
        const tbody = document.getElementById('tabla_destinos_body');
        if (!tbody) return;

        tbody.innerHTML = '';
        let destinos = await this.modelo.listarTodos();

        if (filtro) {
            destinos = destinos.filter(d => 
                d.nombre.toLowerCase().includes(filtro.toLowerCase()) ||
                d.ubicacion.toLowerCase().includes(filtro.toLowerCase())
            );
        }

        if (destinos.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align:center; color:#888; padding: 20px;">No hay destinos registrados.</td>
                </tr>`;
            return;
        }

        destinos.forEach(dest => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><strong>${dest.id}</strong></td>
                <td><img src="${dest.imagen}" alt="${dest.nombre}" class="dest_img" onerror="this.src='https://via.placeholder.com/50x35'"></td>
                <td>${dest.nombre}</td>
                <td>${dest.ubicacion}</td>
                <td>${dest.atractivos}</td>
                <td>
                    <button type="button" class="btn_action_edit" onclick="controladorDestinos.cargarEnFormulario('${dest.id}')">
                        <i class="far fa-edit"></i> Editar
                    </button>
                    <button type="button" class="btn_action_delete" onclick="controladorDestinos.eliminarDestino('${dest.id}')">
                        <i class="far fa-trash-alt"></i> Eliminar
                    </button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    }

    abrirModalNuevo(preservarFormulario = false) {
        if (!preservarFormulario) {
            this.limpiarFormulario();
        }
        const modal = document.getElementById('modal_destino');
        if (modal) modal.style.display = 'flex';
    }

    cerrarModal() {
        const modal = document.getElementById('modal_destino');
        if (modal) modal.style.display = 'none';
        this.limpiarFormulario();
    }

    async guardarFormulario(e) {
        e.preventDefault();

        const id = document.getElementById('dest_id').value;
        const nombre = document.getElementById('dest_nombre').value.trim();
        const ubicacion = document.getElementById('dest_ubicacion').value.trim();
        const atractivos = document.getElementById('dest_atractivos').value.trim();
        const imagen = document.getElementById('dest_imagen').value.trim();

        if (id) {
            await this.modelo.actualizar(id, imagen, nombre, ubicacion, atractivos);
        } else {
            await this.modelo.insertar(imagen, nombre, ubicacion, atractivos);
        }

        this.cerrarModal();
        await this.renderizarTabla();
    }

    async cargarEnFormulario(id) {
        const dest = await this.modelo.obtenerPorId(id);
        if (dest) {
            document.getElementById('dest_id').value = dest.id;
            document.getElementById('dest_nombre').value = dest.nombre;
            document.getElementById('dest_ubicacion').value = dest.ubicacion;
            document.getElementById('dest_atractivos').value = dest.atractivos;
            document.getElementById('dest_imagen').value = dest.imagen || '';

            const titulo = document.getElementById('modal_titulo');
            if (titulo) titulo.innerText = 'Editar Destino';

            this.abrirModalNuevo(true);
        }
    }

    limpiarFormulario() {
        const form = document.getElementById('form_destino');
        if (form) form.reset();
        document.getElementById('dest_id').value = '';
        
        const titulo = document.getElementById('modal_titulo');
        if (titulo) titulo.innerText = 'Nuevo Destino';
    }

    async eliminarDestino(id) {
        if (confirm('¿Estás seguro de eliminar este destino?')) {
            await this.modelo.eliminar(id);
            await this.renderizarTabla();
        }
    }

    filtrar() {
        const buscador = document.getElementById('buscador_destinos');
        if (buscador) {
            this.renderizarTabla(buscador.value);
        }
    }
}

const controladorDestinos = new DestinosController();
window.controladorDestinos = controladorDestinos;
controladorDestinos.inicializar();

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { DestinosController };
}